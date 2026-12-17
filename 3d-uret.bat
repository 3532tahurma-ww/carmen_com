@echo off
rem Deneysel: rastgele (veya verilen) karakterden 3D model uretir -> 3d-deneme\<karakter>\
rem Kullanim: 3d-uret.bat [karakter-adi | foto dosyasi | foto klasoru]  (surukle-birak da olur)
cd /d "%~dp0"
python -c "import gradio_client" 2>nul || python -m pip install --user gradio_client
set "TOKFILE=%USERPROFILE%\.cache\huggingface\token"
rem yerel ortam (%USERPROFILE%\hy3d) varsa token gerekmez
if not exist "%USERPROFILE%\hy3d\Scripts\python.exe" if "%HF_TOKEN%"=="" if not exist "%TOKFILE%" (
  echo Hugging Face token gerekli ^(https://huggingface.co/settings/tokens, Read yetkisi^).
  set /p "TOK=Token'i yapistir ve Enter'a bas: "
  call :savetok
)
python tools\make-3d.py "%~1"
pause
exit /b

:savetok
if "%TOK%"=="" exit /b
if not exist "%USERPROFILE%\.cache\huggingface" mkdir "%USERPROFILE%\.cache\huggingface"
<nul set /p "=%TOK%" > "%TOKFILE%"
echo Token kaydedildi: %TOKFILE%
exit /b
