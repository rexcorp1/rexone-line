from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from . import models, schemas, database
from typing import List

app = FastAPI()

def create_tables():
    models.Base.metadata.create_all(bind=database.engine)

@app.on_event("startup")
def on_startup():
    create_tables()

@app.post("/api/auth/register", response_model=schemas.User)
def register_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Username already registered")
    
    # Untuk produksi, gunakan hash yang aman seperti bcrypt
    hashed_password = "hashed_" + user.password  
    
    new_user = models.User(
        username=user.username,
        hashed_password=hashed_password,
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/auth/login")
def login_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if not db_user or "hashed_" + user.password != db_user.hashed_password:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid username or password")

    # Untuk produksi, buat dan kembalikan JWT
    return {"message": "Login successful", "user_role": db_user.role}

@app.get("/api/customers", response_model=List[schemas.Customer])
def get_customers(db: Session = Depends(database.get_db)):
    customers = db.query(models.Customer).all()
    return customers

@app.post("/api/customers", response_model=schemas.Customer, status_code=status.HTTP_201_CREATED)
def create_customer(customer: schemas.CustomerCreate, db: Session = Depends(database.get_db)):
    new_customer = models.Customer(**customer.dict())
    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)
    return new_customer

@app.post("/api/invoices", response_model=schemas.Invoice, status_code=status.HTTP_201_CREATED)
def create_invoice(invoice: schemas.InvoiceCreate, db: Session = Depends(database.get_db)):
    new_invoice = models.Invoice(**invoice.dict())
    db.add(new_invoice)
    db.commit()
    db.refresh(new_invoice)
    return new_invoice

@app.get("/api/invoices", response_model=List[schemas.Invoice])
def get_invoices(db: Session = Depends(database.get_db)):
    invoices = db.query(models.Invoice).all()
    return invoices
