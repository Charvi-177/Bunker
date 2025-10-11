@echo off
echo "Starting Bunker Application..."
echo ""

setlocal
set "ROOT=%~dp0"

echo "Starting Backend Server..."
rem Use START /D to set working directory to backend
start "" /D "%ROOT%backend" cmd /k "if not exist node_modules (npm install) & npm run dev"

timeout /t 3 /nobreak > nul

echo "Starting Frontend Server..."
rem Use START /D to set working directory to frontend
start "" /D "%ROOT%frontend" cmd /k "if not exist node_modules (npm install) & npm run dev"

echo ""
echo "Both servers are starting!"
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:5000"
echo ""
echo "Press any key to close this window..."
pause > nul
