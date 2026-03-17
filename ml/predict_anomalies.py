import pandas as pd
import joblib
import numpy as np

model = joblib.load("isolation_forest_final.pkl")

def predict_anomalies(csv_path: str):

    df_new = pd.read_csv(csv_path)
    df_new["created_at"] = pd.to_datetime(df_new["created_at"])
    df_new["hour"] = df_new["created_at"].dt.hour
    df_new["day"] = df_new["created_at"].dt.day
    df_new["weekday"] = df_new["created_at"].dt.weekday
    user_stats = df_new.groupby("user_record_key").agg({
    "amount": ["mean", "std", "count"],
    "hour": ["mean", "std"]
    })

    user_stats.columns = ["avg_amount", "std_amount", "n_tx", "avg_hour", "std_hour"]
    user_stats = user_stats.reset_index()
    df_new = df_new.merge(user_stats, on="user_record_key", how="left")
    df_new["amount_diff"] = np.abs(df_new["amount"] - df_new["avg_amount"]) / (df_new["std_amount"] + 1)
    df_new["hour_diff"] = np.abs(df_new["hour"] - df_new["avg_hour"]) / (df_new["std_hour"] + 1)
    df_new["tx_rate_user"] = df_new["n_tx"] / df_new["n_tx"].max()
    features = [
    "amount",
    "avg_amount",
    "std_amount",
    "amount_diff",
    "hour_diff",
    "tx_rate_user"
    ]
    X_new = df_new[features].fillna(0)
    y_pred = model.predict(X_new)
    df_new["predicted_anomaly"] = np.where(y_pred == -1, 1, 0)

    df_filtrado = df_new[df_new["predicted_anomaly"] == 1]
    anomalies_count = df_filtrado.shape[0]
    
    if "created_at" in df_filtrado.columns:
        df_filtrado["created_at"] = df_filtrado["created_at"].dt.strftime('%Y-%m-%d %H:%M:%S')

    df_filtrado.drop(['currency','institution_code','transaction_type','status','numeric_ref','method_name','updated_at','amount','beneficiary_name','beneficiary_clabe','hour','day','weekday','avg_amount','std_amount','n_tx','avg_hour','std_hour','predicted_anomaly'], axis=1, inplace=True)
    
    return df_filtrado, user_stats, anomalies_count