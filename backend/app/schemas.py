from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str
    role: Optional[str] = "employee"

class User(UserBase):
    id: int
    role: str
    created_at: datetime

    class Config:
        orm_mode = True

class CustomerBase(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    contact_person: Optional[str] = None

class CustomerCreate(CustomerBase):
    pass

class Customer(CustomerBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True

class InvoiceBase(BaseModel):
    customer_id: int
    amount: int
    status: Optional[str] = "pending"

class InvoiceCreate(InvoiceBase):
    pass

class Invoice(InvoiceBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
