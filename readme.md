# 🎥 Video Management System (VMS) with AI Integration

A lightweight, scalable Video Management System (VMS) that accepts multiple video/image streams and integrates simulated AI models to detect assets and defects in real time.

---

## 📌 Features

- ✅ Supports 10+ camera/video/image streams
- 🤖 Integrates simulated AI models:
  - Asset Detection
  - Defect Check
- ⚡ Built with **FastAPI (backend)** and **React + Vite (frontend)**
- 📈 Dynamic dashboard to view live model outputs
- 🧠 Easily extendable to real AI models (YOLO, TensorFlow, etc.)
- 🌐 Deployed-ready (AWS/Render/Vercel compatible)

---

## 🌍 Live Links

- 🔗 **Backend (Render)**: [https://vms-nl3n.onrender.com/](https://vms-nl3n.onrender.com/)
- 🔗 **Frontend (Vercel)**: [https://vms-jade-sigma.vercel.app/](https://vms-jade-sigma.vercel.app/)

---

## 📂 Folder Structure

```
project-root/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── stream_manager.py
│   │   ├── ai_models.py
│   │   └── routes.py
│   ├── sample_videos/
│   │   ├── cam1.mp4
│   │   ├── cam2.mp4
│   │   └── cam3.mp4
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── .env
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── components/
│           └── Dashboard.jsx
```

---

## 🚀 Getting Started

### ✅ Backend (FastAPI)

**Install dependencies:**

```bash
cd backend
pip install -r requirements.txt
```

**Start the backend server locally:**

```bash
uvicorn app.main:app --reload
```

### ✅ Frontend (React + Vite)

**Install dependencies:**

```bash
cd frontend
npm install
```

**Run the frontend dev server:**

```bash
npm run dev
```

---

## 🔁 API Endpoints

| Endpoint                     | Description                |
| ---------------------------- | -------------------------- |
| `GET /streams`               | List active camera streams |
| `GET /start-stream/{cam_id}` | Start video stream         |
| `GET /model-output/{cam_id}` | Get simulated model output |

---

## 📸 Sample Output (Frontend UI)

```
📹 VMS Dashboard

cam1
  Asset Detection: Partial
  Defect Check: Crack

cam2
  Asset Detection: Missing
  Defect Check: No Defect
```

---

## ✅ Requirements Match

| Requirement                   | Status |
| ----------------------------- | ------ |
| Multi-stream support (10+)    | ✅     |
| Multiple AI models per stream | ✅     |
| Flask/FastAPI used            | ✅     |
| React dashboard (Responsive)  | ✅     |
| Model results shown in UI     | ✅     |
| Output served via API         | ✅     |

---

## 🧪 Testing Instructions

1. Place `.mp4` files inside: `backend/sample_videos/`
2. Start each stream by visiting:

```
GET https://vms-nl3n.onrender.com/start-stream/cam1
GET https://vms-nl3n.onrender.com/start-stream/cam2
GET https://vms-nl3n.onrender.com/start-stream/cam3
```

3. Visit the frontend dashboard:
   [https://vms-jade-sigma.vercel.app/](https://vms-jade-sigma.vercel.app/)

4. Confirm that the camera cards and model outputs are displayed.

---

## 📦 Deployment

- ✅ **Backend** hosted on **Render**
- ✅ **Frontend** hosted on **Vercel**
- ✅ Publicly accessible, no login required

---

📁 GitHub Repo
🔗 https://github.com/sharmaHarshit2000/vms
