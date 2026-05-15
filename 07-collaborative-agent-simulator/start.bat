@echo off
echo Starting Collaborative Agent Simulator...

:: Start the FastAPI Backend
echo Starting FastAPI Backend on port 8001...
start cmd /k "python main.py"

:: Start the Next.js Frontend
echo Starting Next.js Frontend on port 3001...
start cmd /k "cd frontend && npm run dev -- -p 3001"

echo Waiting for servers to initialize...
timeout /t 5 /nobreak > nul

echo Launching browser...
start http://localhost:3001

echo Both services started!
