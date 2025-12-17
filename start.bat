@echo off
echo 🚀 Starting Canvas Builder Application...
echo.

REM Start backend in new window
echo 📡 Starting backend server...
start "Canvas Builder Backend" cmd /k "cd backend && npm run dev"

REM Wait a moment for backend to start
timeout /t 3 /nobreak > nul

REM Start frontend in new window
echo 🎨 Starting frontend...
start "Canvas Builder Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ✅ Both servers are starting!
echo 📡 Backend: http://localhost:5000
echo 🎨 Frontend: http://localhost:3000
echo.
echo Press any key to stop both servers...
pause > nul

REM Kill the processes
taskkill /FI "WindowTitle eq Canvas Builder Backend*" /T /F
taskkill /FI "WindowTitle eq Canvas Builder Frontend*" /T /F

echo.
echo 👋 Servers stopped!
pause
