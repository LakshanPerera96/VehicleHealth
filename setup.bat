@echo off
echo 🚌 Setting up School Bus Health Check System...
echo.

echo 📦 Installing root dependencies...
call npm install

echo.
echo 🔧 Installing backend dependencies...
cd backend
call npm install
cd ..

echo.
echo 🎨 Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo.
echo 📝 Creating environment file...
if not exist "backend\.env" (
    echo # Server Configuration > backend\.env
    echo PORT=5000 >> backend\.env
    echo NODE_ENV=development >> backend\.env
    echo. >> backend\.env
    echo # MongoDB Connection >> backend\.env
    echo MONGODB_URI=mongodb://localhost:27017/school-bus-health >> backend\.env
    echo. >> backend\.env
    echo # JWT Configuration >> backend\.env
    echo JWT_SECRET=your-super-secret-jwt-key-here >> backend\.env
    echo JWT_EXPIRES_IN=7d >> backend\.env
    echo. >> backend\.env
    echo # CORS Configuration >> backend\.env
    echo CORS_ORIGIN=http://localhost:5173 >> backend\.env
    echo Environment file created in backend folder
) else (
    echo Environment file already exists
)

echo.
echo ✅ Setup complete!
echo.
echo 🚀 To start the application:
echo    npm run dev
echo.
echo 📚 For more information, see README.md
echo.
pause








