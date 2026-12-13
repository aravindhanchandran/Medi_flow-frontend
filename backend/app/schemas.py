from pydantic import BaseModel

class MedicineCreate(BaseModel):
    name: str
    stock: int
    daily_usage: int
    expiry_date: str

class MedicineResponse(MedicineCreate):
    id: int

    class Config:
        from_attributes = True

class PatientCreate(BaseModel):
    name: str
    age: int
    gender: str
    disease: str
    medicine: str
    quantity: int
    phc: str
    visit_date: str


class PatientResponse(PatientCreate):
    id: int

    class Config:
        from_attributes = True
    
class MedicineUsageResponse(BaseModel):
    id: int
    medicine: str
    date: str
    quantity_used: int

    class Config:
        from_attributes = True

class PHCStockCreate(BaseModel):
    phc: str
    medicine: str
    stock: int


class PHCStockResponse(PHCStockCreate):
    id: int

    class Config:
        from_attributes = True