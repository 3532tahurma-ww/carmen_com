@echo off
rem Carmen Studio: karakterin gorunusunu sec, 3D modelini uret (yerel sunucu, sadece bu bilgisayar)
cd /d "%~dp0"
python -c "import trimesh, numpy, PIL, gradio_client" 2>nul || python -m pip install --user trimesh numpy pillow gradio_client
python tools\studio-server.py
pause
