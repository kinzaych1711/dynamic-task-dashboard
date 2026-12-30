
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from backend.database import get_connection, create_table
from backend.models import TaskCreate, TaskUpdate

app = FastAPI(title="Dynamic Task Dashboard API")

# Allow frontend to connect with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database table
@app.on_event("startup")
def startup():
    create_table()


# READ: Get all tasks
@app.get("/tasks")
def get_tasks():
    connection = get_connection()
    tasks = connection.execute(
        "SELECT * FROM tasks"
    ).fetchall()
    connection.close()

    return [dict(task) for task in tasks]


# CREATE: Add new task
@app.post("/tasks")
def create_task(task: TaskCreate):
    connection = get_connection()

    cursor = connection.execute(
        "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)",
        (task.title, task.description, task.status)
    )

    connection.commit()
    task_id = cursor.lastrowid
    connection.close()

    return {"message": "Task created successfully", "id": task_id}


# UPDATE: Edit existing task
@app.put("/tasks/{task_id}")
def update_task(task_id: int, task: TaskUpdate):
    connection = get_connection()

    result = connection.execute(
        "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?",
        (task.title, task.description, task.status, task_id)
    )

    connection.commit()
    connection.close()

    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="Task not found")

    return {"message": "Task updated successfully"}


# DELETE: Remove task
@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    connection = get_connection()

    result = connection.execute(
        "DELETE FROM tasks WHERE id = ?",
        (task_id,)
    )

    connection.commit()
    connection.close()

    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="Task not found")

    return {"message": "Task deleted successfully"}


@app.get("/")
def home():
    return {"message": "Dynamic Task Dashboard API is running"}
