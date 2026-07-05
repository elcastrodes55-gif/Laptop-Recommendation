from flask import Flask, render_template, request
import joblib
import os

from recomendation.recommend import recommend

app = Flask(__name__)

# ==========================
# Load Dataset
# ==========================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "model")

df = joblib.load(os.path.join(MODEL_DIR, "full_data.pkl"))

# Ambil daftar Brand & OS dari dataset

brands = sorted(df["Company"].unique().tolist())
brands.insert(0, "Bebas")

operating_systems = sorted(df["OpSys"].unique().tolist())
operating_systems.insert(0, "Bebas")


# ==========================
# HOME
# ==========================

@app.route("/")
def home():

    return render_template(
        "index.html",
        brands=brands,
        operating_systems=operating_systems
    )


# ==========================
# RECOMMENDATION
# ==========================

@app.route("/recommend", methods=["POST"])
def get_recommendation():

    usage = request.form.get("usage")
    brand = request.form.get("brand")
    ram = request.form.get("ram")
    storage = request.form.get("storage")
    os_name = request.form.get("os")

    ram = int(ram) if ram else None
    storage = int(storage) if storage else None

    laptops = recommend(
        usage=usage,
        brand=brand,
        ram=ram,
        storage=storage,
        os=os_name,
        top_n=5
    )

    return render_template(
        "index.html",
        recommendations=laptops,
        brands=brands,
        operating_systems=operating_systems
    )


# ==========================
# RUN
# ==========================

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)