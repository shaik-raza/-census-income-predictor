from flask import Flask, render_template, request, jsonify
import joblib
import pandas as pd
import json

app = Flask(__name__)

# Load the trained model and encoders once, at startup
model = joblib.load('model/income_model.pkl')
encoders = joblib.load('model/encoders.pkl')
target_encoder = joblib.load('model/target_encoder.pkl')

# Must match the exact column order used during training
FEATURE_COLUMNS = ['age', 'workclass', 'education', 'education.num',
                    'marital.status', 'occupation', 'relationship', 'race',
                    'sex', 'capital.gain', 'capital.loss', 'hours.per.week',
                    'native.country']
@app.route('/')
def home():
    return render_template('index.html')
@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    input_dict = {}
    for col in FEATURE_COLUMNS:
        value = data[col]
        if col in encoders:
            value = encoders[col].transform([value])[0]
        else:
            value = float(value)
        input_dict[col] = value

    input_df = pd.DataFrame([input_dict], columns=FEATURE_COLUMNS)

    prediction = model.predict(input_df)[0]
    probability = model.predict_proba(input_df)[0][1]

    result = target_encoder.inverse_transform([prediction])[0]

    return jsonify({
        'prediction': result,
        'probability': round(float(probability) * 100, 2)
    })
 

@app.route('/feature-importance')
def feature_importance():
    with open('model/feature_importance.json') as f:
        data = json.load(f)
    return jsonify(data)

@app.route('/model-comparison')
def model_comparison():
    with open('model/model_comparison.json') as f:
        data = json.load(f)
    return jsonify(data)
@app.route('/insights')
def insights():
    return render_template('insights.html')

@app.route('/batch', methods=['GET'])
def batch_page():
    return render_template('batch.html')


@app.route('/batch-predict', methods=['POST'])
def batch_predict():
    file = request.files.get('file')

    if not file:
        return jsonify({'error': 'No file uploaded'}), 400

    try:
        df = pd.read_csv(file)
    except Exception:
        return jsonify({'error': 'Could not read CSV file'}), 400

    missing_cols = [col for col in FEATURE_COLUMNS if col not in df.columns]
    if missing_cols:
        return jsonify({'error': f'Missing columns: {", ".join(missing_cols)}'}), 400

    df_processed = df[FEATURE_COLUMNS].copy()

    for col in encoders:
        try:
            df_processed[col] = encoders[col].transform(df_processed[col])
        except ValueError as e:
            return jsonify({'error': f'Unknown value in column "{col}": {str(e)}'}), 400

    predictions = model.predict(df_processed)
    probabilities = model.predict_proba(df_processed)[:, 1]

    df['predicted_income'] = target_encoder.inverse_transform(predictions)
    df['probability_over_50k'] = (probabilities * 100).round(2)

    output_path = 'static/temp_predictions.csv'
    df.to_csv(output_path, index=False)

    return jsonify({'success': True, 'download_url': '/' + output_path})
    
    
if __name__ == '__main__':
    app.run(debug=True)