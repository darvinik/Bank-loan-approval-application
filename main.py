from fastapi import FastAPI
from backend.routes import auth
from backend.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(auth.router, prefix="/auth")

@app.get("/")
def root():
    return {"message": "OTP API is running"}
