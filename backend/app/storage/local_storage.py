import os
import uuid
import aiofiles
from pathlib import Path
from typing import Optional
from backend.app.core.config import settings
from backend.app.storage.storage_provider import StorageProvider

class LocalStorageProvider(StorageProvider):
    def __init__(self, base_dir: str = settings.UPLOAD_DIR):
        self.base_dir = Path(base_dir).resolve()
        self.base_dir.mkdir(parents=True, exist_ok=True)

    async def save_file(self, file_content: bytes, filename: str, subfolder: str = "resumes") -> str:
        folder = self.base_dir / subfolder
        folder.mkdir(parents=True, exist_ok=True)
        
        # Prevent collisions and path traversal
        clean_ext = Path(filename).suffix.lower()
        unique_name = f"{uuid.uuid4().hex}_{Path(filename).stem[:30]}{clean_ext}"
        target_path = (folder / unique_name).resolve()
        
        # Ensure target is inside base_dir
        if not str(target_path).startswith(str(self.base_dir)):
            raise ValueError("Invalid target path traversal detected.")

        async with aiofiles.open(target_path, "wb") as f:
            await f.write(file_content)

        return str(target_path)

    async def get_file(self, file_path: str) -> Optional[bytes]:
        path = Path(file_path).resolve()
        if not path.exists() or not str(path).startswith(str(self.base_dir)):
            return None
        async with aiofiles.open(path, "rb") as f:
            return await f.read()

    async def delete_file(self, file_path: str) -> bool:
        path = Path(file_path).resolve()
        if path.exists() and str(path).startswith(str(self.base_dir)):
            try:
                os.remove(path)
                return True
            except OSError:
                return False
        return False

# Global instance
storage_provider = LocalStorageProvider()
