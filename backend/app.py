from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from transformers import pipeline

app = Flask(__name__)
CORS(app)

# MongoDB setup
client = MongoClient("mongodb://localhost:27017/")
db = client["memora_ai"]
collection = db["summaries"]

# Load summarizer model
summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")

# Route: Generate summary
@app.route("/summarize", methods=["POST"])
def summarize_text():
    data = request.json
    text = data.get("text")

    if not text:
        return jsonify({"error": "No text provided"}), 400

    result = summarizer(text, max_length=100, min_length=30, do_sample=False)
    summary = result[0]["summary_text"]

    # Save to MongoDB
    doc = {
        "text": text,
        "summary": summary
    }
    collection.insert_one(doc)

    return jsonify({"summary": summary})


# Route: Get all summaries
@app.route("/summaries", methods=["GET"])
def get_summaries():
    data = list(collection.find({}, {"_id": 0}))
    return jsonify(data)


if __name__ == "__main__":
    app.run(debug=True)