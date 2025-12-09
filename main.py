from fastapi import FastAPI,Depends,HTTPException
from database import get_db,SessionLocal,engine
from models import Todo,Base
from schemas import CreateTodo,UpdateTodo
from datetime import date
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(engine)


@app.get("/all_tasks")
def get_all(db: SessionLocal = Depends(get_db)):
    return db.query(Todo).all()


@app.get("/get_by_id/{id}")
def get_by_id(id: int, db: SessionLocal = Depends(get_db)):
    task = db.query(Todo).filter(Todo.id == id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task Not Found")
    return task


@app.post("/Add_new_task")
def create_new_task(data: CreateTodo, db: SessionLocal = Depends(get_db)):

    todo = Todo(
        Task=data.task,
        Priority=data.priority,
        Duedate=data.duedate,
        Status=data.status,
        Createat=date.today(),
    )
    db.add(todo)
    db.commit()
    db.refresh(todo)

    return {"message": "Task created successfully", "task": todo.id}


@app.put("/update_task/{id}")
def update_task(id: int, data: UpdateTodo, db: SessionLocal = Depends(get_db)):
    todo = db.query(Todo).filter(Todo.id == id).first()

    if not todo:
        raise HTTPException(status_code=404, detail="Task not found")

    if data.task: todo.Task = data.task
    if data.priority: todo.Priority = data.priority
    if data.duedate: todo.Duedate = data.duedate
    if data.status: todo.Status = data.status

    db.commit()
    db.refresh(todo)

    return {"message": "Task updated successfully", "task_id": todo.id}


@app.delete("/delete_task/{id}")
def delete_task(id: int, db: SessionLocal = Depends(get_db)):
    task = db.query(Todo).filter(Todo.id == id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not Found")
    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully", "task_id": id}