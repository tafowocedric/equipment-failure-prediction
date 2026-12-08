"""Download the AI4I 2020 Predictive Maintenance dataset (UCI id 601).

Usage (from the research/ folder):
    python scripts/download_data.py

The file is saved to data/raw/ai4i2020.csv. If the download fails
(network blocked, UCI down), download it by hand from
https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset
and put ai4i2020.csv in data/raw/.
"""

import io
import sys
import zipfile
from pathlib import Path

import requests

RESEARCH_DIR = Path(__file__).resolve().parents[1]
RAW_DIR = RESEARCH_DIR / "data" / "raw"
TARGET = RAW_DIR / "ai4i2020.csv"

# Direct CSV first, then the zip that the UCI page serves.
URLS = [
    "https://archive.ics.uci.edu/ml/machine-learning-databases/00601/ai4i2020.csv",
    "https://archive.ics.uci.edu/static/public/601/ai4i+2020+predictive+maintenance+dataset.zip",
]

EXPECTED_HEADER = "UDI,Product ID,Type,Air temperature [K]"


def save_csv_bytes(content: bytes) -> bool:
    text_start = content[:200].decode("utf-8-sig", errors="ignore")
    if not text_start.startswith(EXPECTED_HEADER):
        return False
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    TARGET.write_bytes(content)
    return True


def try_url(url: str) -> bool:
    print(f"Trying {url} ...")
    try:
        resp = requests.get(url, timeout=60)
        resp.raise_for_status()
    except requests.RequestException as exc:
        print(f"  failed: {exc}")
        return False

    if url.endswith(".zip"):
        with zipfile.ZipFile(io.BytesIO(resp.content)) as zf:
            names = [n for n in zf.namelist() if n.endswith(".csv")]
            if not names:
                print("  failed: no CSV inside the zip")
                return False
            return save_csv_bytes(zf.read(names[0]))
    return save_csv_bytes(resp.content)


def main() -> int:
    if TARGET.exists():
        print(f"Already present: {TARGET}")
        return 0
    for url in URLS:
        if try_url(url):
            print(f"Saved: {TARGET} ({TARGET.stat().st_size:,} bytes)")
            return 0
    print(
        "\nCould not download the dataset automatically.\n"
        "Download ai4i2020.csv by hand from\n"
        "https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset\n"
        f"and put it here: {TARGET}"
    )
    return 1


if __name__ == "__main__":
    sys.exit(main())
