import pandas as pd
import joblib

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.neighbors import NearestNeighbors

# ==========================
# Load Dataset
# ==========================

df = pd.read_csv("../dataset/cleaned_laptop.csv")

full_data = df.copy()

# ==========================
# Feature AI
# ==========================

features = df[
    [
        "Company",
        "Inches",
        "Ram",
        "Memory",
        "OpSys",
        "Weight"
    ]
].copy()

# ==========================
# Preprocessing
# ==========================

categorical = [
    "Company",
    "OpSys"
]

numeric = [
    "Inches",
    "Ram",
    "Memory",
    "Weight"
]

preprocessor = ColumnTransformer(

    transformers=[

        (
            "cat",
            OneHotEncoder(handle_unknown="ignore"),
            categorical
        ),

        (
            "num",
            StandardScaler(),
            numeric
        )

    ]

)

X = preprocessor.fit_transform(features)

# ==========================
# KNN
# ==========================

knn = NearestNeighbors(
    n_neighbors=5,
    metric="euclidean"
)

knn.fit(X)

# ==========================
# Save
# ==========================

joblib.dump(knn, "../model/knn_model.pkl")
joblib.dump(preprocessor, "../model/preprocessor.pkl")
joblib.dump(full_data, "../model/full_data.pkl")

print("="*50)
print("MODEL BERHASIL DIBUAT")
print("="*50)

print("Jumlah data :", len(df))
print("Jumlah fitur :", X.shape[1])