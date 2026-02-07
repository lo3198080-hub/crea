from flask import Flask, render_template, jsonify
import json

app = Flask(__name__)

# Charger les données depuis un fichier JSON (pour l'exemple)
# Dans une application réelle, vous vous connecteriez à une base de données.
def load_data():
    try:
        with open('../data/clients.json', 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        return []

@app.route('/')
def index():
    clients = load_data()
    return render_template('index.html', clients=clients)

@app.route('/api/clients')
def get_clients():
    clients = load_data()
    return jsonify(clients)

if __name__ == '__main__':
    app.run(debug=True, port=5001)
