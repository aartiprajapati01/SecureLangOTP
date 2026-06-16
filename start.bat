@echo off
echo ========================================
echo   SecureLangOTP - Multi Language + OTP
echo ========================================
echo.
echo [1] Starting Backend (FastAPI - port 8001)...
start cmd /k "cd /d %~dp0backend && python -m uvicorn app.main:app --reload --port 8002"
echo.
echo [2] Starting Frontend (React - port 5174)...
start cmd /k "cd /d %~dp0frontend && npm install && npm run dev"
echo.
echo Backend  : http://localhost:8002
echo Frontend : http://localhost:5174
echo API Docs : http://localhost:8001/docs
echo.
pause
