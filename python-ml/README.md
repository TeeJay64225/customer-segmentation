# Python ML Component - Customer Segmentation

This directory contains the machine learning components for customer segmentation using RFM (Recency, Frequency, Monetary) analysis and K-Means clustering.

## Setup

### 1. Create Virtual Environment
```bash
cd python-ml
python -m venv .venv

# Activate virtual environment
# macOS/Linux:
source .venv/bin/activate

# Windows:
.venv\Scripts\activate
```

### 2. Install Dependencies
```bash
pip install pandas numpy pymongo scikit-learn python-dotenv
```

### 3. Environment Configuration
Create `.env` file:
```env
MONGO_URI=mongodb://localhost:27017/customer_segmentation
```

## Dataset Requirements

### Expected CSV Format (OnlineRetail.csv)
The dataset should contain these columns:
- `InvoiceNo` - Invoice number
- `StockCode` - Product code
- `Description` - Product description
- `Quantity` - Quantity purchased
- `InvoiceDate` - Purchase date (MM/DD/YYYY HH:MM format)
- `UnitPrice` - Price per unit
- `CustomerID` - Customer identifier
- `Country` - Customer country

### Sample Data Structure:
```csv
InvoiceNo,StockCode,Description,Quantity,InvoiceDate,UnitPrice,CustomerID,Country
536365,85123A,WHITE HANGING HEART T-LIGHT HOLDER,6,12/1/2010 8:26,2.55,17850,United Kingdom
536365,71053,WHITE METAL LANTERN,6,12/1/2010 8:26,3.39,17850,United Kingdom
```

## Scripts Overview

### 1. Data Loading (`load_dataset.py`)
Loads CSV data into MongoDB with preprocessing.

### 2. RFM Analysis (`analyze_and_segment.py`)
Performs customer segmentation using RFM analysis and K-Means clustering.

## Usage

### Step 1: Load Dataset
```bash
# Ensure OnlineRetail.csv is in the python-ml directory
python load_dataset.py
```

### Step 2: Run Segmentation Analysis
```bash
python analyze_and_segment.py
```