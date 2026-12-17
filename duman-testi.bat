@echo off
rem Amor Stories - duman testi (gorunmez Edge: acilis + veri dogrulayici + butun sayfalar + sohbet)
rem Hizli (sayfa taramasi ve sohbet yok): duman-testi.bat -Quick   Tam listeler: duman-testi.bat -Show
cd /d "%~dp0"
title Amor Stories - Duman testi
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\smoke.ps1" %*
pause
