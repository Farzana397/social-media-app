# Vibe ✦ — Social Media App

A full-stack social media application built with the MERN stack. Share posts, follow people, like & comment, and get real-time notifications.

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

---

## Features

- User Authentication (Register / Login / Logout)
- Forgot Password with Email Reset Link
- Create, Delete Posts
- Like & Comment on Posts
- Follow / Unfollow Users
- Notifications (likes, comments, follows)
- User Profile Page
- Responsive Design

---

## Tech Stack

**Frontend:**
- React.js
- React Router DOM
- Axios
- React Hot Toast
- React Icons

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- JSON Web Token (JWT)
- Bcrypt.js
- Nodemailer
- Cookie Parser

---

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- Gmail App Password (for email feature)

### Installation

**1. Clone the repository:**
```bash
git clone https://github.com/তোমার-username/social-media-app.git
cd social-media-app
```

**2. Backend setup:**
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

Run the backend:
```bash
npm run dev
```

**3. Frontend setup:**
```bash
cd frontend
npm install
npm start
```

The app will run at `http://localhost:3000`

---

## Project Structure

```
social-media-app/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── emailConfig.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   ├── userController.js
│   │   └── notificationController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Notification.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── post.js
│   │   ├── user.js
│   │   └── notification.js
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar.js
        │   ├── PostCard.js
        │   └── Notification.js
        ├── context/
        │   └── AuthContext.js
        └── pages/
            ├── Home.js
            ├── Login.js
            ├── Register.js
            ├── Profile.js
            ├── ForgotPassword.js
            └── ResetPassword.js
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| POST | /api/auth/logout | Logout user |
| GET | /api/auth/me | Get current user |
| POST | /api/auth/forgot-password | Send reset email |
| PUT | /api/auth/reset-password/:token | Reset password |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Get all posts |
| POST | /api/posts | Create a post |
| PUT | /api/posts/like/:id | Like or unlike post |
| POST | /api/posts/comment/:id | Comment on post |
| DELETE | /api/posts/:id | Delete post |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users/profile/:username | Get user profile |
| POST | /api/users/follow/:id | Follow or unfollow user |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/notifications | Get notifications |
| PUT | /api/notifications/read | Mark all as read |

---

## Author

**Farzana Mim**
- GitHub: [@তোমার-username](https://github.com/তোমার-username)

---

## License

This project is open source and available under the [MIT License](LICENSE).