# Smart School Bus & Safety Monitoring Portal

A comprehensive MERN stack application for monitoring school bus health, daily safety checks, maintenance logs, and monthly reports.

## 🚌 Features

### Driver Features
- **Daily Vehicle Checks**: Complete safety checklists with vehicle selection
- **Maintenance Logging**: Record repairs, service tasks, and maintenance details
- **Monthly Reports**: Submit comprehensive monthly service reports
- **Vehicle Selection**: Easy dropdown selection of assigned vehicles

### Admin Features
- **Dashboard Analytics**: Charts and statistics for fleet health
- **Vehicle Management**: Add, edit, and manage fleet vehicles
- **User Management**: Manage drivers, mechanics, and admin users
- **Reports & Analytics**: Comprehensive reporting with date filtering
- **Real-time Monitoring**: Track daily checks and maintenance status

### Safety Checklist Items
- Brakes, Tires, Lights, Fuel, First Aid Kit
- Engine, Mirrors, Seatbelts, Horn, Wipers
- Final decision: Ready, Not Ready, Needs Service, Unsafe

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Express Validator** for input validation
- **CORS** for cross-origin requests

### Frontend
- **React.js** with functional components and hooks
- **React Router** for navigation
- **Chart.js** with React-ChartJS-2 for analytics
- **React Hook Form** for form management
- **React Hot Toast** for notifications
- **Lucide React** for icons
- **Tailwind CSS** for styling

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-school-bus-portal
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
smart-school-bus-portal/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── dailyCheckController.js
│   │   │   ├── maintenanceController.js
│   │   │   ├── monthlyReportController.js
│   │   │   └── vehicleController.js
│   │   ├── models/
│   │   │   ├── DailyCheck.js
│   │   │   ├── MaintenanceLog.js
│   │   │   ├── MonthlyReport.js
│   │   │   ├── User.js
│   │   │   └── Vehicle.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── dailyChecks.js
│   │   │   ├── maintenance.js
│   │   │   ├── monthlyReports.js
│   │   │   └── vehicles.js
│   │   └── index.js
│   ├── package.json
│   └── env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DailyCheckForm.jsx
│   │   │   ├── DailyCheckList.jsx
│   │   │   ├── MaintenanceForm.jsx
│   │   │   ├── MaintenanceList.jsx
│   │   │   ├── MonthlyReportForm.jsx
│   │   │   ├── MonthlyReportList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── VehicleManagement.jsx
│   │   │   ├── UserManagement.jsx
│   │   │   └── Reports.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## 🎨 Color Scheme

The application uses a professional color palette:
- **Primary Yellow**: #FFD700 (Golden yellow for highlights)
- **Primary Blue**: #1E90FF (Dodger blue for primary actions)
- **Dark Gray**: #2F4F4F (Dark slate gray for text and headers)
- **White**: #FFFFFF (Clean white backgrounds)

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Daily Checks
- `GET /api/daily-checks` - Get all daily checks
- `POST /api/daily-checks` - Create new daily check
- `GET /api/daily-checks/:id` - Get daily check by ID
- `PUT /api/daily-checks/:id` - Update daily check
- `DELETE /api/daily-checks/:id` - Delete daily check
- `GET /api/daily-checks/stats` - Get daily check statistics

### Maintenance
- `GET /api/maintenance` - Get all maintenance logs
- `POST /api/maintenance` - Create new maintenance log
- `GET /api/maintenance/:id` - Get maintenance log by ID
- `PUT /api/maintenance/:id` - Update maintenance log
- `DELETE /api/maintenance/:id` - Delete maintenance log
- `GET /api/maintenance/stats` - Get maintenance statistics

### Monthly Reports
- `GET /api/monthly-reports` - Get all monthly reports
- `POST /api/monthly-reports` - Create new monthly report
- `GET /api/monthly-reports/:id` - Get monthly report by ID
- `PUT /api/monthly-reports/:id` - Update monthly report
- `DELETE /api/monthly-reports/:id` - Delete monthly report
- `GET /api/monthly-reports/stats` - Get monthly report statistics

### Vehicles
- `GET /api/vehicles` - Get all vehicles
- `POST /api/vehicles` - Create new vehicle
- `GET /api/vehicles/:id` - Get vehicle by ID
- `PUT /api/vehicles/:id` - Update vehicle
- `DELETE /api/vehicles/:id` - Delete vehicle
- `GET /api/vehicles/stats` - Get vehicle statistics

## 🔐 User Roles

- **Driver**: Can perform daily checks, create maintenance logs, submit monthly reports
- **Mechanic**: Can create and update maintenance logs, view vehicle information
- **Admin**: Full access to all features, user management, and analytics

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the React application: `npm run build`
2. Deploy to platforms like Vercel, Netlify, or AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ for school bus safety and monitoring**