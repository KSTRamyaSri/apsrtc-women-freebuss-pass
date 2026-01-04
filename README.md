
# 🚌 APSRTC Bus Management & Safety System

This is a **full-stack project** focused on bus safety, complaints, and emergency (SOS) features.

The project has **two parts**:

* **Backend** → Django + Django REST Framework
* **Frontend** → React Native (Expo)

Both parts are cloned and run **separately**.

---

## 📖 Project Description

This system helps in:

* Managing users using phone numbers
* Registering bus complaints
* Handling SOS emergencies
* Connecting a mobile app with backend APIs

The project is mainly built for **learning and academic purposes**.

---

## 🛠 Tech Stack

### Backend

* Python
* Django
* Django REST Framework

### Frontend

* React Native
* Expo
* JavaScript / TypeScript

---

## 📂 Project Structure (General)

```
root-folder/
│
├── backend/     # Django backend
│
└── frontend/      # React Native frontend
```

> Folder names may vary depending on your setup.

---

## 🚀 How to Clone the Project 

### 1️⃣ Clone the repository

```bash
git clone apsrtc-women-freebuss-pass
```

### 2️⃣ Move into the cloned folder

```bash
cd <CLONED_FOLDER_NAME>
```

👉 Use `ls` (Linux/Mac) or `dir` (Windows) to see the folder name if unsure.

---

## ⚙️ Backend Setup (Django)

### 3️⃣ Go to backend folder

```bash
cd backend
```

### 4️⃣ Create virtual environment

```bash
python -m venv env
```

### 5️⃣ Activate virtual environment

**Windows**

```bash
env\Scripts\activate
```

**Linux / macOS**

```bash
source env/bin/activate
```

### 6️⃣ Install required packages

```bash
pip install -r requirements.txt
```

### 7️⃣ Run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 8️⃣ Start backend server

```bash
python manage.py runserver
```

Backend runs at:

```
http://127.0.0.1:8000/
```

---

## 📱 Frontend Setup (React Native – Expo)

### 9️⃣ Go back to root folder

```bash
cd ..
```

### 🔟 Go to frontend folder

```bash
cd frontend
```

### 1️⃣1️⃣ Install dependencies

```bash
npm install
```

If you face dependency errors:

```bash
npm install --legacy-peer-deps
```

### 1️⃣2️⃣ Start Expo server

```bash
npx expo start
```

* Scan QR using **Expo Go**
* Or run on emulator

---

## ⚠️ Important Notes

* Backend and frontend run **independently**
* Always start **backend first**
* Update API URLs correctly in frontend
* Do not commit `env`, `node_modules`, or `.expo`

---

## 🚫 Files to Ignore

### Backend

```
env/
__pycache__/
db.sqlite3
```

### Frontend

```
node_modules/
.expo/
```

---




