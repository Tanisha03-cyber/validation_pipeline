from core.base_stage import BaseStage
from tanisha.invoice_events import InvoiceEvents
from tanisha.models.po_model import PurchaseOrderModel
from tanisha.models.grn_model import GRNModel
from models.duplicate_model import DuplicateModel
# ============================================================
# 1. COMPLETENESS CHECK
# ============================================================

class InvoiceCompletenessCheck(BaseStage):

    def __init__(self):
        super().__init__(
            name="Invoice Completeness",
            critical=True
        )

    def execute(self, ctx: dict) -> bool:

        invoice = ctx["invoice"]
        #Configuration should be here, custom (it should not be fixed)
        self.stage_started(invoice)
        required = [
            "invoice_number",
            "vendor_id",
            "line_items",
            "total_amount",
            "tax_amount",
            "due_date"
        ]

        missing = []

        for field in required:

            if field not in invoice:
                missing.append(field)
                continue

            value = invoice[field]

            if value is None:
                missing.append(field)
                continue

            if field == "line_items" and len(value) == 0:
                missing.append(field)

        if missing:

            self.stage_failed(invoice,"Reason of failure")
            self._publish( 
                InvoiceEvents.COMPLETENESS_FAILED,
                {
                    "invoice_id": invoice.get("invoice_number"),
                    "missing_fields": missing
                },
                severity="ERROR"
            )

            return False

        self.stage_completed(invoice,"Invoice Completeness Stage passed successfully.")
        self._publish(
            InvoiceEvents.COMPLETENESS_PASSED,
            {
                "invoice_id": invoice["invoice_number"]
            }
        )

        return True


# ============================================================
# 2. OCR VALIDATION
# ============================================================

class OcrConfidenceValidation(BaseStage):

    THRESHOLD = 0.85 #it should be coming from configuration

    def __init__(self):
        super().__init__(
            name="OCR Confidence",
            critical=False
        )

    def execute(self, ctx: dict) -> bool:
        
        invoice = ctx["invoice"]
        self.stage_started(invoice)
        low_confidence = []

        for field, score in invoice.get(
                "ocr_scores",
                {}
        ).items():

            if score < self.THRESHOLD:

                low_confidence.append(
                    {
                        "field": field,
                        "score": score
                    }
                )

        if low_confidence:
            # Stage Failed
            self.stage_failed(invoice,f"OCR confidence below {self.THRESHOLD} for {len(low_confidence)} field(s).")

            self._publish(
                InvoiceEvents.OCR_LOW_CONFIDENCE,
                {
                    "invoice_id":
                        invoice["invoice_number"],

                    "low_confidence_fields":
                        low_confidence,

                    "threshold":
                        self.THRESHOLD
                },
                severity="WARNING"
            )

            return False
        
        # Stage Completed
        self.stage_completed(invoice,"OCR confidence validation passed.")

        self._publish(
            InvoiceEvents.OCR_HIGH_CONFIDENCE,
            {
                "invoice_id":
                    invoice["invoice_number"]
            }
        )

        return True


# ============================================================
# 3. VENDOR VALIDATION
# ============================================================
class VendorValidation(BaseStage):

    BLACKLISTED_VENDORS = {
        "Fake Vendor",
        "Blacklisted Telecom"
    }

    def __init__(self):
        super().__init__(
            name="Vendor Validation",
            critical=True
        )

    def execute(self, ctx: dict) -> bool:

        invoice = ctx["invoice"]
        self.stage_started(invoice)
        vendor = invoice.get("vendor_name")

        # 1. Missing vendor → fail
        if not vendor:
            self._publish(
                InvoiceEvents.VENDOR_NOT_FOUND,
                {
                    "invoice_id": invoice["invoice_number"],
                    "vendor_name": None
                },
                severity="ERROR"
            )
            self.stage_failed(invoice,"Vendor name missing from invoice.")
            return False

        # 2. Blacklist check → hard stop
        if vendor in self.BLACKLISTED_VENDORS:
            self._publish(
                InvoiceEvents.VENDOR_BLACKLISTED,
                {
                    "invoice_id": invoice["invoice_number"],
                    "vendor_name": vendor
                },
                severity="CRITICAL"
            )
            self.stage_failed(invoice,f"Vendor '{vendor}' is blacklisted.")
            return False

        # 3. Otherwise always pass (no DB validation)
        self._publish(
            InvoiceEvents.VENDOR_VALIDATED,
            {
                "invoice_id": invoice["invoice_number"],
                "vendor_name": vendor
            }
        )
        self.stage_completed(invoice,"Vendor validation passed.")

        return True

