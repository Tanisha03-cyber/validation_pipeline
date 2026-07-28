from enum import StrEnum

class InvoiceEvents(StrEnum):

    # ==========================================================
    # COMPLETENESS
    # ==========================================================
    COMPLETENESS_PASSED = "COMPLETENESS_PASSED"
    COMPLETENESS_FAILED = "COMPLETENESS_FAILED"

    # ==========================================================
    # OCR
    # ==========================================================
    OCR_HIGH_CONFIDENCE = "OCR_HIGH_CONFIDENCE"
    OCR_LOW_CONFIDENCE = "OCR_LOW_CONFIDENCE"

    # ==========================================================
    # DATE VALIDATION
    # ==========================================================
    INVOICE_DATE_VALID = "INVOICE_DATE_VALID"
    INVOICE_DATE_INVALID = "INVOICE_DATE_INVALID"

    DUE_DATE_VALID = "DUE_DATE_VALID"
    DUE_DATE_INVALID = "DUE_DATE_INVALID"

    # ==========================================================
    # AMOUNT VALIDATION
    # ==========================================================
    AMOUNT_VALID = "AMOUNT_VALID"
    AMOUNT_INVALID = "AMOUNT_INVALID"

    # ==========================================================
    # VENDOR
    # ==========================================================
    VENDOR_VALIDATED = "VENDOR_VALIDATED"
    VENDOR_NOT_FOUND = "VENDOR_NOT_FOUND"
    VENDOR_BLACKLISTED = "VENDOR_BLACKLISTED"

    # ==========================================================
    # PO
    # ==========================================================
    PO_MATCHED = "PO_MATCHED"
    PO_MISMATCH = "PO_MISMATCH"
    PO_NOT_FOUND = "PO_NOT_FOUND"
    PO_SKIPPED = "PO_SKIPPED"

    # ==========================================================
    # GRN
    # ==========================================================
    GRN_MATCHED = "GRN_MATCHED"
    GRN_PARTIAL_MATCH = "GRN_PARTIAL_MATCH"
    GRN_NOT_FOUND = "GRN_NOT_FOUND"
    GRN_SKIPPED = "GRN_SKIPPED"

    # ==========================================================
    # TAX
    # ==========================================================
    TAX_VALID = "TAX_VALID"
    TAX_MISMATCH = "TAX_MISMATCH"

    # ==========================================================
    # DUPLICATE
    # ==========================================================
    DUPLICATE_NOT_FOUND = "DUPLICATE_NOT_FOUND"
    DUPLICATE_DETECTED = "DUPLICATE_DETECTED"

    # ==========================================================
    # AI
    # ==========================================================
    AI_AUTO_APPROVED = "AI_AUTO_APPROVED"
    AI_CLARIFICATION_NEEDED = "AI_CLARIFICATION_NEEDED"