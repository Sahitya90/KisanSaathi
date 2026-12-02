
from fastapi import FastAPI
import pandas as pd
import joblib

app = FastAPI(title="KISANSAATHI ML API")

# Load the trained model
crop_model = joblib.load("crop_recommendation_model.pkl")
yield_model = joblib.load("crop_yield_prediction_model.pkl")

@app.get("/")
def home():
    return {
        "message": "KISANSAATHI ML API is running"
    }


@app.post("/predict")
def predict_crop(data: dict):

    input_data = pd.DataFrame([{
        "N": data["N"],
        "P": data["P"],
        "K": data["K"],
        "temperature": data["temperature"],
        "humidity": data["humidity"],
        "ph": data["ph"],
        "rainfall": data["rainfall"]
    }])

    prediction = model.predict(input_data)

    return {
        "recommended_crop": prediction[0]
    }


    @app.post("/predict-yield")
    def predict_yield(data: dict):

        input_data = pd.DataFrame([{
            "area": data["area"],
            "item": data["item"],
            "year": data["year"],
            "average_rain_fall_mm_per_year" : data["average_rain_fall_mm_per_year"],
            "avg_temp": data["avg_temp"]
        }])

        prediction = yield_model.predict(input_data)

        predicted_yield_hg_ha = float(prediction[0])

        return{

            "crop": data["item"],
            "country": data["area"],
            "predicted_yield_hg_ha": round(predicted_yield_hg_ha, 2),
            "predicted_yield_kg_ha": round(predicted_yield_hg_ha / 10, 2),
            "predicted_yield_tonnes_ha": round(predicted_yield_hg_ha / 10000, 2)
        }
