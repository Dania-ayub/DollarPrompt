from pydantic import BaseModel, EmailStr, Field

class UserBase(BaseModel):
    email: EmailStr = Field(..., example="uisuleman@gmail.com")

class UserCreate(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=50)
    last_name: str = Field(..., min_length=1, max_length=50)
    email: EmailStr = Field(..., example="uisuleman@gmail.com")
    password: str = Field(..., min_length=6, example="suleman123")

class UserLogin(BaseModel):
    email: EmailStr = Field(..., example="uisuleman@gmail.com")
    password: str = Field(..., min_length=1, example="suleman123")

class UserResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: str

    class Config:
        from_attributes = True
        orm_mode = True  
