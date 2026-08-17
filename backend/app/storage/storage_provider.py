from abc import ABC, abstractmethod
from typing import Optional, BinaryIO

class StorageProvider(ABC):
    @abstractmethod
    async def save_file(self, file_content: bytes, filename: str, subfolder: str = "resumes") -> str:
        """Saves file bytes and returns the stored path or key."""
        pass

    @abstractmethod
    async def get_file(self, file_path: str) -> Optional[bytes]:
        """Reads file bytes from storage."""
        pass

    @abstractmethod
    async def delete_file(self, file_path: str) -> bool:
        """Deletes file from storage."""
        pass
