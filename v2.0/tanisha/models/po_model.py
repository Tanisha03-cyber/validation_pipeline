import json
import os


class PurchaseOrderModel:

    def __init__(self):

        base_dir = os.path.dirname(
            os.path.dirname(os.path.dirname(__file__))
        )

        file_path = os.path.join(
            base_dir,
            "data",
            "purchase_orders.json"
        )

        with open(file_path, "r", encoding="utf-8") as f:
            self.purchase_orders = json.load(f)

    def get_purchase_order(self, po_number):

        return self.purchase_orders.get(po_number)