@echo off
echo ============================
echo Mergeveil Setup and Start Guide
echo ============================
echo.

echo This will help you set up and run the Mergeveil application.
echo.

echo Prerequisites:
echo - Python 3.8+ installed
echo - Node.js 16+ installed
echo - npm installed
echo.

echo Setting up Backend...
echo ----------------------
cd backend
echo Creating virtual environment...
python -m venv venv
echo.
echo Activating virtual environment...
call venv\Scripts\activate
echo.
echo Installing Python dependencies...
pip install -r requirements.txt
echo.
echo Backend setup complete!
echo.

echo Setting up Frontend...
echo ----------------------
cd ..\frontend
echo Installing Node.js dependencies...
npm install
echo.
echo Frontend setup complete!
echo.

echo ================================
echo Setup Complete!
echo ================================
echo.
echo To start the application:
echo.
echo 1. Start Backend (in one terminal):
echo    cd backend
echo    venv\Scripts\activate
echo    python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
echo.
echo 2. Start Frontend (in another terminal):
echo    cd frontend
echo    npm start
echo.
echo 3. Open your browser to: http://localhost:3000
echo.
echo Sample data files will be generated in backend/sample_data/
echo You can use these to test the application.
echo.

echo Generating sample data...
cd ..\backend
python generate_sample_data.py

echo.
echo ================================
echo Ready to start Mergeveil!
echo ================================

pause