window.EVENTS_DATA = [
  {
    "id": "evt_ef2beb41",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532047+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "PS-INV106056",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_6c20278f",
    "type": "COMPLETENESS_PASSED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532186+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "PS-INV106056"
    }
  },
  {
    "id": "evt_712fd19d",
    "type": "OCR_HIGH_CONFIDENCE",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532227+00:00",
    "payload": {
      "stage": "OCR Confidence",
      "invoice_id": "PS-INV106056"
    }
  },
  {
    "id": "evt_738d07c2",
    "type": "VENDOR_VALIDATED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532253+00:00",
    "payload": {
      "stage": "Vendor Validation",
      "invoice_id": "PS-INV106056",
      "vendor_name": "K-PowerNet LLC"
    }
  },
  {
    "id": "evt_268308fb",
    "type": "PO_SKIPPED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532274+00:00",
    "payload": {
      "stage": "PO Matching",
      "invoice_id": "PS-INV106056",
      "reason": "No Purchase Order found on invoice."
    }
  },
  {
    "id": "evt_eb467f37",
    "type": "GRN_SKIPPED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532294+00:00",
    "payload": {
      "stage": "GRN Matching",
      "invoice_id": "PS-INV106056",
      "reason": "No GRN applicable."
    }
  },
  {
    "id": "evt_37218d60",
    "type": "TAX_VALID",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532772+00:00",
    "payload": {
      "stage": "Tax Validation",
      "invoice_id": "PS-INV106056",
      "tax_amount": 0
    }
  },
  {
    "id": "evt_b8a72dba",
    "type": "DUPLICATE_NOT_FOUND",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532815+00:00",
    "payload": {
      "stage": "Duplicate Detection",
      "invoice_id": "PS-INV106056"
    }
  },
  {
    "id": "evt_510bd6d2",
    "type": "PIPELINE_COMPLETED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532842+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "PS-INV106056",
      "stages_passed": 7,
      "soft_failures": []
    }
  },
  {
    "id": "evt_f698b3c5",
    "type": "AI_AUTO_APPROVED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.532884+00:00",
    "payload": {
      "stage": "AI Clarification",
      "invoice_id": "PS-INV106056",
      "message": "All checks passed. Auto-approved."
    }
  },
  {
    "id": "evt_20cc7b6d",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.533695+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "00937032-1",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_6d8c829b",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-29T09:53:53.533813+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "00937032-1",
      "missing_fields": [
        "line_items"
      ]
    }
  },
  {
    "id": "evt_5339d3b7",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-29T09:53:53.533951+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "00937032-1",
      "aborted_at": "Invoice Completeness"
    }
  },
  {
    "id": "evt_8967e8a9",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.534225+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": null,
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_36e659c4",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-29T09:53:53.534281+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": null,
      "missing_fields": [
        "invoice_number",
        "line_items",
        "due_date"
      ]
    }
  },
  {
    "id": "evt_2415d6a1",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-29T09:53:53.534329+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": null,
      "aborted_at": "Invoice Completeness"
    }
  },
  {
    "id": "evt_b8c4fd7b",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.534780+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV00536839",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_30746b77",
    "type": "COMPLETENESS_PASSED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.534856+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "INV00536839"
    }
  },
  {
    "id": "evt_eef6f2aa",
    "type": "OCR_HIGH_CONFIDENCE",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.534931+00:00",
    "payload": {
      "stage": "OCR Confidence",
      "invoice_id": "INV00536839"
    }
  },
  {
    "id": "evt_abe353b0",
    "type": "VENDOR_VALIDATED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.534981+00:00",
    "payload": {
      "stage": "Vendor Validation",
      "invoice_id": "INV00536839",
      "vendor_name": "IntelePeer"
    }
  },
  {
    "id": "evt_844fdd02",
    "type": "PO_SKIPPED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.535020+00:00",
    "payload": {
      "stage": "PO Matching",
      "invoice_id": "INV00536839",
      "reason": "No Purchase Order found on invoice."
    }
  },
  {
    "id": "evt_16e4f94f",
    "type": "GRN_SKIPPED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.535057+00:00",
    "payload": {
      "stage": "GRN Matching",
      "invoice_id": "INV00536839",
      "reason": "No GRN applicable."
    }
  },
  {
    "id": "evt_472169a4",
    "type": "TAX_MISMATCH",
    "severity": "WARNING",
    "timestamp": "2026-06-29T09:53:53.535123+00:00",
    "payload": {
      "stage": "Tax Validation",
      "invoice_id": "INV00536839",
      "subtotal": 4374.61,
      "tax": 0,
      "expected_total": 4374.61,
      "invoice_total": 5107.3
    }
  },
  {
    "id": "evt_b3335d49",
    "type": "DUPLICATE_NOT_FOUND",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.535171+00:00",
    "payload": {
      "stage": "Duplicate Detection",
      "invoice_id": "INV00536839"
    }
  },
  {
    "id": "evt_baefe7b8",
    "type": "PIPELINE_COMPLETED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.535228+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "INV00536839",
      "stages_passed": 6,
      "soft_failures": [
        "Tax Validation"
      ]
    }
  },
  {
    "id": "evt_d180dfa1",
    "type": "AI_CLARIFICATION_NEEDED",
    "severity": "WARNING",
    "timestamp": "2026-06-29T09:53:53.535287+00:00",
    "payload": {
      "stage": "AI Clarification",
      "invoice_id": "INV00536839",
      "failed_stages": [
        "Tax Validation"
      ],
      "recommendation": "Review needed for: Tax Validation"
    }
  },
  {
    "id": "evt_293100af",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.535614+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "430000831799",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_88d49879",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-29T09:53:53.535687+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "430000831799",
      "missing_fields": [
        "line_items"
      ]
    }
  },
  {
    "id": "evt_53b4d604",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-29T09:53:53.535728+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "430000831799",
      "aborted_at": "Invoice Completeness"
    }
  },
  {
    "id": "evt_a48e2b07",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.535958+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "001003690153",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_cc8cd53d",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-29T09:53:53.535994+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "001003690153",
      "missing_fields": [
        "line_items",
        "due_date"
      ]
    }
  },
  {
    "id": "evt_2bc5323f",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-29T09:53:53.536013+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "001003690153",
      "aborted_at": "Invoice Completeness"
    }
  },
  {
    "id": "evt_91c03676",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.536222+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "152914901031426",
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_eea6ade8",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-29T09:53:53.536268+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": "152914901031426",
      "missing_fields": [
        "line_items"
      ]
    }
  },
  {
    "id": "evt_d48f304a",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-29T09:53:53.536290+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": "152914901031426",
      "aborted_at": "Invoice Completeness"
    }
  },
  {
    "id": "evt_33134b27",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.536502+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": null,
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_88a8a169",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-29T09:53:53.536537+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": null,
      "missing_fields": [
        "invoice_number",
        "line_items"
      ]
    }
  },
  {
    "id": "evt_9eb33b6c",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-29T09:53:53.536552+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": null,
      "aborted_at": "Invoice Completeness"
    }
  },
  {
    "id": "evt_82d3a1f2",
    "type": "PIPELINE_STARTED",
    "severity": "INFO",
    "timestamp": "2026-06-29T09:53:53.536757+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": null,
      "context_keys": [
        "invoice"
      ]
    }
  },
  {
    "id": "evt_30bcd658",
    "type": "COMPLETENESS_FAILED",
    "severity": "ERROR",
    "timestamp": "2026-06-29T09:53:53.536793+00:00",
    "payload": {
      "stage": "Invoice Completeness",
      "invoice_id": null,
      "missing_fields": [
        "invoice_number",
        "line_items",
        "due_date"
      ]
    }
  },
  {
    "id": "evt_7ba0b23b",
    "type": "PIPELINE_ABORTED",
    "severity": "CRITICAL",
    "timestamp": "2026-06-29T09:53:53.536888+00:00",
    "payload": {
      "pipeline": "Invoice Validation",
      "invoice_id": null,
      "aborted_at": "Invoice Completeness"
    }
  }
];
