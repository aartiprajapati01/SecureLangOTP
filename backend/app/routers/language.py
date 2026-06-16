from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from bson import ObjectId
from app.database import get_db
from app.core.security import get_current_user
from app.services.otp_service import (
    generate_otp, send_email_otp, send_mobile_otp, store_otp, verify_otp_code
)
from app.config import settings

router = APIRouter(prefix="/api/language", tags=["language"])

SUPPORTED_LANGUAGES = {"en", "es", "hi", "pt", "zh", "fr"}


class SendOTPRequest(BaseModel):
    target_language: str


class VerifyOTPRequest(BaseModel):
    target_language: str
    otp_code: str


@router.get("/preference")
async def get_preference(current_user=Depends(get_current_user)):
    return {"preferred_language": current_user.get("preferred_language", "en")}


@router.post("/send-otp")
async def send_otp(data: SendOTPRequest, current_user=Depends(get_current_user)):
    if data.target_language not in SUPPORTED_LANGUAGES:
        raise HTTPException(status_code=400, detail="Unsupported language")

    db = get_db()
    user_id = str(current_user["_id"])
    otp_code = generate_otp()

    if data.target_language == "fr":
        channel = "email"
        destination = current_user["email"]
        await store_otp(db, user_id, otp_code, data.target_language, channel, destination)
        await send_email_otp(destination, otp_code, data.target_language)
        return {
            "message": "OTP sent to your registered email",
            "channel": channel,
            "dev_otp": otp_code if settings.OTP_DEV_MODE else None,
        }
    else:
        mobile = current_user.get("mobile_number", "")
        if not mobile:
            raise HTTPException(status_code=400, detail="Mobile number not registered")
        channel = "mobile"
        await store_otp(db, user_id, otp_code, data.target_language, channel, mobile)
        await send_mobile_otp(mobile, otp_code, data.target_language)
        return {
            "message": "OTP sent to your registered mobile",
            "channel": channel,
            "dev_otp": otp_code if settings.OTP_DEV_MODE else None,
        }


@router.post("/verify-otp")
async def verify_otp(data: VerifyOTPRequest, current_user=Depends(get_current_user)):
    if data.target_language not in SUPPORTED_LANGUAGES:
        raise HTTPException(status_code=400, detail="Unsupported language")

    db = get_db()
    user_id = str(current_user["_id"])
    valid = await verify_otp_code(db, user_id, data.otp_code, data.target_language)

    if not valid:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")

    await db["users"].update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {"preferred_language": data.target_language}}
    )
    return {"success": True, "language": data.target_language}


@router.get("/me")
async def get_me(current_user=Depends(get_current_user)):
    mobile = current_user.get("mobile_number", "")
    if mobile and len(mobile) > 5:
        masked = mobile[:3] + "*" * (len(mobile) - 5) + mobile[-2:]
    else:
        masked = mobile
    return {
        "id": str(current_user["_id"]),
        "username": current_user["username"],
        "email": current_user.get("email", ""),
        "mobile_number": masked,
        "preferred_language": current_user.get("preferred_language", "en"),
    }
