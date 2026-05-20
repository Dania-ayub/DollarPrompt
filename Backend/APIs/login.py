import os
import sys
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

# Ensure parent directory is in path for imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from Models import models
import schemas
import security
from database import get_db

router = APIRouter(prefix="/api", tags=["authentication"])

@router.post("/signup", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
def signup(user_in: schemas.UserCreate, db: Session = Depends(get_db)):
    """
    Register a new user in the SQLite database.
    """
    # Lowercase the email to maintain consistency
    email_lower = user_in.email.lower().strip()
    
    # Check if user already exists
    existing_user = db.query(models.User).filter(models.User.email == email_lower).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This email address is already registered"
        )
    
    # Hash password and create new user
    hashed_pwd = security.get_password_hash(user_in.password)
    db_user = models.User(
        first_name=user_in.first_name,
        last_name=user_in.last_name,
        email=email_lower,
        hashed_password=hashed_pwd
    )
    
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/login", response_model=schemas.UserResponse)
def login(user_in: schemas.UserLogin, db: Session = Depends(get_db)):
    """
    Authenticate an existing user.
    """
    email_lower = user_in.email.lower().strip()
    
    # Query database for user
    user = db.query(models.User).filter(models.User.email == email_lower).first()
    
    # If email not found (exact message from frontend)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="This email address is not registered with us"
        )
    
    # If password incorrect (exact message from frontend)
    if not security.verify_password(user_in.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="The password you enter is not correct"
        )
        
    return user
