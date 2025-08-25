# Interactive Product Tour Platform

A full-stack MERN application for creating and managing interactive product tours with a beautiful, responsive interface.

## 🚀 Features

- **User Authentication**: JWT-based signup and login system
- **Tour Management**: Create, edit, delete, and preview product tours
- **Interactive Editor**: Drag-and-drop step positioning with live preview
- **Responsive Design**: Beautiful light bluish theme optimized for all devices
- **Local Storage**: JSON-based data storage (easily upgradeable to MongoDB)
- **Protected Routes**: Role-based access control for user security

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Local JSON storage** (MongoDB-ready architecture)

## 📦 Installation

1. **Install Frontend Dependencies**
```bash
npm install
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

## 🚀 Running the Application

### Start Backend Server
```bash
# From project root
npm run backend

# Or with auto-reload for development
npm run backend:dev
```
Backend runs on: `http://localhost:5000`

### Start Frontend Development Server
```bash
# From project root
npm run dev
```
Frontend runs on: `http://localhost:5173`

## 📁 Project Structure

```
project-root/
├── backend/                 # Express.js backend
│   ├── server.js           # Main server file
│   ├── config/db.js        # JSON database configuration
│   ├── models/             # Data models
│   ├── routes/             # API routes
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Auth middleware
│   └── data/              # JSON data files (auto-created)
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── context/           # React context
│   ├── types/             # TypeScript definitions
│   └── App.tsx            # Main app component
└── README.md
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Tours
- `GET /api/tours` - Get user's tours (protected)
- `POST /api/tours` - Create new tour (protected)
- `GET /api/tours/:id` - Get specific tour (protected)
- `PUT /api/tours/:id` - Update tour (protected)
- `DELETE /api/tours/:id` - Delete tour (protected)

## 🎨 Design Features

- **Light Bluish Theme**: Soft, professional color palette
- **Responsive Layout**: Mobile-first design with breakpoints
- **Smooth Animations**: Hover effects and transitions
- **Modern UI**: Card-based layouts with subtle shadows
- **Interactive Elements**: Drag-and-drop positioning for tour steps

## 🔐 Authentication

- JWT tokens with 7-day expiration
- Password hashing with bcryptjs
- Protected routes with middleware
- Automatic token refresh on page reload

## 📊 Data Storage

Currently uses local JSON files for simplicity:
- `backend/data/users.json` - User accounts
- `backend/data/tours.json` - Product tours

**Easy MongoDB Migration**: The architecture is designed for easy database switching. Simply replace the `JsonDB` class in `config/db.js` with MongoDB operations.

## 🚀 Production Deployment

1. **Environment Variables**: Update `.env` file with production values
2. **Database**: Migrate to MongoDB for production use
3. **Security**: Update JWT secret and implement rate limiting
4. **Build**: Run `npm run build` for optimized frontend bundle

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Getting Started

1. **Sign Up**: Create a new account on the landing page
2. **Dashboard**: View and manage your tours
3. **Create Tour**: Use the interactive editor to build step-by-step guides
4. **Preview**: Test your tours before publishing
5. **Manage**: Edit, delete, and organize your tour collection

Ready to create amazing product tours? Start building today! 🚀