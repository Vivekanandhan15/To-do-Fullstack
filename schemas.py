from pydantic import BaseModel
from typing import Optional
from datetime import date

class CreateTodo(BaseModel):
    task: str
    priority: str
    duedate: date
    status: str = "Pending" 

class UpdateTodo(BaseModel):
    task: Optional[str] = None
    priority: Optional[str] = None
    duedate: Optional[date] = None
    status: Optional[str] = None

