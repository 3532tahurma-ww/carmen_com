@echo off
chcp 65001 >nul
rem Fotograflar artik kullanilmiyor (yerlerine 2D figur portreleri var): characters\ ve mods\ klasorlerini
rem proje disina, Masaustu\Carmen-fotolar\ altina tasir. Geri almak icin klasorleri yerine geri surukle.
set "HEDEF=%USERPROFILE%\Desktop\Carmen-fotolar"
if not exist "%HEDEF%" mkdir "%HEDEF%"
for %%K in (characters mods) do (
  if exist "%~dp0%%K" (
    if exist "%HEDEF%\%%K" (
      echo [atlandi] %HEDEF%\%%K zaten var, once onu kontrol et.
    ) else (
      move "%~dp0%%K" "%HEDEF%\%%K" >nul && echo [tasindi] %%K  -^>  %HEDEF%\%%K
    )
  ) else (
    echo [yok] %%K klasoru projede yok.
  )
)
echo.
echo Bitti. Fotograf listelerini bosaltmak icin istersen fotograflari-guncelle.bat calistir.
pause
