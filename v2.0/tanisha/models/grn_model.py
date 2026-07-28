import json
import os


class GRNModel:

    def __init__(self):

        base_dir = os.path.dirname(
            os.path.dirname(os.path.dirname(__file__))
        )

        file_path = os.path.join(
            base_dir,
            "data",
            "grn_data.json"
        )

        with open(file_path, "r", encoding="utf-8") as f:
            self.grn_data = json.load(f)

    def get_grn(self, grn_number):

        return self.grn_data.get(grn_number)