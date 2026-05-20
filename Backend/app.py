import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base, SessionLocal
from Models import models
import security
from APIs.login import router as auth_router

# Initialize database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Dollar Prompt API",
    description="FastAPI Backend with SQLite & Pydantic for Login and Signup Forms",
    version="1.0.0"
)

# Configure CORS (Cross-Origin Resource Sharing)
# Allowing all origins for development so React frontend can connect easily
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Authentication Routers
app.include_router(auth_router)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "message": "Welcome to the Dollar Prompt FastAPI Backend!",
        "docs_url": "/docs"
    }

# Automatic DB Seeding
@app.on_event("startup")
def seed_database():
    """
    Seeds the default user (uisuleman@gmail.com / suleman123) on startup if not present.
    """
    db = SessionLocal()
    try:
        default_email = "uisuleman@gmail.com"
        # Check if user already exists
        user = db.query(models.User).filter(models.User.email == default_email).first()
        if not user:
            print("Seeding database with default user...")
            hashed_pwd = security.get_password_hash("suleman123")
            default_user = models.User(
                first_name="Muhammad",
                last_name="Suleman",
                email=default_email,
                hashed_password=hashed_pwd
            )
            db.add(default_user)
            db.commit()
            print("Database seeded successfully!")
        else:
            print("Default user already seeded in database.")
    except Exception as e:
        print(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)
