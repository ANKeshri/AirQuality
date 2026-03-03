import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import pickle

df = pd.read_csv('Data/Real-Data/Real_Combine.csv')
df = df.dropna()

X = df.iloc[:, :-1]
y = df.iloc[:, -1]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

# Use the best params from the original notebook directly (skip lengthy search)
rf = RandomForestRegressor(
    n_estimators=700,
    min_samples_split=15,
    min_samples_leaf=1,
    max_features='sqrt',
    max_depth=20,
    random_state=42
)

print("Training model...")
rf.fit(X_train, y_train)

print('R2 train:', rf.score(X_train, y_train))
print('R2 test:', rf.score(X_test, y_test))

with open('randomforest.pkl', 'wb') as f:
    pickle.dump(rf, f)

print('Model saved to randomforest.pkl')
