import pandas as pd
import re

# Membaca dataset
df = pd.read_csv("../dataset/laptop.csv")

# 1. Hapus kolom yang tidak diperlukan
df = df.drop(columns=["laptop_ID"])


# 2. Bersihkan RAM (contoh: 8GB -> 8)
df["Ram"] = df["Ram"].str.replace("GB", "", regex=False).astype(int)


# 3. Bersihkan Weight (contoh: 1.37kg -> 1.37)
df["Weight"] = df["Weight"].str.replace("kg", "", regex=False).astype(float)


# 4. Ubah Memory menjadi total kapasitas (GB)
def convert_memory(memory):
    total = 0

    parts = memory.split("+")

    for part in parts:
        part = part.strip()

        if "TB" in part:
            number = re.findall(r"\d+", part)[0]
            total += int(number) * 1024

        elif "GB" in part:
            number = re.findall(r"\d+", part)[0]
            total += int(number)

    return total


df["Memory"] = df["Memory"].apply(convert_memory)


# Simpan dataset baru
df.to_csv("../dataset/cleaned_laptop.csv", index=False)

print("✅ Preprocessing selesai!")
print(df.head())