from flask import Flask, request, jsonify
import requests

app = Flask(__name__)

# Your API token from WAQI
API_TOKEN = 'b41b6684c790e4fbc98d3225ccb0dc0e4b3bcdf3'

def get_aqi_data(lat, lon):
    api_url = f"https://api.waqi.info/feed/geo:{lat};{lon}/?token={API_TOKEN}"
    response = requests.get(api_url)
    
    if response.status_code == 200:
        data = response.json()
        if data['status'] == 'ok':
            return {
                'location': data['data']['city']['name'],
                'aqi': data['data']['aqi'],
                'dominant_pollutant': data['data']['dominentpol'],
                'pollutants': data['data']['iaqi']
            }
        else:
            return {"error": "Data not available for this location"}
    else:
        return {"error": "Failed to fetch data"}

@app.route('/get_aqi', methods=['GET'])
def get_aqi():
    # Example: Query parameters ?lat=28.6139&lon=77.2090 (for Delhi)
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    
    if not lat or not lon:
        return jsonify({"error": "Latitude and Longitude are required"}), 400
    
    data = get_aqi_data(lat, lon)
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
