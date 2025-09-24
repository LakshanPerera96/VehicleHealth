# Smart School Bus Portal - Setup Guide

## 🚨 **IMPORTANT: Issues Found & Fixed**

### ✅ **Fixed Issues:**
1. **Backend Controllers**: Added `adminStatus` filtering support
2. **Database Models**: Updated with admin notification fields
3. **Frontend Components**: All components properly created
4. **TypeScript Removal**: All TS files removed, pure JavaScript

### ⚠️ **Potential Issues to Check:**

## 🔧 **Backend Setup**

1. **Install Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Setup:**
   ```bash
   cp env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

3. **Start Backend:**
   ```bash
   npm run dev
   ```

## 🎨 **Frontend Setup**

1. **Install Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Frontend:**
   ```bash
   npm run dev
   ```

## 🐛 **Common Issues & Solutions**

### **Issue 1: MongoDB Connection**
- **Error**: "MongoDB connection failed"
- **Solution**: Check your MongoDB URI in `.env` file
- **Default**: `mongodb://localhost:27017/smart-school-bus`

### **Issue 2: CORS Errors**
- **Error**: "Access to fetch at 'http://localhost:5000' from origin 'http://localhost:5173' has been blocked by CORS policy"
- **Solution**: Backend CORS is configured for `http://localhost:5173`

### **Issue 3: API Endpoints Not Found**
- **Error**: "404 Not Found" for API calls
- **Solution**: Ensure backend is running on port 5000

### **Issue 4: Tailwind CSS Not Working**
- **Error**: Styles not applying
- **Solution**: Check if `index.css` imports Tailwind properly

### **Issue 5: Image Upload Not Working**
- **Error**: Images not uploading
- **Solution**: Currently using base64 encoding (for demo). In production, use cloud storage.

## 🧪 **Testing the Application**

### **Test 1: Basic Functionality**
1. Start both backend and frontend
2. Go to `http://localhost:5173`
3. Register a new user
4. Login with the user

### **Test 2: Daily Check Submission**
1. Go to "Daily Checks" → "New Daily Check"
2. Select a vehicle
3. Fill out the checklist
4. Submit (should show admin notification)

### **Test 3: Monthly Report with Images**
1. Go to "Monthly Reports" → "New Monthly Report"
2. Select a vehicle
3. Upload some images
4. Submit (should show admin notification)

### **Test 4: Admin Notifications**
1. Login as admin user
2. Check the bell icon in navbar
3. Should show pending submissions

## 📋 **Database Schema Verification**

### **DailyCheck Model:**
- ✅ `adminStatus` field added
- ✅ `adminNotification` object added
- ✅ `submittedToAdmin` boolean added

### **MonthlyReport Model:**
- ✅ `images` array added
- ✅ `adminStatus` field added
- ✅ `submittedToAdmin` boolean added

## 🔍 **Debugging Steps**

1. **Check Browser Console:**
   - Open Developer Tools (F12)
   - Look for JavaScript errors
   - Check Network tab for failed requests

2. **Check Backend Logs:**
   - Look at terminal where backend is running
   - Check for error messages

3. **Check Database:**
   - Verify MongoDB is running
   - Check if data is being saved

## 🚀 **Production Deployment Notes**

1. **Image Upload**: Replace base64 with cloud storage (AWS S3, Cloudinary)
2. **Environment Variables**: Set proper production values
3. **Database**: Use MongoDB Atlas for production
4. **Security**: Add proper authentication middleware
5. **Error Handling**: Add comprehensive error handling

## 📞 **Support**

If you encounter issues:
1. Check this guide first
2. Verify all dependencies are installed
3. Check console for error messages
4. Ensure MongoDB is running
5. Verify all environment variables are set

---

**Status**: ✅ Ready to run with minor configuration needed
