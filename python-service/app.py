from flask import Flask, request, jsonify
from textblob import TextBlob

app = Flask(__name__)

@app.route("/notes_sentiment<int:reverse_num>", methods=['POST'])
def analyze_notes(reverse_num):
    try:
        notes = request.get_json()
        for note in notes:
            text = TextBlob(note['description'])
            note['sentiment'] = text.sentiment.polarity;
        sorted_notes = sorted(notes, key=lambda note: note['sentiment'],reverse=(True if reverse_num == 1 else False))
        return jsonify(sorted_notes)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/comments_sentiment<int:reverse_num>", methods=['POST'])
def analyze_comments(reverse_num):
    try:
        comments = request.get_json()
        for comment in comments:
            text = TextBlob(comment['comment_text'])
            comment['sentiment'] = text.sentiment.polarity;
        sorted_comments = sorted(comments, key=lambda comment: comment['sentiment'],reverse=(True if reverse_num == 1 else False))
        return jsonify(sorted_comments)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
