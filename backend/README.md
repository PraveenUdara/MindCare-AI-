# Oral Cancer Care AI Backend

FastAPI service for running the meditation recommendation model.

## Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The app calls:

```text
POST http://127.0.0.1:8000/recommend
```

To use a different backend URL in Expo, start the frontend with:

```bash
$env:EXPO_PUBLIC_API_BASE_URL="http://YOUR_IP:8000"
npm run web
```
