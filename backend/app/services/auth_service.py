from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from backend.app.models.user import User, Profile
from backend.app.schemas.auth import UserRegister, UserLogin, Token
from backend.app.core.security import get_password_hash, verify_password, create_access_token

class AuthService:
    @staticmethod
    def register(db: Session, user_in: UserRegister) -> User:
        existing = db.query(User).filter(User.email == user_in.email.lower()).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A user with this email address already exists."
            )
        
        user = User(
            email=user_in.email.lower(),
            hashed_password=get_password_hash(user_in.password),
            full_name=user_in.full_name or user_in.email.split("@")[0]
        )
        db.add(user)
        db.flush()

        # Initialize clean blank profile
        profile = Profile(
            user_id=user.id,
            headline="",
            experience_level="Entry",
            technical_skills=[],
            soft_skills=[],
            preferred_locations=[]
        )
        db.add(profile)
        db.commit()
        db.refresh(user)
        return user

    @staticmethod
    def authenticate(db: Session, credentials: UserLogin) -> Token:
        user = db.query(User).filter(User.email == credentials.email.lower()).first()
        if not user or not verify_password(credentials.password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password."
            )
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="User account is deactivated."
            )

        token = create_access_token(subject=user.id)
        return Token(
            access_token=token,
            token_type="bearer",
            user_id=user.id,
            email=user.email,
            full_name=user.full_name
        )
