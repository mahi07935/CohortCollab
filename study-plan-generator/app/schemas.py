from pydantic import BaseModel, EmailStr
from typing import List, Dict, Any, Optional
from datetime import datetime

class CourseBase(BaseModel):
    title: str
    description: str
    category: str
    difficulty_level: str
    estimated_hours: float

class CourseCreate(CourseBase):
    pass

class Course(CourseBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class StudyPlanBase(BaseModel):
    course_id: int
    current_level: str
    target_level: str
    study_hours_per_week: float
    timeline_weeks: int
    plan_name: str

class StudyPlanCreate(StudyPlanBase):
    pass

class StudyPlan(StudyPlanBase):
    id: int
    user_id: int
    study_plan_data: Dict[str, Any]
    created_at: datetime
    updated_at: Optional[datetime]
    
    class Config:
        from_attributes = True

class StudyPlanRequest(BaseModel):
    course_id: int
    current_level: str
    target_level: str
    study_hours_per_week: float
    timeline_weeks: int
    additional_notes: Optional[str] = None

class UserBase(BaseModel):
    email: EmailStr
    name: str

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True