@echo off
chcp 65001 >nul
echo ========================================
echo  AI Video Agent - 开发环境启动
echo ========================================
echo.

:: 启动后端
echo [1/2] 启动后端服务...
cd /d "%~dp0backend"
start "VideoAgent-Backend" cmd /c "python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

:: 等待后端启动
timeout /t 3 /nobreak >nul

:: 启动前端
echo [2/2] 启动前端开发服务器...
cd /d "%~dp0frontend"
start "VideoAgent-Frontend" cmd /c "npx vite --port 3000 --host"

echo.
echo ========================================
echo  🚀 服务启动完成！
echo  后端: http://localhost:8000
echo  前端: http://localhost:3000
echo  API文档: http://localhost:8000/docs
echo ========================================
echo.
pause
