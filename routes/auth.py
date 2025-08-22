from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timedelta

from .. import schemas, models, database
from ..utils.otp import generate_otp

router = APIRouter()
otp_expiry_minutes = 5

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/send-otp")
def send_otp(payload: schemas.OTPRequest, db: Session = Depends(get_db)):
    otp = generate_otp()
    print(f"OTP for {payload.mobile}: {otp}")  # For testing

    new_otp = models.OTPSession(
        mobile=payload.mobile,
        otp=otp
    )
    db.add(new_otp)
    db.commit()
    db.refresh(new_otp)

    return {"message": "OTP sent successfully"}

@router.post("/verify-otp")
def verify_otp(payload: schemas.OTPVerify, db: Session = Depends(get_db)):
    latest_otp = db.query(models.OTPSession).filter(
        models.OTPSession.mobile == payload.mobile
    ).order_by(models.OTPSession.timestamp.desc()).first()

    if not latest_otp:
        raise HTTPException(status_code=400, detail="No OTP found for this number.")

    if latest_otp.otp != payload.otp:
        raise HTTPException(status_code=400, detail="Incorrect OTP.")

    if datetime.utcnow() - latest_otp.timestamp > timedelta(minutes=otp_expiry_minutes):
        raise HTTPException(status_code=400, detail="OTP expired.")

    verified = models.VerifiedUser(mobile=payload.mobile)
    db.add(verified)
    db.commit()

    return {"message": "Mobile number verified"}
