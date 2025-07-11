# 🎓 Diploma Final Year Project – Borneo Bliss Tourism Website

## 📌 Project Overview

**Borneo Bliss** is a web-based tourism platform designed to connect **eco-conscious travelers** to curated, sustainable travel experiences across Borneo. Developed as a Final Year Project for **CPT4214 (Trimester 2430)** under the **Faculty of Computing and Informatics**, the system allows users to **discover, book, and learn** about responsible tourism.

### 🔍 Key Goals
- Promote local, eco-friendly, and cultural tourism
- Enable seamless booking and secure payment
- Educate users through interactive sustainability modules
- Showcase hidden local gems through a visual-first design
- Provide multilingual support and smart tour suggestions

---

## 👨‍💻 Team Members
---------------------------------------------------------------------
| Name          | Student ID      | Role                            |
|---------------|-----------------|---------------------------------|
| Chin Zi Qi    | 1221207168      | Database & Documentation Lead   |
| Lee Sii Ca    | 1221206370      | Frontend Developer              |
| Lim Yi Ting   | 1221208482      | Backend Developer               |
---------------------------------------------------------------------

> **Supervisor:** Madam Ruzanna  
> **Panels:** Madam Suraya，Madam Lusiana

---

## 🧠 Tech Stack

| Category      | Tools Used                          |
|---------------|-------------------------------------|
| Frontend      | React.js, Tailwind CSS, JavaScript  |
| Backend       | Node.js, Express.js                 |
| Database      | MySQL                               |
| File Upload   | Multer                              |
| Email OTP     | Nodemailer                          |
| Deployment    | Vite, Aiven Console Hosting         |
| AI Chatbot    | React Chatling (Mock Implementation)|
| Language      | i18next (Multilingual Support)      |

---

## ⚙️ 1. Clone the Repository

```bash
git clone https://github.com/Jessicaaa05/BorneoBliss.git
cd BorneoBliss
```

---

## ▶️ 2. Run the Frontend (React + Vite)
1. Open a new terminal in VSCode.
2. Navigate to the frontend directory:
```bash
cd client
npm install
npm run dev
```
3. Visit http://localhost:5173 in your browser.

---

## 🛠️ 3. Run the Backend (Node.js + Express)
1. Open another terminal in VSCode.
2. Navigate to the backend directory:
```bash
cd server
npm install
```
3. Create a .env file and add the following:
```env
DB_HOST=borneo-bliss-borneo-bliss.g.aivencloud.com
DB_PORT=23710
DB_USER=avnadmin
DB_PASS=AVNS_hsNaIm-Ckm1tCW5gznD
DB_NAME=defaultdb
```
4. Start the backend server:
```bash
npm run dev
```
OR
```bash
node index.js
```
5. The backend should now be running at http://localhost:5174.

---

## 🧪 Testing Credentials

Use the following test accounts to explore Borneo Bliss’s features during demo or testing:

### 👤 Personal Account
- **Username:** Lim  
- **Password :** 12345678

### 🏢 Business Account
- **Username:** Ctest  
- **Password :** 1234Test

### 🛠️ Admin Account
- **Username:** Admin2  
- **Password :** 123

---

### 🧪 Testing Guidelines

During the demo or testing, you may:

- Test login using the above accounts
- Add items to cart and proceed to booking
- Attempt manual bank payment and upload proof
- Use admin panel to view, verify, or delete records
- Switch languages to test i18n integration
- View Order Summary after payment

---

## 🔄 Project Structure Overview
```bash
📁 BorneoBliss/
├── client/             # Frontend (React + Vite)
│   ├── messages/
│   ├── public/
│   ├── src/
│   └── ...
├── server/             # Backend (Node.js + Express)
│   ├── uploads/
│   ├── .env
│   ├── index.js
│   └── ...
└── README.md           # Project documentation
```

---
---

## 🎉 Final Remark

This project marks the culmination of our Diploma journey at Multimedia University. *Borneo Bliss* is not just a tourism platform—it is a reflection of our learning, growth, and dedication over the past years. We are proud to present this final year project as a symbol of our teamwork, technical skills, and commitment to building meaningful digital solutions.

> *Thank you to our supervisor, panels, and everyone who supported us throughout this journey.*

---

**🕓 Last Updated:** 12:55 AM · 12/7/2025