# ============================================================
# 4. PO MATCHING
# ============================================================
class PoMatching(BaseStage):

    def __init__(self):
        super().__init__(
            name="PO Matching",
            critical=False
        )
        self.po_model = PurchaseOrderModel()

    def execute(self, ctx: dict) -> bool:
        invoice = ctx["invoice"]
        self.stage_started(invoice)
        po_number = invoice.get("po_number")

        # --------------------------------------------------
        # Invoice has NO PO → Skip stage
        # --------------------------------------------------
        if not po_number:

            self._publish(
                InvoiceEvents.PO_SKIPPED,
                {
                    "invoice_id": invoice["invoice_number"],
                    "reason": "No Purchase Order found on invoice."
                }
            )
            self.stage_completed(invoice,"PO Matching skipped. No PO available.")
            return True

        # --------------------------------------------------

        po = self.po_model.get_purchase_order(po_number)

        if not po:

            self._publish(
                InvoiceEvents.PO_NOT_FOUND,
                {
                    "invoice_id": invoice["invoice_number"],
                    "po_number": po_number
                },
                severity="WARNING"
            )
            self.stage_failed(invoice,f"Purchase Order '{po_number}' not found.")
            return False

        po_amount = po["amount"]

        invoice_amount = invoice["total_amount"]

        variance = abs(
            po_amount - invoice_amount
        )

        if variance > 0:

            self._publish(
                InvoiceEvents.PO_MISMATCH,
                {
                    "invoice_id": invoice["invoice_number"],
                    "po_number": po_number,
                    "po_amount": po_amount,
                    "invoice_amount": invoice_amount,
                    "difference": variance
                },
                severity="WARNING"
            )
            self.stage_failed(invoice,f"PO amount mismatch. Difference = {variance}")
            return False

        self._publish(
            InvoiceEvents.PO_MATCHED,
            {
                "invoice_id": invoice["invoice_number"],
                "po_number": po_number
            }
        )
        self.stage_completed(invoice,"Purchase Order matched successfully.")
        return True


# ============================================================
# 5. GRN MATCHING
# ============================================================
class GrnMatching(BaseStage):

    def __init__(self):
        super().__init__(
            name="GRN Matching",
            critical=False
        )
        self.grn_model = GRNModel()

    def execute(self, ctx: dict) -> bool:
        invoice = ctx["invoice"]
        self.stage_started(invoice)
        grn_number = invoice.get("grn_number")

        # --------------------------------------------------
        # No GRN → Skip
        # --------------------------------------------------

        if not grn_number:

            self._publish(
                InvoiceEvents.GRN_SKIPPED,
                {
                    "invoice_id": invoice["invoice_number"],
                    "reason": "No GRN applicable."
                }
            )
            self.stage_completed(invoice,"GRN Matching skipped. No GRN available.")
            return True

        # --------------------------------------------------
        grn = self.grn_model.get_grn(grn_number)

        if not grn:
            self._publish(
                InvoiceEvents.GRN_NOT_FOUND,
                {
                    "invoice_id": invoice["invoice_number"],
                    "grn_number": grn_number
                },
                severity="WARNING"
            )
            self.stage_failed(invoice,f"GRN '{grn_number}' not found.")
            return False

        invoice_qty = len(invoice["line_items"])
        received_qty = grn["received"]

        if invoice_qty > received_qty:

            self._publish(
                InvoiceEvents.GRN_PARTIAL_MATCH,
                {
                    "invoice_id": invoice["invoice_number"],
                    "invoice_qty": invoice_qty,
                    "received_qty": received_qty
                },
                severity="WARNING"
            )
            self.stage_failed(invoice,f"Invoice quantity ({invoice_qty}) exceeds received quantity ({received_qty}).")
            return False

        self._publish(
            InvoiceEvents.GRN_MATCHED,
            {
                "invoice_id": invoice["invoice_number"],
                "items_received": received_qty
            }
        )
        self.stage_completed(invoice,"GRN matched successfully.")
        return True

