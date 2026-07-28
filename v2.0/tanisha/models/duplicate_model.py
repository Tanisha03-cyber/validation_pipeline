import json
import os
from datetime import datetime, timedelta


BASE_DIR = os.path.dirname(os.path.dirname(__file__))

DB_FILE = os.path.join(
    BASE_DIR,
    "data",
    "processed_invoices.json"
)


class DuplicateModel:

    def __init__(self):

        with open(DB_FILE, "r", encoding="utf-8") as f:
            self.processed = json.load(f)

    def is_duplicate(self, invoice):

        invoice_date = datetime.strptime(
            invoice["invoice_date"],
            "%Y-%m-%d"
        )

        cutoff = invoice_date - timedelta(days=60)

        for existing in self.processed:

            existing_date = datetime.strptime(
                existing["invoice_date"],
                "%Y-%m-%d"
            )

            # Ignore invoices older than 60 days
            if existing_date < cutoff:
                continue

            if (
                existing["invoice_number"] == invoice["invoice_number"]
                and existing["vendor_name"] == invoice["vendor_name"]
                and abs(
                    existing["total_amount"] -
                    invoice["total_amount"]
                ) < 0.01
            ):
                return existing

        return None

    def add_invoice(self, invoice):

        self.processed.append({

            "invoice_number":
                invoice["invoice_number"],

            "vendor_name":
                invoice["vendor_name"],

            "invoice_date":
                invoice["invoice_date"],

            "total_amount":
                invoice["total_amount"]
        })

        with open(DB_FILE, "w", encoding="utf-8") as f:
            json.dump(
                self.processed,
                f,
                indent=4
            )