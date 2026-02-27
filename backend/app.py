from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Crop Prediction API
from random import choice

from random import choice
import time

@app.route('/predict', methods=['POST'])
def predict():
    time.sleep(2) 

    diseases = [
        ("Tomato Leaf Blight", "Apply fungicide and remove infected leaves."),
        ("Powdery Mildew", "Spray sulfur-based fungicide."),
        ("Bacterial Spot", "Use copper-based spray."),
        ("Healthy Plant", "No treatment needed.")
    ]

    disease, treatment = choice(diseases)

    return jsonify({
        "disease": disease,
        "treatment": treatment
    })

# Scheme Finder API
@app.route('/schemes', methods=['POST'])
def schemes():
    data = request.json
    user_type = data.get("type")

    if user_type == "small farmer":
        schemes = ["PM-KISAN", "Crop Insurance Scheme"]
    elif user_type == "woman entrepreneur":
        schemes = ["Mudra Loan", "Stand-Up India"]
    else:
        schemes = ["General Agriculture Subsidy"]

    return jsonify({"recommended_schemes": schemes})

# AI Assistant API
@app.route('/chat', methods=['POST'])
def chat():
    data = request.json
    message = data.get("message")

    return jsonify({
        "reply": f"Based on your query '{message}', please consult your nearest agriculture officer."
    })

if __name__ == '__main__':
    app.run(debug=True)