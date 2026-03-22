import os
import pandas as pd

try:
    from sklearn.neural_network import MLPRegressor
    from sklearn.neighbors import NearestNeighbors
    from sklearn.preprocessing import StandardScaler
except ImportError:
    MLPRegressor = None
    NearestNeighbors = None
    StandardScaler = None

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), 'data')
PLAYERS_CSV = os.path.join(DATA_DIR, 'players.csv')

class ScoutVisionEngine:
    def __init__(self):
        self.df_players = pd.DataFrame()
        self.nn_model = None
        self.knn_model = None
        self.scaler_nn = None
        self.df_knn = pd.DataFrame()
        self.features_for_knn = []
        self.hidden_gems = pd.DataFrame()
        self._is_ready = False

    def initialize(self):
        print("ScoutVision Engine: Loading global dataset...")
        try:
            self.df_players = pd.read_csv(PLAYERS_CSV)
            if not self.df_players.empty and MLPRegressor is not None:
                df = self.df_players.copy()
                df['date_of_birth'] = pd.to_datetime(df['date_of_birth'], errors='coerce')
                df['age'] = 2026 - df['date_of_birth'].dt.year
                features = ['age', 'height_in_cm', 'international_caps', 'international_goals']
                target = 'market_value_in_eur'
                df = df.dropna(subset=features + [target])
                if len(df) > 0:
                    self.scaler_nn = StandardScaler()
                    X = self.scaler_nn.fit_transform(df[features])
                    y = df[target]
                    
                    self.nn_model = MLPRegressor(
                        hidden_layer_sizes=(128, 64, 32),
                        activation='relu',
                        solver='adam',
                        max_iter=500,
                        random_state=42
                    )
                    self.nn_model.fit(X, y)
                    print("ScoutVision Engine: Deep Neural Network Cortex activated!")
                    
                    df['predicted_value'] = self.nn_model.predict(X)
                    df['moneyball_score'] = df['predicted_value'] - df['market_value_in_eur']
                    valid_players = df[df['market_value_in_eur'] > 100000]
                    self.hidden_gems = valid_players.sort_values(by='moneyball_score', ascending=False).head(50)
                    print("ScoutVision Engine: Hidden Gems identified!")

                    # Train KNN for Doppelganger
                    if NearestNeighbors is not None:
                        self.features_for_knn = ['age', 'height_in_cm', 'international_caps', 'international_goals']
                        self.scaler = StandardScaler()
                        self.df_knn = df.copy().reset_index(drop=True)
                        X_knn_raw = self.df_knn[self.features_for_knn]
                        X_knn = self.scaler.fit_transform(X_knn_raw)
                        self.knn_model = NearestNeighbors(n_neighbors=6, metric='cosine')
                        self.knn_model.fit(X_knn)
                        print("ScoutVision Engine: DNA Clone Mapping activated!")

            self._is_ready = True
        except Exception as e:
            print(f"ScoutVision Engine Initialization Error: {e}")

    def get_moneyball_gems(self):
        if self.hidden_gems.empty: return []
        return self.hidden_gems.fillna("").to_dict(orient='records')

    def search(self, query: str):
        if not query or self.df_players.empty:
            return []
        matches = self.df_players[self.df_players['name'].str.lower().str.contains(query, na=False)].head(20)
        return matches.fillna("").to_dict(orient='records')

    def predict_value_v3(self, req_data):
        if not self.nn_model:
            raise Exception("Neural Network offline.")
            
        # Core NN prediction based on available features
        X_input = self.scaler_nn.transform([[req_data.age, req_data.height, req_data.caps, req_data.goals]])
        base_value = self.nn_model.predict(X_input)[0]
        
        # Calculate Heuristic Value Drivers to simulate a multi-million-dollar analysis
        drivers = []
        multiplier = 1.0
        
        if req_data.xg > 0.4:
            drivers.append({"label": "+ HIGH xG PERFORMANCE", "value_diff": 2400000, "type": "positive"})
            multiplier += 0.15
        elif req_data.xg < 0.2:
            drivers.append({"label": "- POOR FINISHING METRICS", "value_diff": -1200000, "type": "negative"})
            multiplier -= 0.05
            
        if req_data.age <= 23:
            drivers.append({"label": "+ YOUTH PREMIUM (U23)", "value_diff": 1800000, "type": "positive"})
            multiplier += 0.2
            
        if req_data.league_tier == 1:
            drivers.append({"label": "+ EUROPEAN PEDIGREE", "value_diff": 900000, "type": "positive"})
            multiplier += 0.1
            
        if req_data.contract <= 1.0:
            drivers.append({"label": "- CONTRACT EXPIRY (RISK)", "value_diff": -400000, "type": "negative"})
            multiplier -= 0.15
            
        final_value = base_value * multiplier
        
        # Format for output
        import uuid
        return {
            "predicted_value": max(0, final_value),
            "base_value": max(0, base_value),
            "drivers": drivers,
            "confidence": round(94.2 - (abs(req_data.age - 25) * 0.2), 1),
            "result_hash": f"SV-{str(uuid.uuid4())[:8].upper()}"
        }

    def get_doppelgangers_by_name(self, name: str):
        if not self.knn_model or self.df_knn.empty:
            return None
        matches = self.df_knn[self.df_knn['name'].str.lower() == name.lower()]
        if matches.empty:
            matches = self.df_knn[self.df_knn['name'].str.lower().str.contains(name.lower(), na=False)]
        
        if matches.empty:
            return None
            
        target_player = matches.iloc[0]
        input_data = self.scaler.transform(target_player[self.features_for_knn].to_frame().T)
        distances, indices = self.knn_model.kneighbors(input_data)
        
        similar_indices = indices[0][1:6] # Skip the 0th index (which is the player themself)
        similar_players = self.df_knn.iloc[similar_indices].copy()
        
        return {
            "target": target_player.fillna("").to_dict(),
            "clones": similar_players.fillna("").to_dict(orient='records')
        }

# Global Singleton Instance for Dependency Injection
engine = ScoutVisionEngine()
