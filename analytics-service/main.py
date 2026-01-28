from fastapi import FastAPI, Query
from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
db = MongoClient("mongodb://localhost:27017").taskdb

#  1. User Statistics (already done)
@app.get("/analytics/user/{user_id}")
def user_stats(user_id: str):
    uid = ObjectId(user_id)

    total = db.tasks.count_documents({"userId": uid})
    completed = db.tasks.count_documents({"userId": uid, "status": "completed"})
    pending = db.tasks.count_documents({"userId": uid, "status": {"$ne": "completed"}})

    completion_rate = (completed / total * 100) if total > 0 else 0

    return {
        "total": total,
        "completed": completed,
        "pending": pending,
        "completionRate": round(completion_rate, 2)
    }

# ✅ 2. Productivity Trend Endpoint (NEW)
@app.get("/analytics/productivity/{user_id}")
def productivity_trend(
    user_id: str,
    start: str = Query(..., example="2026-01-01"),
    end: str = Query(..., example="2026-01-31")
):
    uid = ObjectId(user_id)
    start_date = datetime.fromisoformat(start)
    end_date = datetime.fromisoformat(end)

    pipeline = [
        {
            "$match": {
                "userId": uid,
                "createdAt": {"$gte": start_date, "$lte": end_date},
                "status": "completed"
            }
        },
        {
            "$group": {
                "_id": {"$dateToString": {"format": "%Y-%m-%d", "date": "$createdAt"}},
                "count": {"$sum": 1}
            }
        },
        {"$sort": {"_id": 1}}
    ]

    data = list(db.tasks.aggregate(pipeline))

    return {
        "userId": user_id,
        "trend": data
    }
