import io
from pathlib import Path
from typing import Union, BinaryIO
from pypdf import PdfReader
import docx

class DocumentParser:
    @staticmethod
    def extract_text_from_pdf(file_source: Union[bytes, BinaryIO, str, Path]) -> str:
        try:
            if isinstance(file_source, (bytes, bytearray)):
                stream = io.BytesIO(file_source)
                reader = PdfReader(stream)
            elif isinstance(file_source, (str, Path)):
                reader = PdfReader(str(file_source))
            else:
                reader = PdfReader(file_source)

            extracted_text = []
            for page_idx, page in enumerate(reader.pages):
                text = page.extract_text()
                if text:
                    extracted_text.append(text.strip())
            return "\n\n".join(extracted_text)
        except Exception as e:
            raise ValueError(f"Failed to extract text from PDF: {str(e)}")

    @staticmethod
    def extract_text_from_docx(file_source: Union[bytes, BinaryIO, str, Path]) -> str:
        try:
            if isinstance(file_source, (bytes, bytearray)):
                stream = io.BytesIO(file_source)
                doc = docx.Document(stream)
            elif isinstance(file_source, (str, Path)):
                doc = docx.Document(str(file_source))
            else:
                doc = docx.Document(file_source)

            paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
            # Also extract from tables
            for table in doc.tables:
                for row in table.rows:
                    row_text = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                    if row_text:
                        paragraphs.append(" | ".join(row_text))
            return "\n\n".join(paragraphs)
        except Exception as e:
            raise ValueError(f"Failed to extract text from DOCX: {str(e)}")

    @classmethod
    def extract_text(cls, file_content: bytes, filename: str) -> str:
        ext = Path(filename).suffix.lower()
        if ext == ".pdf":
            return cls.extract_text_from_pdf(file_content)
        elif ext in (".docx", ".doc"):
            return cls.extract_text_from_docx(file_content)
        else:
            # Fallback to UTF-8 text decode
            try:
                return file_content.decode("utf-8")
            except UnicodeDecodeError:
                raise ValueError(f"Unsupported file format: {ext}")
