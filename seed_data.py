from app import app, init_db

with app.app_context():
    init_db(reset=True)
print("Simulated demo data is ready.")
