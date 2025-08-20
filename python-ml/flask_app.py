# flask_app.py
from flask import Flask, request, jsonify
import pandas as pd
from sklearn.cluster import KMeans
from datetime import datetime

app = Flask(__name__)

@app.route("/api/purchase-history", methods=["POST"])
def analyze_purchase_history():
    data = request.json.get("purchases", [])
    df = pd.DataFrame(data)

    # Ensure date format
    df["InvoiceDate"] = pd.to_datetime(df["InvoiceDate"])

    # Calculate RFM metrics
    now = datetime.now()
    rfm = df.groupby("CustomerID").agg({
        "InvoiceDate": lambda x: (now - x.max()).days,  # Recency
        "InvoiceNo": "count",                           # Frequency
        "TotalPrice": "sum"                             # Monetary
    }).reset_index()

    rfm.columns = ["CustomerID", "Recency", "Frequency", "Monetary"]

    # KMeans clustering (optional)
    kmeans = KMeans(n_clusters=4, random_state=42)
    rfm["Cluster"] = kmeans.fit_predict(rfm[["Recency", "Frequency", "Monetary"]])

    return jsonify(rfm.to_dict(orient="records"))
