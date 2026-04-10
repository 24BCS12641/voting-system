# 🗳 SecureVote – Full Stack Voting System

A modern **full-stack voting system web application** built using React, Node.js, Express, and MongoDB.
This project allows users to vote securely and enables admin to manage elections efficiently.

---

## 🚀 Project Overview

SecureVote is designed to simulate a real-world digital voting system with:

* Secure login & registration
* One-user-one-vote system
* Admin-controlled election management
* Real-time result visualization

---

## ✨ Key Features

### 👤 User Features

* Register & Login system
* Cast vote (only once)
* View election results
* Clean and responsive UI

### 👨‍💼 Admin Features

* Add candidates
* Edit candidate details
* Delete candidates
* Reset votes
* Delete election
* Role-based access (admin only)

---

## 🛠 Tech Stack

| Technology   | Purpose           |
| ------------ | ----------------- |
| React.js     | Frontend UI       |
| Node.js      | Backend runtime   |
| Express.js   | API handling      |
| MongoDB      | Database          |
| Tailwind CSS | Styling           |
| Axios        | API communication |

---

## 📂 Project Structure

```
voting-system/
│
├── frontend/        # React application
│   ├── src/
│   ├── public/
│
├── backend/         # Node + Express server
│   ├── models/
│   ├── routes/
│   ├── server.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔧 Step 1: Clone Repository

```
git clone https://github.com/your-username/voting-system.git
cd voting-system
```

---

### 🔧 Step 2: Setup Backend

```
cd backend
npm install
node server.js
```

Backend runs on:
👉 http://localhost:5000

---

### 💻 Step 3: Setup Frontend

```
cd frontend
npm install
npm start
```

Frontend runs on:
👉 http://localhost:3000

---

## 🔐 Admin Access

To access admin panel:

👉 Register using:

```
Email: admin@gmail.com
```

👉 Only this user can:

* Access `/admin`
* Manage candidates
* Control elections

---

## 📊 System Workflow

1. Admin adds candidates
2. Users register & login
3. Users cast vote (only once)
4. Votes stored in MongoDB
5. Results displayed dynamically

---

## 📸 Screenshots

(Add your screenshots here for better presentation)

* Login Page
  <img width="1892" height="862" alt="image" src="https://github.com/user-attachments/assets/a768c9b2-2806-4b14-a413-71a2369943f8" />

* Register Page
  <img width="1900" height="867" alt="image" src="https://github.com/user-attachments/assets/3d185704-ff02-40e3-9b19-29f5bc28211c" />

* Voting Page
  <img width="1900" height="873" alt="image" src="https://github.com/user-attachments/assets/2681796f-9bda-45da-a4da-803ec171d362" />

* Results Page
  <img width="1898" height="862" alt="image" src="https://github.com/user-attachments/assets/5422ae00-fda5-44d4-b1df-9f75a50f99cf" />

* Admin Panel
  <img width="1858" height="831" alt="image" src="https://github.com/user-attachments/assets/b2e69e56-0c3a-4825-926f-80a848daec9f" />


---

## 🧠 Concepts Used

* REST API
* CRUD operations
* React Hooks (useState, useEffect)
* Role-based authentication
* State management
* Client-server architecture

---

## 🚀 Future Improvements

* 🗳 Multiple election system
* 🔐 JWT authentication
* 📊 Advanced charts (Pie/Bar)
* 🌐 Deployment (Vercel + Render)
* 🖼 Image upload instead of URL

---

## 👨‍💻 Author

**Sunny Kumar**

---

## ⭐ Support

If you like this project:

👉 Give it a ⭐ on GitHub
👉 Share with others
👉 Add to your portfolio

---

## 📌 Conclusion

This project demonstrates a complete **full-stack application** with authentication, database integration, and real-world functionality. It is suitable for academic submission, portfolio showcase, and interviews.
