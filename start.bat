@echo off
chcp 65001 > nul
echo ==================================================
echo   EnglishArchive - 英語問題・精読＆模範解答アーカイブ
echo ==================================================
echo.

where python >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo Pythonローカルサーバーを起動しています (http://localhost:8001)...
    start "" http://localhost:8001
    python -m http.server 8001
) else (
    echo ブラウザで直接開きます...
    start "" index.html
)
pause
