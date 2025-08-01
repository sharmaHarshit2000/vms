- Launch EC2 instance
- Install Python, FastAPI, Uvicorn
- Upload `backend/` code
- Run backend with screen or systemd:
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
```
- Open port 8000 in EC2 security group