"""
============================================================
  main.py — ties everything together

  Run:
      python main.py

  Reads:
      data/invoices.json

  Outputs:
      frontend/events_data.js
============================================================
"""

import json
import os

from tanisha.normalizer import normalize_invoice

from tanisha.invoice_pipeline import (
    run_invoice,
    export_history_as_json
)

# ============================================================
# Locate project folders safely
# ============================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

INVOICE_FILE = os.path.join(
    BASE_DIR,
    "data",
    "invoices.json"
)

FRONTEND_DIR = os.path.join(
    BASE_DIR,
    "frontend"
)

EVENTS_FILE = os.path.join(
    FRONTEND_DIR,
    "events_data.js"
)

# ============================================================
# Load invoices from JSON
# ============================================================

print("\nLoading invoices from:")
print(INVOICE_FILE)

with open(INVOICE_FILE, "r", encoding="utf-8") as f:
    INVOICES = json.load(f)

print(f"\nLoaded {len(INVOICES)} invoices.")

# ============================================================
# Run Pipeline
# ============================================================

print("\n══════════════════════════════════════════════════")
print("  Running Invoice Validation Pipeline")
print("══════════════════════════════════════════════════\n")

for raw_invoice in INVOICES:
    invoice = normalize_invoice(raw_invoice)
    result = run_invoice(invoice)

    if result["passed"]:
        status = "PASSED"

    elif result["aborted_at"]:
        status = f"ABORTED at {result['aborted_at']}"

    else:
        status = (
            f"REVIEW "
            f"({len(result['soft_failures'])} soft failures)"
        )

    print(
        f"  {invoice['invoice_number']} → {status}"
    )

# ============================================================
# Export Events for Frontend Dashboard
# ============================================================

events = export_history_as_json()

os.makedirs(FRONTEND_DIR, exist_ok=True)

js_content = (
    f"window.EVENTS_DATA = "
    f"{json.dumps(events, indent=2)};\n"
)

with open(EVENTS_FILE, "w", encoding="utf-8") as f:
    f.write(js_content)

print(
    f"\n  {len(events)} events exported → "
    f"{EVENTS_FILE}"
)

print(
    "\n  Open frontend/index.html in your browser."
)