@echo off
echo Запуск Backend сервера...
python -m uvicorn main:app --reload --port 8000

