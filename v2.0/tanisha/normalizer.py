from datetime import datetime


def normalize_invoice(raw_invoice: dict) -> dict:
    """
    Converts any OCR/LlamaParse invoice format
    into a standard invoice format used by the pipeline.
    """

    total_amount = (
        raw_invoice.get("total_amount")
        or raw_invoice.get("total_amount_including_tax")
        or raw_invoice.get("amount_due")
        or raw_invoice.get("balance_due")
        or raw_invoice.get("total_due_amount")
        or raw_invoice.get("total_charges_due")
        or raw_invoice.get("invoice_balance")
        or 0
    )

    tax_amount = (
        raw_invoice.get("tax_amount")
        or raw_invoice.get("total_tax")
        or raw_invoice.get("taxes")
        or 0
    )

    subtotal = (
        raw_invoice.get("subtotal")
        or raw_invoice.get("cloud_subtotal")
        or raw_invoice.get("total_current_period_charges")
        or raw_invoice.get("monthly_charges")
        or raw_invoice.get("regular_monthly_charges")
        or raw_invoice.get("new_charges")
        or total_amount
    )

    invoice = {
        "invoice_number":
            raw_invoice.get("invoice_number"),

        "vendor_id":
            raw_invoice.get("vendor_id", "UNKNOWN"),

        "vendor_name":
            raw_invoice.get("vendor"),

        "invoice_date":
            raw_invoice.get("invoice_date")
            or raw_invoice.get("bill_date")
            or raw_invoice.get("billing_date"),

        "due_date":
            raw_invoice.get("due_date")
            or raw_invoice.get("invoice_due_date"),

        "line_items":
            raw_invoice.get("line_items")
            or raw_invoice.get("line_items_cloud")
            or [],
        
        "subtotal":
            subtotal,

        "total_amount":
            total_amount,

        "tax_amount":
            tax_amount,
        
        "po_number":
            raw_invoice.get("po_number"),

        "grn_number":
            raw_invoice.get("grn_number"),

        "ocr_scores":
            raw_invoice.get("ocr_scores", {}),

        "raw_invoice":
            raw_invoice
    }

    return invoice