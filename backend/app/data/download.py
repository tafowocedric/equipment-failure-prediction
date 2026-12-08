"""Download the AI4I 2020 dataset into backend/data/. Run: python -m app.data.download"""
import sys
import urllib.request

from app import config

URL = "https://archive.ics.uci.edu/ml/machine-learning-databases/00601/ai4i2020.csv"
PAGE = "https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset"


def download() -> bool:
    if config.DATA_PATH.exists():
        print("Dataset already present:", config.DATA_PATH)
        return True
    try:
        content = urllib.request.urlopen(URL, timeout=60).read()
    except OSError as exc:
        print("Download failed:", exc)
        print(f"Download ai4i2020.csv by hand from {PAGE}\nand put it here: {config.DATA_PATH}")
        return False

    config.DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    config.DATA_PATH.write_bytes(content)
    print("Saved:", config.DATA_PATH)
    return True


if __name__ == "__main__":
    sys.exit(0 if download() else 1)
