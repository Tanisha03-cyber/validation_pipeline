window.EVENTS_DATA = [
  {
    "id": "evt_08844d39",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.518525+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-101",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_4156a66f",
    "type": "COMPLETENESS_PASSED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.518693+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "INV-2024-101"
    }
  },
  {
    "id": "evt_9c014432",
    "type": "OCR_HIGH_CONFIDENCE",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.518739+00:00",
    "payload": {
      "stage": "OCR Confidence",
      "invoice_id": "INV-2024-101"
    }
  },
  {
    "id": "evt_b21d141d",
    "type": "VENDOR_VALIDATED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.518765+00:00",
    "payload": {
      "stage": "Vendor Validation",
      "invoice_id": "INV-2024-101",
      "vendor_id": "V001"
    }
  },
  {
    "id": "evt_0534b6a9",
    "type": "PO_MATCHED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.518791+00:00",
    "payload": {
      "stage": "PO Matching",
      "invoice_id": "INV-2024-101",
      "po_number": "PO-2024-55"
    }
  },
  {
    "id": "evt_7f572e0b",
    "type": "GRN_MATCHED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.518811+00:00",
    "payload": {
      "stage": "GRN Matching",
      "invoice_id": "INV-2024-101",
      "items_received": 10
    }
  },
  {
    "id": "evt_63da04ae",
    "type": "TAX_VALID",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.520075+00:00",
    "payload": {
      "stage": "Tax Validation",
      "invoice_id": "INV-2024-101",
      "tax_amount": 2700.0
    }
  },
  {
    "id": "evt_d4b19aa5",
    "type": "DUPLICATE_NOT_FOUND",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.520114+00:00",
    "payload": {
      "stage": "Duplicate Detection",
      "invoice_id": "INV-2024-101"
    }
  },
  {
    "id": "evt_7c0f8d88",
    "type": "PIPELINE_COMPLETED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.520139+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-101",
      "stages_passed": 7,
      "soft_failures": []
    }
  },
  {
    "id": "evt_e5791f2a",
    "type": "AI_AUTO_APPROVED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.521171+00:00",
    "payload": {
      "stage": "AI Clarification",
      "invoice_id": "INV-2024-101",
      "message": "All checks passed. Auto-approved."
    }
  },
  {
    "id": "evt_039aa108",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.523209+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-202",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_f20c5f1e",
    "type": "COMPLETENESS_PASSED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.523512+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "INV-2024-202"
    }
  },
  {
    "id": "evt_f658cd6e",
    "type": "OCR_LOW_CONFIDENCE",
    "severity": "WARNING",
    "timestamp": "2026-06-17T12:38:27.523683+00:00",
    "payload": {
      "stage": "OCR Confidence",
      "invoice_id": "INV-2024-202",
      "low_confidence_fields": [
        {
          "field": "total_amount",
          "score": 0.61
        }
      ],
      "threshold": 0.85
    }
  },
  {
    "id": "evt_a4305e6b",
    "type": "VENDOR_VALIDATED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.524493+00:00",
    "payload": {
      "stage": "Vendor Validation",
      "invoice_id": "INV-2024-202",
      "vendor_id": "V002"
    }
  },
  {
    "id": "evt_fb27029a",
    "type": "PO_MATCHED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.525072+00:00",
    "payload": {
      "stage": "PO Matching",
      "invoice_id": "INV-2024-202",
      "po_number": "PO-2024-55"
    }
  },
  {
    "id": "evt_4c6a1f46",
    "type": "GRN_MATCHED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.525192+00:00",
    "payload": {
      "stage": "GRN Matching",
      "invoice_id": "INV-2024-202",
      "items_received": 10
    }
  },
  {
    "id": "evt_a95f3070",
    "type": "TAX_MISMATCH",
    "severity": "WARNING",
    "timestamp": "2026-06-17T12:38:27.525304+00:00",
    "payload": {
      "stage": "Tax Validation",
      "invoice_id": "INV-2024-202",
      "stated": 100.0,
      "calculated": 2700.0,
      "difference": 2600.0
    }
  },
  {
    "id": "evt_705823f7",
    "type": "DUPLICATE_NOT_FOUND",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.525366+00:00",
    "payload": {
      "stage": "Duplicate Detection",
      "invoice_id": "INV-2024-202"
    }
  },
  {
    "id": "evt_530e5589",
    "type": "PIPELINE_COMPLETED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.525424+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-202",
      "stages_passed": 5,
      "soft_failures": [
        "OCR Confidence",
        "Tax Validation"
      ]
    }
  },
  {
    "id": "evt_3b2eb6c4",
    "type": "AI_CLARIFICATION_NEEDED",
    "severity": "WARNING",
    "timestamp": "2026-06-17T12:38:27.525519+00:00",
    "payload": {
      "stage": "AI Clarification",
      "invoice_id": "INV-2024-202",
      "failed_stages": [
        "OCR Confidence",
        "Tax Validation"
      ],
      "recommendation": "Review needed for: OCR Confidence, Tax Validation"
    }
  },
  {
    "id": "evt_05f5776a",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.526584+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-303",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_0684f8a2",
    "type": "COMPLETENESS_PASSED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.526733+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "INV-2024-303"
    }
  },
  {
    "id": "evt_c36c5775",
    "type": "OCR_HIGH_CONFIDENCE",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.526788+00:00",
    "payload": {
      "stage": "OCR Confidence",
      "invoice_id": "INV-2024-303"
    }
  },
  {
    "id": "evt_b385a35a",
    "type": "VENDOR_BLACKLISTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-17T12:38:27.526834+00:00",
    "payload": {
      "stage": "Vendor Validation",
      "invoice_id": "INV-2024-303",
      "vendor_id": "V999"
    }
  },
  {
    "id": "evt_933efac9",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-17T12:38:27.526882+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-303",
      "aborted_at": "Vendor Validation"
    }
  },
  {
    "id": "evt_8025e97e",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.528013+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-404",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_0df43449",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-17T12:38:27.528106+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "INV-2024-404",
      "missing_fields": [
        "line_items",
        "total_amount",
        "due_date"
      ]
    }
  },
  {
    "id": "evt_97fb2432",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-17T12:38:27.528152+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-404",
      "aborted_at": "Invoice Completeness"
    }
  },
  {
    "id": "evt_5f8e7047",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.528707+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-999",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_6a3516f6",
    "type": "COMPLETENESS_PASSED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.528833+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "INV-2024-999"
    }
  },
  {
    "id": "evt_d3080ba4",
    "type": "OCR_HIGH_CONFIDENCE",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.528902+00:00",
    "payload": {
      "stage": "OCR Confidence",
      "invoice_id": "INV-2024-999"
    }
  },
  {
    "id": "evt_a451afed",
    "type": "VENDOR_VALIDATED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.528962+00:00",
    "payload": {
      "stage": "Vendor Validation",
      "invoice_id": "INV-2024-999",
      "vendor_id": "V001"
    }
  },
  {
    "id": "evt_c628adce",
    "type": "PO_MATCHED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.529003+00:00",
    "payload": {
      "stage": "PO Matching",
      "invoice_id": "INV-2024-999",
      "po_number": "PO-2024-55"
    }
  },
  {
    "id": "evt_7a1a1ca2",
    "type": "GRN_MATCHED",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.529050+00:00",
    "payload": {
      "stage": "GRN Matching",
      "invoice_id": "INV-2024-999",
      "items_received": 10
    }
  },
  {
    "id": "evt_747ba278",
    "type": "TAX_VALID",
    "severity": "INFO",
    "timestamp": "2026-06-17T12:38:27.529104+00:00",
    "payload": {
      "stage": "Tax Validation",
      "invoice_id": "INV-2024-999",
      "tax_amount": 2700.0
    }
  },
  {
    "id": "evt_9b165a22",
    "type": "DUPLICATE_DETECTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-17T12:38:27.529145+00:00",
    "payload": {
      "stage": "Duplicate Detection",
      "invoice_id": "INV-2024-999"
    }
  },
  {
    "id": "evt_3db86ce6",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-17T12:38:27.529194+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV-2024-999",
      "aborted_at": "Duplicate Detection"
    }
  }
];
