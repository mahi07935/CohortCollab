from sqlalchemy.orm import Session
from app import models, schemas
from typing import List, Optional

# Course CRUD
def get_courses(db: Session, skip: int = 0, limit: int = 100) -> List[models.Course]:
    return db.query(models.Course).offset(skip).limit(limit).all()

def get_course(db: Session, course_id: int) -> Optional[models.Course]:
    return db.query(models.Course).filter(models.Course.id == course_id).first()

def create_course(db: Session, course: schemas.CourseCreate) -> models.Course:
    db_course = models.Course(**course.dict())
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

# User CRUD
def get_user_by_email(db: Session, email: str) -> Optional[models.User]:
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate) -> models.User:
    db_user = models.User(**user.dict())
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# Study Plan CRUD
def create_study_plan(db: Session, study_plan: schemas.StudyPlanCreate, user_id: int, plan_data: dict) -> models.StudyPlan:
    db_study_plan = models.StudyPlan(
        **study_plan.dict(),
        user_id=user_id,
        study_plan_data=plan_data
    )
    db.add(db_study_plan)
    db.commit()
    db.refresh(db_study_plan)
    return db_study_plan

def get_study_plans_by_user(db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[models.StudyPlan]:
    return db.query(models.StudyPlan).filter(models.StudyPlan.user_id == user_id).offset(skip).limit(limit).all()

def get_study_plan(db: Session, plan_id: int) -> Optional[models.StudyPlan]:
    return db.query(models.StudyPlan).filter(models.StudyPlan.id == plan_id).first()