import pandas as pd
from pymongo import MongoClient
from datetime import datetime
from sklearn.cluster import KMeans

client = MongoClient("mongodb://localhost:27017/")
db = client['customer_segmentation']
purchases = pd.DataFrame(list(db.purchases.find()))

if purchases.empty:
    print("No data found.")
    exit()

purchases['TotalPrice'] = purchases['quantity'] * purchases['price']
rfm = purchases.groupby('customerId').agg({
    'date': lambda x: (datetime.now() - x.max()).days,
    'invoiceNo': 'nunique',
    'TotalPrice': 'sum'
}).rename(columns={'date': 'Recency', 'invoiceNo': 'Frequency', 'TotalPrice': 'Monetary'})

kmeans = KMeans(n_clusters=4)
rfm['Segment'] = kmeans.fit_predict(rfm)

segments = rfm.reset_index().to_dict(orient='records')
db.segments.delete_many({})
db.segments.insert_many(segments)
print("Segmentation complete")
