# Cognito Authentication System (React + AWS CDK)

This project implements a **complete authentication system using AWS Cognito**.
Users can **sign up, verify their email with OTP, log in, reset passwords, and authenticate using Google**.

The infrastructure for Cognito resources is created using **AWS CDK**, while the frontend is built with **React**.

---

## 🚀 Features

* User Signup with **email verification (OTP)**
* User Login with verified credentials
* **Email-based OTP confirmation**
* **Forgot Password** functionality
* **Google Social Login**
* Infrastructure created using **AWS CDK**
* Secure authentication with **AWS Cognito User Pool**

---

## 🏗️ Architecture

React Client → AWS Cognito User Pool → Email OTP Verification → Authentication

Flow:

1. User signs up using **email and password**.
2. Cognito sends a **verification code (OTP) to the email**.
3. User enters OTP on the verification page.
4. Backend confirms the user using **AWS SDK**.
5. User can now **log in**.
6. If the user forgets the password, they can **reset it using email OTP**.
7. Users can also authenticate using **Google OAuth**.

---

## 🛠️ Tech Stack

Frontend:

* React
* Axios
* AWS SDK

Backend:

* Node.js
* Express

Infrastructure:

* AWS CDK
* AWS Cognito User Pool
* Cognito App Client

Authentication:

* AWS Cognito
* Google OAuth

---

## 📁 Project Structure

```
cognito-auth-project
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── server.js
│   ├── controllers
│   ├── routes
│   └── services
│
├── infra
│   ├── bin
│   ├── lib
│   └── cdk.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/nagendra54/cognito-auth-project.git
cd cognito-auth-project
```

---

### 2️⃣ Install dependencies

Frontend:

```
cd frontend
npm install
```

Backend:

```
cd ../backend
npm install
```

---

### 3️⃣ Deploy AWS infrastructure

Inside the **infra folder**:

```
cd ../infra
npm install
cdk deploy
```

This will create:

* Cognito User Pool
* Cognito App Client

---

### 4️⃣ Configure environment variables

Create a `.env` file in the backend:

```
COGNITO_USER_POOL_ID=your_user_pool_id
COGNITO_CLIENT_ID=your_client_id
AWS_REGION=ap-south-1
```

---

### 5️⃣ Run the backend

```
cd backend
node server.js
```

---

### 6️⃣ Run the frontend

```
cd frontend
npm start
```

Application will run at:

```
http://localhost:3000
```

---

## 🔐 Authentication Flow

Signup → Email OTP Verification → Login → Home Page

Forgot Password Flow:

User Email → Reset OTP → New Password → Login

---

## 📌 Learning Outcomes

This project demonstrates:

* Building authentication systems using **AWS Cognito**
* Deploying infrastructure using **AWS CDK**
* Integrating **React with AWS services**
* Implementing **OTP verification flows**
* Using **Google social login with Cognito**

---

## 👨‍💻 Author

Nagendra Mani Putthambaka
