from flask import Flask, request, jsonify
from textblob import TextBlob

app = Flask(__name__)

#ranks all notes by sentiment, positive or negative based on positive_num
@app.route("/notes_sentiment<int:positive_num>", methods=['POST'])
def analyze_notes(positive_num):
    try:
        notes = request.get_json()
        for note in notes:
            text = TextBlob(note['description'])
            note['sentiment'] = text.sentiment.polarity;
        sorted_notes = sorted(notes, key=lambda note: note['sentiment'],reverse=(True if positive_num == 0 else False))
        return jsonify(sorted_notes)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

#ranks comments under a note by sentiment, positive or negative based on positive_num
@app.route("/comments_sentiment<int:positive_num>", methods=['POST'])
def analyze_comments(positive_num):
    try:
        comments = request.get_json()
        for comment in comments:
            text = TextBlob(comment['comment_text'])
            comment['sentiment'] = text.sentiment.polarity;
        sorted_comments = sorted(comments, key=lambda comment: comment['sentiment'],reverse=(True if positive_num == 1 else False))
        return jsonify(sorted_comments)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
