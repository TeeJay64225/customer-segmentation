
import pandas as pd
import numpy as np
from pymongo import MongoClient
from datetime import datetime
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

client = MongoClient("mongodb://localhost:27017/")
db = client["customer_segmentation"]
transactions = list(db["transactions"].find())

# Step 2: Convert to DataFrame
df = pd.DataFrame(transactions)

# Debug: Inspect columns and data records
print("DEBUG columns from MongoDB:", df.columns.tolist())
print(df.head(2).to_dict())

# Step 3: Rename necessary columns to expected format
df.rename(columns={
    'CustomerID': 'customer_id',
    'InvoiceDate': 'purchase_date',
    'UnitPrice': 'unit_price',
    'Quantity': 'quantity'
}, inplace=True)

# Step 4: Derive amount and fix data types
df['customer_id'] = df['customer_id'].astype(str)
df['amount'] = df['unit_price'] * df['quantity']
df['purchase_date'] = pd.to_datetime(df['purchase_date'])

# Step 5: Compute RFM features
NOW = df['purchase_date'].max() + pd.Timedelta(days=1)
rfm = df.groupby('customer_id').agg({
    'purchase_date': lambda x: (NOW - x.max()).days,
    'customer_id': 'count',
    'amount': 'sum'
})
rfm.columns = ['Recency', 'Frequency', 'Monetary']
rfm = rfm.reset_index()

# Step 6: Normalize and apply KMeans
scaler = StandardScaler()
rfm_scaled = scaler.fit_transform(rfm[['Recency', 'Frequency', 'Monetary']])
kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
rfm['Segment'] = kmeans.fit_predict(rfm_scaled)

# Step 7: Label the segments
labels_map = {
    0: 'Loyal',
    1: 'At Risk',
    2: 'New Customers',
    3: 'Champions'
}
rfm['Segment_Label'] = rfm['Segment'].map(labels_map)

# Step 8: Save to MongoDB
db['segments'].delete_many({})
segment_docs = rfm.to_dict(orient='records')
db['segments'].insert_many(segment_docs)

print("✅ Segmentation complete. Segments saved to MongoDB.")
