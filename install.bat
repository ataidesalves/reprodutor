@echo off
echo Instalando dependencias do projeto...
cd /d "%~dp0"
npm install
echo.
echo Instalacao concluida!
echo.
echo Certifique-se de que o FFmpeg está instalado:
echo https://ffmpeg.org/download.html
echo.
echo Para iniciar o servidor, execute:
echo npm start
echo.
echo O app estara disponivel em http://localhost:3000
pause
