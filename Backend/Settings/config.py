import os

# Base directory of the project
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Database settings
DATABASE_URL = "sqlite:///./local_db.sqlite"

# SQLite specific connect arguments (required only for SQLite)
DB_CONNECT_ARGS = {"check_same_thread": False}
