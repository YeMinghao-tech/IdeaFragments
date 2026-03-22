from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# ============ User Schemas ============

class UserBase(BaseModel):
    email: EmailStr


class UserCreate(UserBase):
    password: str = Field(..., min_length=6)


class UserLogin(UserBase):
    password: str


class UserResponse(UserBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: Optional[str] = None


# ============ Tag Schemas ============

class TagBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=50)
    color: str = Field(default="#6366F1")


class TagCreate(TagBase):
    pass


class TagResponse(TagBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True


# ============ Diary Schemas ============

class DiaryBase(BaseModel):
    content: str = Field(..., min_length=1)


class DiaryCreate(DiaryBase):
    images: Optional[List[str]] = []
    tag_ids: Optional[List[str]] = []


class DiaryUpdate(BaseModel):
    content: Optional[str] = None
    images: Optional[List[str]] = None
    tag_ids: Optional[List[str]] = None


class DiaryResponse(DiaryBase):
    id: str
    images: List[str]
    user_id: str
    tags: List[TagResponse] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
