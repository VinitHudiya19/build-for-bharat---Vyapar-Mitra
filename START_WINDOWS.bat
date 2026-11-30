@echo off
cd /d "%~dp0"
if not exist .venv\Scripts\python.exe (
  py -m venv .venv || goto fail
)
.venv\Scripts\python.exe -m pip install -r requirements.txt || goto fail
if not exist .env copy .env.example .env
 echo Open http://127.0.0.1:8000 in Chrome or Edge.
.venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port 8000
exit /b
:fail
echo Setup failed. Install Python 3.11 or newer and check your internet connection.
pause
