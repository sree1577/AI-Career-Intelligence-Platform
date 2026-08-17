from typing import List, Optional
import re
import html
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
import httpx

try:
    from bs4 import BeautifulSoup
except ImportError:
    BeautifulSoup = None

from backend.app.core.database import get_db
from backend.app.core.security import get_current_user
from backend.app.models.user import User
from backend.app.schemas.job import JobCreate, JobResponse, JobDetailResponse
from backend.app.services.jd_service import JobDescriptionService

router = APIRouter(prefix="/jobs", tags=["Job Descriptions"])

class JobScrapeRequest(BaseModel):
    url: str

def clean_html_to_text(html_content: str) -> str:
    # Strip scripts, styles, head
    text = re.sub(r"<(script|style|nav|footer|header|svg)[^>]*>.*?</\1>", " ", html_content, flags=re.DOTALL | re.IGNORECASE)
    # Replace tags with spaces or newlines
    text = re.sub(r"<(?:br|p|div|li|h\d)[^>]*>", "\n", text, flags=re.IGNORECASE)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    lines = [line.strip() for line in text.splitlines() if len(line.strip()) > 3]
    return "\n".join(lines[:350])

@router.post("/scrape")
async def scrape_job_from_url(
    payload: JobScrapeRequest,
    current_user: User = Depends(get_current_user)
):
    url = payload.url.strip()
    if not url.startswith("http://") and not url.startswith("https://"):
        url = "https://" + url

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    try:
        async with httpx.AsyncClient(follow_redirects=True, timeout=15.0) as client:
            resp = await client.get(url, headers=headers)
            if resp.status_code >= 400:
                raise HTTPException(status_code=400, detail=f"Target server returned HTTP {resp.status_code}. Please paste the JD text manually.")
            
            raw_html = resp.text
            
            # Extract page title
            title_match = re.search(r"<title[^>]*>(.*?)</title>", raw_html, re.IGNORECASE | re.DOTALL)
            page_title = html.unescape(title_match.group(1).strip()) if title_match else "Target Job Position"
            # Clean generic title suffixes
            page_title = re.sub(r"\s*[-|•–—]\s*(LinkedIn|Lever|Greenhouse|Workday|Indeed|Careers).*$", "", page_title, flags=re.IGNORECASE)
            
            if BeautifulSoup:
                soup = BeautifulSoup(raw_html, "html.parser")
                for element in soup(["script", "style", "nav", "footer", "header", "noscript", "svg"]):
                    element.extract()
                body_text = soup.get_text(separator="\n")
                lines = [l.strip() for l in body_text.splitlines() if len(l.strip()) > 3]
                cleaned_text = "\n".join(lines[:350])
            else:
                cleaned_text = clean_html_to_text(raw_html)
            
            return {
                "title": page_title[:80],
                "raw_text": cleaned_text,
                "url": url,
                "status": "success"
            }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Unable to auto-fetch JD from this link ({str(e)}). Please copy and paste the text directly.")

@router.post("", response_model=JobDetailResponse, status_code=status.HTTP_201_CREATED)
def create_job_from_text(
    job_in: JobCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return JobDescriptionService.create_from_text(
        db=db,
        user_id=current_user.id,
        job_in=job_in
    )

@router.post("/upload", response_model=JobDetailResponse, status_code=status.HTTP_201_CREATED)
async def upload_job_file(
    file: UploadFile = File(...),
    title: Optional[str] = Form(None),
    company: Optional[str] = Form(None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return await JobDescriptionService.create_from_file(
        db=db,
        user_id=current_user.id,
        file=file,
        title=title,
        company=company
    )

@router.get("", response_model=List[JobResponse])
def get_jobs(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    jobs = JobDescriptionService.get_user_jobs(db=db, user_id=current_user.id)
    return [
        {
            "id": j.id,
            "user_id": j.user_id,
            "title": j.title,
            "company": j.company,
            "location": j.location,
            "source_type": j.source_type,
            "required_skills_count": len(j.required_skills or []),
            "created_at": j.created_at,
            "updated_at": j.updated_at
        }
        for j in jobs
    ]

@router.get("/{job_id}", response_model=JobDetailResponse)
def get_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return JobDescriptionService.get_job_by_id(db=db, job_id=job_id, user_id=current_user.id)

@router.delete("/{job_id}")
def delete_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    JobDescriptionService.delete_job(db=db, job_id=job_id, user_id=current_user.id)
    return {"message": "Job description deleted successfully."}
