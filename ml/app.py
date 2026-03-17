from fastapi import FastAPI, UploadFile
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import tempfile
from predict_anomalies import predict_anomalies
app = FastAPI()

@app.post("/predict")
async def predict(file: UploadFile):
    fd, input_path = tempfile.mkstemp(suffix=".csv")

    try:
        import os
        os.close(fd)
        
        with open(input_path, "wb") as f:
            f.write(await file.read())

        anomalies, metrics, anomalies_count = predict_anomalies(input_path)

        os.remove(input_path)
        
        anomalies_json = anomalies.to_dict(orient="records")
        metrics_json = metrics.to_dict(orient="records")


        return JSONResponse(
            content={
                "anomalies": anomalies_json,
                "metrics": metrics_json,
                "anomalies_count": anomalies_count
            }
        )
    
    except Exception as e:
        import os
        if os.path.exists(input_path):
             os.remove(input_path)
        raise e 