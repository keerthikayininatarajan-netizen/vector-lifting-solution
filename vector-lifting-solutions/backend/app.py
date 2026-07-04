from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Vector Lifting Solutions Backend Running"

@app.route("/quote", methods=["POST"])
def quote():
    data = request.json

    print("Received Data:", data)

    return jsonify({
        "status": "success",
        "message": "Quote Submitted Successfully"
    })

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)