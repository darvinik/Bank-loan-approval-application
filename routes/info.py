from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from backend.database import SessionLocal

router = APIRouter()

class LoanForm(BaseModel):
    user_id: int
    income_source: str

@router.post("/apply")
def apply_loan(data: LoanForm):
    db = SessionLocal()
    app = LoanApplication(user_id=data.user_id, income_source=data.income_source, status="Under Review")
    db.add(app)
    db.commit()
    return {"message": "Loan application submitted"}

@router.get("/loan-types")
def loan_types():
    return [
        {
            "title": "Personal Loan",
            "description": "For medical, travel or wedding needs.",
            "features": ["Instant approval", "No collateral", "Flexible tenure"],
        },
        {
            "title": "Home Loan",
            "description": "Make your dream home a reality.",
            "features": ["Low interest", "Tax benefits", "Up to 30 years"],
        },
    ]