@echo off
TITLE Onyx Task OS Launcher
echo [ONYX] Starting Systems...

:: Set Project Root
set PROJECT_ROOT=C:\Users\heath\Desktop\Projects\Portfolio\05-agentic-task-manager

:: 1. Start Backend in the background
echo [ONYX] Booting AI Brain (FastAPI)...
start /B "" cmd /c "cd /d %PROJECT_ROOT%\backend && python main.py"

:: 2. Start Frontend in the background
echo [ONYX] Launching User Interface (Next.js)...
start /B "" cmd /c "cd /d %PROJECT_ROOT%\frontend && npm run dev"

:: 3. Wait a few seconds for servers to warm up
echo [ONYX] Synchronizing Editorial Grid...
timeout /t 5 /nobreak > NUL

:: 4. Open browser
echo [ONYX] System Ready. Opening Dashboard...
start http://localhost:3005

echo.
echo ---------------------------------------------------
echo  Onyx Task OS is now running in the background.
echo  Closing this window will NOT stop the servers.
echo ---------------------------------------------------
echo  Project Location: %PROJECT_ROOT%
echo ---------------------------------------------------
pause