# ============================================================
# 6. TAX VALIDATION
# ============================================================
class TaxValidation(BaseStage):

    def __init__(self):
        super().__init__(
            name="Tax Validation",
            critical=False
        )

    def execute(self, ctx: dict) -> bool:

        invoice = ctx["invoice"]
        self.stage_started(invoice)
        invoice_id = invoice["invoice_number"]
        total = invoice.get("total_amount", 0)
        tax = invoice.get("tax_amount", 0)
        raw = invoice.get("raw_invoice", {})

        subtotal = (
            raw.get("subtotal")
            or raw.get("cloud_subtotal")
            or raw.get("total_current_period_charges")
        )

        # -------------------------------
        # Tax cannot be negative
        # -------------------------------

        if tax < 0:

            self._publish(
                InvoiceEvents.TAX_MISMATCH,
                {
                    "invoice_id": invoice_id,
                    "reason": "Negative tax amount."
                },
                severity="WARNING"
            )
            self.stage_failed(invoice,"Negative tax amount.")
            return False

        # -------------------------------
        # Tax greater than invoice amount
        # -------------------------------

        if tax > total:

            self._publish(
                InvoiceEvents.TAX_MISMATCH,
                {
                    "invoice_id": invoice_id,
                    "reason": "Tax exceeds invoice total."
                },
                severity="WARNING"
            )
            self.stage_failed(invoice,"Tax exceeds invoice total.")
            return False

        # -------------------------------
        # Validate subtotal + tax = total
        # -------------------------------

        if subtotal is not None:

            expected_total = round(subtotal + tax, 2)

            if abs(expected_total - total) > 1:

                self._publish(
                    InvoiceEvents.TAX_MISMATCH,
                    {
                        "invoice_id": invoice_id,
                        "subtotal": subtotal,
                        "tax": tax,
                        "expected_total": expected_total,
                        "invoice_total": total
                    },
                    severity="WARNING"
                )
                self.stage_failed(invoice,f"Subtotal ({subtotal}) + Tax ({tax}) does not equal Total ({total}).")
                return False

        # -------------------------------
        # Passed
        # -------------------------------

        self._publish(
            InvoiceEvents.TAX_VALID,
            {
                "invoice_id": invoice_id,
                "tax_amount": tax
            }
        )
        self.stage_completed(invoice,"Tax validation passed.")
        return True

# ============================================================
# 7. DUPLICATE DETECTION
# ============================================================

class DuplicateDetection(BaseStage):
    def __init__(self):
        super().__init__(
            name="Duplicate Detection",
            critical=True
        )
        self.model = DuplicateModel()

    def execute(self, ctx: dict) -> bool:

        invoice = ctx["invoice"]
        self.stage_started(invoice)
        duplicate = self.model.is_duplicate(
            invoice
        )

        if duplicate:
            self._publish(
                InvoiceEvents.DUPLICATE_DETECTED,
                {
                    "invoice_id":
                        invoice["invoice_number"],
                    "matched_invoice":
                        duplicate["invoice_number"],
                    "matched_vendor":
                        duplicate["vendor_name"],
                    "matched_date":
                        duplicate["invoice_date"]
                },
                severity="CRITICAL"
            )
            self.stage_failed(invoice,(f"Duplicate invoice detected. "f"Matches invoice "f"{duplicate['invoice_number']} "f"from vendor "f"{duplicate['vendor_name']}."))
            return False
        
        self.model.add_invoice(invoice)

        self._publish(
            InvoiceEvents.DUPLICATE_NOT_FOUND,
            {
                "invoice_id":
                    invoice["invoice_number"]
            }
        )
        self.stage_completed(invoice,"No duplicate invoice found.")
        return True

# ============================================================
# 8. AI CLARIFICATION
# ============================================================

class AIClarificationRecommendation(BaseStage):

    def __init__(self):
        super().__init__(
            name="AI Clarification",
            critical=False
        )

    def execute(self, ctx: dict) -> bool:

        invoice = ctx["invoice"]
        self.stage_started(invoice)

        failures = ctx.get(
            "soft_failures",
            []
        )

        if not failures:

            self._publish(
                InvoiceEvents.AI_AUTO_APPROVED,
                {
                    "stage":
                        "AI Clarification",

                    "invoice_id":
                        invoice["invoice_number"],

                    "message":
                        "All checks passed. Auto-approved."
                }
            )
            self.stage_completed(invoice,"Invoice auto-approved by AI recommendation.")
            return True

        self._publish(
            InvoiceEvents.AI_CLARIFICATION_NEEDED,
            {
                "stage":
                    "AI Clarification",

                "invoice_id":
                    invoice["invoice_number"],

                "failed_stages":
                    failures,

                "recommendation":
                    f"Review needed for: {', '.join(failures)}"
            },
            severity="WARNING"
        )
        self.stage_completed(invoice,f"Manual review recommended for {len(failures)} validation stage(s).")
        return True