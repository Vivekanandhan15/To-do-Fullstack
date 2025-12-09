from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

DBURL = "Your Dburl"
engine = create_engine(DBURL)
SessionLocal = sessionmaker(autoflush=False,autocommit=False,bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()    

