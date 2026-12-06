@echo off
chcp 65001 >nul
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto usepython
py -3 "脚本\serve.py"
goto done
:usepython
python "脚本\serve.py"
:done
if errorlevel 1 pause
