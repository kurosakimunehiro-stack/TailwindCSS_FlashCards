@echo off
echo ================================
echo React Flashcards Auto Deploy
echo ================================

echo.
echo [1/4] Building frontend...
call npm run build
if errorlevel 1 (
    echo Frontend build failed!
    pause
    exit /b 1
)

echo.
echo [2/4] Building server...
cd server
call npm run build
if errorlevel 1 (
    echo Server build failed!
    pause
    exit /b 1
)
cd ..

echo.
echo [3/4] Frontend and Server built successfully!
echo Please use VS Code SFTP extension to upload:
echo.
echo 1. Press Ctrl+Shift+P
echo 2. Type "SFTP: Upload Folder"
echo 3. Select "dist" folder for frontend
echo 4. Repeat for server/dist folder
echo.
echo [4/4] After upload, restart server with:
echo ssh root@x162-43-73-3.static.cnode.io "pm2 restart flashcards-api"
echo.
echo Deploy preparation complete!
pause