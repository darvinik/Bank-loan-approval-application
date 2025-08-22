from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from .database import Base

class OTPSession(Base):
    __tablename__ = "otp_sessions"

    id = Column(Integer, primary_key=True, index=True)
    mobile = Column(String, index=True)
    otp = Column(String)
    timestamp = Column(DateTime, default=datetime.utcnow)

class VerifiedUser(Base):
    __tablename__ = "verified_users"

    id = Column(Integer, primary_key=True, index=True)
    mobile = Column(String, unique=True)
    verified_at = Column(DateTime, default=datetime.utcnow)
