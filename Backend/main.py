from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
import os

app = FastAPI()

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

FILE_NAME = "tasks.json"

# Create file if not exists
if not os.path.exists(FILE_NAME):
    with open(FILE_NAME, "w") as f:
        json.dump([], f)

# Load tasks
def load_tasks():
    with open(FILE_NAME, "r") as f:
        return json.load(f)

# Save tasks
def save_tasks(tasks):
    with open(FILE_NAME, "w") as f:
        json.dump(tasks, f, indent=2)

# Request model
class Task(BaseModel):
    title: str

# Smart priority detection feature
def detect_priority(title):
    title = title.lower()

    if "urgent" in title or "asap" in title:
        return "High"

    elif "meeting" in title or "assignment" in title:
        return "Medium"

    return "Low"

# Get all tasks
@app.get("/tasks")
def get_tasks():
    return load_tasks()

# Add task
@app.post("/tasks")
def add_task(task: Task):
    tasks = load_tasks()

    new_task = {
        "id": len(tasks) + 1,
        "title": task.title,
        "completed": False,
        "priority": detect_priority(task.title)
    }

    tasks.append(new_task)

    save_tasks(tasks)

    return new_task

# Toggle task completion
@app.put("/tasks/{task_id}")
def update_task(task_id: int):
    tasks = load_tasks()

    for task in tasks:
        if task["id"] == task_id:
            task["completed"] = not task["completed"]

    save_tasks(tasks)

    return {"message": "Task updated"}

# Delete task
@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    tasks = load_tasks()

    tasks = [task for task in tasks if task["id"] != task_id]

    save_tasks(tasks)

    return {"message": "Task deleted"}