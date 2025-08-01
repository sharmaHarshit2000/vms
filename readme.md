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

## 📂 Folder Structure

```
project-root/
├── backend/
│   ├── main.py
│   ├── stream_manager.py
│   ├── ai_models.py
│   └── sample_videos/
│       ├── cam1.mp4
│       ├── cam2.mp4
│       └── cam3.mp4
├── frontend/
│   ├── index.html
│   ├── vite.config.js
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
pip install fastapi uvicorn opencv-python
```

**Start the backend server:**

```bash
uvicorn main:app --reload
```

### ✅ Frontend (React + Vite)

**Install dependencies:**

```bash
cd frontend
npm install
```

**Run development server:**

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

## 🧪 Testing

- Add your `.mp4` video files to `backend/sample_videos/`
- Start each stream via:
  ```
  GET http://localhost:8000/start-stream/cam1
  GET http://localhost:8000/start-stream/cam2
  ```
- Visit dashboard at `http://localhost:5173`

---

## 📦 Deployment (Optional)

- Host Backend on **Render** or **EC2**
- Host Frontend on **Vercel** or **Netlify**
- Make sure both are **publicly accessible**

---

## 👨‍💻 Author

Harshit Sharma  
Assignment Project – VMS + AI  
2025
