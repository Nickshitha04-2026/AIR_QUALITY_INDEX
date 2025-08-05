from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    aqi_data = {"city": "Delhi", "aqi": 85}  # Sample data
    return render_template('index.html', data=aqi_data)

if __name__ == '__main__':
    app.run(debug=True)
