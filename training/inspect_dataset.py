import pandas as pd

pd.set_option('display.max_columns', None)
pd.set_option('display.width', None)
pd.set_option('display.max_colwidth', None)

# Membaca dataset
df = pd.read_csv("../dataset/laptop.csv")

print("=" * 50)
print("DATASET BERHASIL DIBACA")
print("=" * 50)

# Jumlah data
print(f"\nJumlah baris dan kolom: {df.shape}")

# Nama kolom
print("\nNama Kolom:")
print(df.columns.tolist())

# Informasi dataset
print("\nInformasi Dataset:")
print(df.info())

# Missing Value
print("\nMissing Value:")
print(df.isnull().sum())

# Menampilkan 5 data pertama
print("\n5 Data Pertama:")
print(df.head())

print("\n===== DAFTAR BRAND =====")
print(sorted(df["Company"].unique()))