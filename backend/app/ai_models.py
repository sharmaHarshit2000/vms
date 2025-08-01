import random

def run_models(stream_id):
    return {
        "Asset Detection": random.choice(["OK", "Missing", "Partial"]),
        "Defect Check": random.choice(["No Defect", "Crack", "Dust"]),
    }