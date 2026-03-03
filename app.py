# Importing essential libraries
from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np

# Load the Random Forest Regressor model
filename = 'randomforest.pkl'
classifier = pickle.load(open(filename, 'rb'))

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.get_json()
    t = int(data['T'])
    tm = int(data['TM'])
    tmm = int(data['Tm'])
    slp = int(data['SLP'])
    h = int(data['H'])
    vv = float(data['VV'])
    v = float(data['V'])
    vm = int(data['VM'])

    features = np.array([[t, tm, tmm, slp, h, vv, v, vm]])
    prediction = classifier.predict(features)

    pm25 = float(prediction[0])

    # Determine air quality category
    if pm25 <= 50:
        category = 'Good'
    elif pm25 <= 100:
        category = 'Moderate'
    elif pm25 <= 150:
        category = 'Unhealthy for Sensitive Groups'
    elif pm25 <= 200:
        category = 'Unhealthy'
    elif pm25 <= 300:
        category = 'Very Unhealthy'
    else:
        category = 'Hazardous'

    return jsonify({
        'pm25': round(pm25, 2),
        'category': category
    })

if __name__ == '__main__':
    app.run(debug=True)