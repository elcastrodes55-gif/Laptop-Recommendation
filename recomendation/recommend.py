import os
import joblib
import pandas as pd

# =====================================
# Load Model
# =====================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "model")

knn = joblib.load(os.path.join(MODEL_DIR, "knn_model.pkl"))
preprocessor = joblib.load(os.path.join(MODEL_DIR, "preprocessor.pkl"))
df = joblib.load(os.path.join(MODEL_DIR, "full_data.pkl"))

# =====================================
# Profil Kebutuhan
# =====================================

profiles = {

    "Kuliah": {
        "Company": "Bebas",
        "Inches": 14.0,
        "Ram": 8,
        "Memory": 256,
        "OpSys": "Windows",
        "Weight": 1.4
    },

    "Programming": {
        "Company": "Bebas",
        "Inches": 14.0,
        "Ram": 16,
        "Memory": 512,
        "OpSys": "Windows",
        "Weight": 1.6
    },

    "Gaming": {
        "Company": "Bebas",
        "Inches": 15.6,
        "Ram": 16,
        "Memory": 512,
        "OpSys": "Windows",
        "Weight": 2.3
    },

    "Editing": {
        "Company": "Bebas",
        "Inches": 15.6,
        "Ram": 32,
        "Memory": 1024,
        "OpSys": "Windows",
        "Weight": 2.2
    },

    "Office": {
        "Company": "Bebas",
        "Inches": 14.0,
        "Ram": 8,
        "Memory": 256,
        "OpSys": "Windows",
        "Weight": 1.5
    }

}

# =====================================
# Recommendation
# =====================================

def recommend(
    usage,
    brand="Bebas",
    ram=None,
    storage=None,
    os=None,
    top_n=5
):

    profile = profiles[usage].copy()

    # Override berdasarkan input user

    if brand != "Bebas":
        profile["Company"] = brand
    else:
        profile["Company"] = df["Company"].mode()[0]

    if ram is not None:
        profile["Ram"] = ram

    if storage is not None:
        profile["Memory"] = storage

    if os not in [None, "Bebas"]:
        profile["OpSys"] = os

    # ==========================
    # Transform input
    # ==========================

    input_df = pd.DataFrame([profile])

    X = preprocessor.transform(input_df)

    # Ambil kandidat lebih banyak
    distances, indices = knn.kneighbors(
        X,
        n_neighbors=min(len(df), 30)
    )

    hasil = []

    for distance, idx in zip(distances[0], indices[0]):

        laptop = df.iloc[idx].copy()

        # Filter Brand
        if brand != "Bebas":
            if laptop["Company"] != brand:
                continue

        # Filter OS
        if os not in [None, "Bebas"]:
            if laptop["OpSys"] != os:
                continue

        # Match Score (lebih realistis)
        similarity = max(
            70,
            min(
                99,
                round(100 - (distance * 8))
            )
        )

        laptop["Match"] = similarity

        hasil.append(laptop)

        if len(hasil) >= top_n:
            break

    return hasil


# =====================================
# TEST
# =====================================

if __name__ == "__main__":

    rekomendasi = recommend(

        usage="Programming",

        brand="Bebas",

        ram=16,

        storage=512,

        os="Windows",

        top_n=5

    )

    print("="*70)

    print("HASIL REKOMENDASI")

    print("="*70)

    for i, laptop in enumerate(rekomendasi, start=1):

        print(f"\n#{i}")

        print(f"Match        : {laptop['Match']}%")
        print(f"Nama         : {laptop['Product']}")
        print(f"Brand        : {laptop['Company']}")
        print(f"Tipe         : {laptop['TypeName']}")
        print(f"CPU          : {laptop['Cpu']}")
        print(f"RAM          : {laptop['Ram']} GB")
        print(f"Storage      : {laptop['Memory']}")
        print(f"GPU          : {laptop['Gpu']}")
        print(f"Layar        : {laptop['Inches']} inch")
        print(f"Resolusi     : {laptop['ScreenResolution']}")
        print(f"OS           : {laptop['OpSys']}")
        print(f"Berat        : {laptop['Weight']}")

        print("-"*70)