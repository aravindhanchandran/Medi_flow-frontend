from sqlalchemy import inspect
from app.database import engine

inspector = inspect(engine)

print("=" * 50)
print("Database Tables")
print("=" * 50)

for table in inspector.get_table_names():
    print(table)