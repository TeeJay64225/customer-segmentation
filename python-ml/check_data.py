# python-ml/check_data.py
from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["customer_segmentation"]
collection = db["transactions"]

print(f"Total transactions: {collection.count_documents({})}")
print("Sample transaction:", collection.find_one())
