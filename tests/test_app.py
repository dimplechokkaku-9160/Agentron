import os, sys, tempfile, unittest
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
from app import app, init_db, occupancy

class YatraTest(unittest.TestCase):
    def setUp(self):
        app.config["DB"] = os.path.join(tempfile.mkdtemp(), "test.db")  # never touch demo data
        with app.app_context():
            init_db(reset=True)
        self.c = app.test_client()

    def search(self):
        return self.c.get("/api/buses?start=3&dest=4").get_json()["data"]

    def update(self, action, count):
        return self.c.post("/api/update", json={"bus_id": 3, "action": action, "count": count})

    def test_occupancy(self):
        self.assertEqual(occupancy(28, 40), (28, 12, "available"))
        self.assertEqual(occupancy(37, 40), (37, 3, "nearly"))
        self.assertEqual(occupancy(45, 40), (40, 0, "full"))

    def test_pages_and_search(self):
        for url in ("/", "/dashboard", "/conductor", "/api/routes", "/api/stops"):
            self.assertEqual(self.c.get(url).status_code, 200)
        self.assertEqual([b["route"] for b in self.search()], ["52D", "105", "216"])
        self.assertEqual(self.c.get("/api/buses?start=3&dest=3").status_code, 400)
        self.assertEqual(self.c.get("/api/buses/99").status_code, 404)

    def test_updates(self):
        self.update("exit", 10)
        self.assertEqual(self.search()[2]["available"], 10)
        self.update("board", 2)
        self.update("ticket", 2)  # same two people
        self.assertEqual(self.search()[2]["onboard"], 32)
        self.assertEqual(self.update("exit", 99).status_code, 400)
        self.assertEqual(self.update("board", -1).status_code, 400)

    def test_saved_reset_assistant(self):
        self.c.post("/api/saved", json={"start": 3, "dest": 4})
        saved = self.c.get("/api/saved").get_json()["data"]
        self.assertEqual(len(saved), 1)
        self.c.delete(f"/api/saved/{saved[0]['id']}")
        self.assertEqual(self.c.get("/api/saved").get_json()["data"], [])
        r = self.c.post("/api/ask", json={"question": "Next bus eppudu vastundi?", "lang": "te", "start": 3, "dest": 4})
        for part in ("52D", "6", "నిమిషాల్లో"):
            self.assertIn(part, r.get_json()["data"])
        self.update("exit", 5)
        self.c.post("/api/reset")
        self.assertEqual(self.search()[2]["available"], 0)

if __name__ == "__main__":
    unittest.main()
