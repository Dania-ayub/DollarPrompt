from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

from Settings.config import DATABASE_URL, DB_CONNECT_ARGS

# Create database engine
engine = create_engine(
    DATABASE_URL, connect_args=DB_CONNECT_ARGS
)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Declarative base class for models
Base = declarative_base()

# DB session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
