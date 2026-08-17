from flask import Flask, jsonify

app = Flask(__name__)


@app.route("/")
def home():
    return jsonify({
        "message": "SmartLMS Python Backend is running",
        "status": "success"
    })


@app.route("/api/health")
def health():
    return jsonify({
        "status": "healthy",
        "service": "SmartLMS Flask API"
    })


@app.route("/api/courses")
def courses():
    return jsonify({
        "courses": [
            {
                "id": "next-js-development",
                "name": "Next.js Development"
            },
            {
                "id": "artificial-intelligence",
                "name": "Artificial Intelligence"
            },
            {
                "id": "data-science",
                "name": "Data Science"
            },
            {
                "id": "react-development",
                "name": "React Development"
            },
            {
                "id": "machine-learning",
                "name": "Machine Learning"
            },
            {
                "id": "ui-ux-design",
                "name": "UI/UX Design"
            }
        ]
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)