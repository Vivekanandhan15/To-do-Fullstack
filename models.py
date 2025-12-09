from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Integer,String,Column,Date
from sqlalchemy.sql import func

Base = declarative_base()

class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    Task = Column(String, nullable=False)
    Priority = Column(String, nullable=False)
    Duedate = Column(Date,nullable=True)
    Status = Column(String, default="Pending")
    Createat = Column(Date,server_default=func.now())