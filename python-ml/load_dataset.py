import pandas as pd
from pymongo import MongoClient
import os

# MongoDB connection
client = MongoClient(os.getenv("MONGO_URI", "mongodb://localhost:27017"))
db = client["customer_segmentation"]
collection = db["transactions"]

# Load dataset
def load_retail_data():
    # Update the path to where the CSV is located
    csv_path = "./OnlineRetail.csv"  # Place the CSV file in your backend folder
    df = pd.read_csv(csv_path, encoding='ISO-8859-1')

    # Clean dataset
    df = df.dropna(subset=["CustomerID"])
    df = df[df["Quantity"] > 0]
    df["InvoiceDate"] = pd.to_datetime(df["InvoiceDate"])

    # Convert float CustomerID to string
    df["CustomerID"] = df["CustomerID"].astype(str)

    # Store in MongoDB
    data_dict = df.to_dict("records")
    collection.delete_many({})  # Clean existing
    collection.insert_many(data_dict)
    print(f"✅ Loaded {len(data_dict)} transactions into MongoDB.")

if __name__ == "__main__":
    load_retail_data()
