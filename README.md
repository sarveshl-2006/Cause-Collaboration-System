# Cause Collaboration System

## Project Overview

The Cause Collaboration System is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to connect volunteers with organizations through an efficient task management platform.

Organizations can create volunteer tasks, while volunteers can browse available opportunities, apply for tasks, and monitor their contributions through a dedicated dashboard. The system simplifies volunteer management by providing a centralized platform for task creation, application tracking, and contribution management.

---

## Features

- Create volunteer tasks
- Browse available volunteering opportunities
- Volunteer application system
- Contribution tracking dashboard
- RESTful API implementation
- MongoDB database integration
- Responsive user interface
- Modular frontend and backend architecture

---

## Technologies Used

### Frontend

- React.js
- JavaScript (ES6)
- HTML5
- CSS3

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Development Tools

- Visual Studio Code
- Postman
- Git
- GitHub

---

## Project Structure

```
Cause-Collaboration-System
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── App.js
│   │   ├── api.js
│   │   └── index.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## Project Workflow

1. Organizations create volunteer tasks.
2. Tasks are stored in MongoDB.
3. Volunteers browse available opportunities.
4. Volunteers apply for selected tasks.
5. Applications are assigned to volunteers.
6. Volunteers can monitor their completed and assigned tasks through the contribution dashboard.

---

## API Endpoints

### Task Management

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/tasks` | Create a volunteer task |
| GET | `/api/tasks` | Retrieve all volunteer tasks |

### Volunteer Management

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/apply/{id}?username={username}` | Apply for a volunteer task |
| GET | `/api/contributions?username={username}` | Retrieve volunteer contributions |

---

## Installation

### Clone Repository

```bash
git clone https://github.com/sarveshl-2006/Cause-Collaboration-System.git
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## Default Configuration

Frontend

```
http://localhost:3000
```

Backend

```
http://localhost:8080
```

MongoDB

```
mongodb://127.0.0.1:27017
```

---

## Future Enhancements

- User Authentication using JWT
- Organization Login Portal
- Volunteer Profile Management
- Email Notifications
- Admin Dashboard
- Task Approval Workflow
- Cloud Deployment
- Mobile Application Support
- Real-time Notifications
- Analytics Dashboard

---

## Author

**Sarvesh L**

Final Year B.E. Electrical and Electronics Engineering

Sri Krishna College of Engineering and Technology

---

## License

This project is developed for educational and academic purposes.
