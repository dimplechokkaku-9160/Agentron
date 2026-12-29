"""YATRAMITRA - all bus data here is SIMULATED (not live APSRTC data)."""
import json, os, sqlite3, time
from flask import Flask, g, jsonify, render_template, request
from assistant import answer

app = Flask(__name__)
os.makedirs(app.instance_path, exist_ok=True)
app.config["DB"] = os.path.join(app.instance_path, "yatramitra.db")
STOPS = ["Railway Station", "Bus Stand", "City Centre", "Home", "College"]
STANDING = 20  # extra standing passengers allowed
# id, route, bus number, stop path, minutes between stops, delay, onboard
SEED = [(1, "52D", "Bus A", [0, 1, 3, 2, 4], [3, 3, 5, 6], 0, 28),
        (2, "105", "Bus B", [2, 1, 3, 4], [5, 5, 9], 0, 37),
        (3, "216", "Bus C", [0, 2, 3, 4], [7, 5, 10], 3, 40)]

def db():
    if "db" not in g:
        g.db = sqlite3.connect(app.config["DB"], timeout=10.0)
        g.db.row_factory = sqlite3.Row
    return g.db

@app.teardown_appcontext
def close_db(_):
    if "db" in g:
        g.pop("db").close()

def init_db(reset=False):
    d = db()
    if reset:
        d.executescript("DROP TABLE IF EXISTS buses; DROP TABLE IF EXISTS saved; DROP TABLE IF EXISTS updates;")
    d.executescript("""
    CREATE TABLE IF NOT EXISTS buses(id INTEGER PRIMARY KEY, route TEXT, number TEXT, path TEXT, mins TEXT,
      delay INT, onboard INT, seats INT DEFAULT 40, pos INT DEFAULT 0, unticketed INT DEFAULT 0,
      prepaid INT DEFAULT 0, updated REAL);
    CREATE TABLE IF NOT EXISTS saved(id INTEGER PRIMARY KEY, start INT, dest INT, UNIQUE(start,dest));
    CREATE TABLE IF NOT EXISTS updates(id INTEGER PRIMARY KEY, bus_id INT, action TEXT, count INT, at REAL);""")
    if not d.execute("SELECT 1 FROM buses").fetchone():
        for i, route, num, path, mins, delay, on in SEED:
            d.execute("INSERT INTO buses(id,route,number,path,mins,delay,onboard,updated) VALUES(?,?,?,?,?,?,?,?)",
                      (i, route, num, json.dumps(path), json.dumps(mins), delay, on, time.time()))
    d.commit()

def occupancy(onboard, capacity):
    """Seated, free seats and status. Standing passengers do not use seats."""
    used = max(0, min(onboard, capacity))
    free = capacity - used
    status = "full" if free == 0 else "nearly" if free <= 5 else "available"
    return used, free, status

def bus_info(row, start=None):
    b = dict(row)
    b["path"], mins = json.loads(b["path"]), json.loads(b.pop("mins"))
    b["occupied"], b["available"], b["status"] = occupancy(b["onboard"], b["seats"])
    b["stale"] = time.time() - b["updated"] > 900
    if start in b["path"]:
        i = b["path"].index(start)
        total = sum(mins[b["pos"]:i]) + (b["delay"] if i > b["pos"] else 0)
        b["eta_seconds"] = max(0, int(total * 60 - (time.time() - b["updated"])))
    return b

def search(start, dest):
    found = []
    for row in db().execute("SELECT * FROM buses"):
        path = json.loads(row["path"])
        # must visit start before destination, and not have passed start
        if start in path and dest in path and row["pos"] <= path.index(start) < path.index(dest):
            found.append(bus_info(row, start))
    return sorted(found, key=lambda b: b["eta_seconds"])

def ok(data=None, message=""):
    return jsonify(success=True, data=data, message=message)

def fail(message, code=400):
    return jsonify(success=False, data=None, message=message), code

def valid_trip(start, dest):
    return all(type(x) is int and 0 <= x < len(STOPS) for x in (start, dest)) and start != dest

@app.route("/favicon.ico")
def favicon():
    return ("", 204)

@app.route("/")
@app.route("/dashboard")
@app.route("/conductor")
def page():
    return render_template("index.html", page=request.path.strip("/") or "home")

@app.get("/api/stops")
def stops():
    return ok(STOPS)

@app.get("/api/routes")
def routes():
    return ok([{"route": s[1], "stops": [STOPS[i] for i in s[3]]} for s in SEED])

@app.get("/api/buses")
def buses():
    start, dest = request.args.get("start", type=int), request.args.get("dest", type=int)
    if start is None and dest is None:
        return ok([bus_info(r) for r in db().execute("SELECT * FROM buses")])
    if not valid_trip(start, dest):
        return fail("Choose two different valid stops")
    return ok(search(start, dest))

@app.get("/api/buses/<int:bus_id>")
def one_bus(bus_id):
    row = db().execute("SELECT * FROM buses WHERE id=?", (bus_id,)).fetchone()
    return ok(bus_info(row)) if row else fail("Bus not found", 404)

@app.post("/api/update")
def update():
    j = request.get_json(silent=True) or {}
    row = db().execute("SELECT * FROM buses WHERE id=?", (j.get("bus_id"),)).fetchone()
    if not row:
        return fail("Bus not found", 404)
    b, action, n = dict(row), j.get("action"), j.get("count", 0)
    last = len(json.loads(b["path"])) - 1
    if action in ("board", "ticket", "exit"):
        if type(n) is not int or not 1 <= n <= 60:
            return fail("Enter a whole number from 1 to 60")
        if action == "exit":
            if n > b["onboard"]:
                return fail("Cannot exit more people than are on board")
            b["onboard"] -= n
            b["unticketed"] = min(b["unticketed"], b["onboard"])
            b["prepaid"] = min(b["prepaid"], b["onboard"])
        else:
            # A boarding and its ticket are the SAME person, so match them first
            mine, other = ("unticketed", "prepaid") if action == "board" else ("prepaid", "unticketed")
            matched = min(n, b[other])
            b[other] -= matched
            b[mine] += n - matched
            b["onboard"] += n - matched
            if b["onboard"] > b["seats"] + STANDING:
                return fail("Bus cannot hold that many passengers")
    elif action == "next" and b["pos"] < last:
        b["pos"], b["unticketed"], b["prepaid"] = b["pos"] + 1, 0, 0
    elif action == "location" and type(n) is int and 0 <= n <= last:
        b["pos"], b["unticketed"], b["prepaid"] = n, 0, 0
    else:
        return fail("Invalid action, or bus is at its last stop")
    db().execute("UPDATE buses SET onboard=?,pos=?,unticketed=?,prepaid=?,updated=? WHERE id=?",
                 (b["onboard"], b["pos"], b["unticketed"], b["prepaid"], time.time(), b["id"]))
    db().execute("INSERT INTO updates(bus_id,action,count,at) VALUES(?,?,?,?)", (b["id"], action, n, time.time()))
    db().commit()
    return one_bus(b["id"])

@app.route("/api/saved", methods=["GET", "POST"])
def saved():
    if request.method == "POST":
        j = request.get_json(silent=True) or {}
        if not valid_trip(j.get("start"), j.get("dest")):
            return fail("Choose two different valid stops")
        db().execute("INSERT OR IGNORE INTO saved(start,dest) VALUES(?,?)", (j["start"], j["dest"]))
        db().commit()
    return ok([dict(r) for r in db().execute("SELECT * FROM saved")])

@app.delete("/api/saved/<int:route_id>")
def remove(route_id):
    db().execute("DELETE FROM saved WHERE id=?", (route_id,))
    db().commit()
    return ok()

@app.post("/api/ask")
def ask():
    j = request.get_json(silent=True) or {}
    q, start, dest = str(j.get("question", "")).strip().lower(), j.get("start"), j.get("dest")
    if any(w in q for w in ("college", "కాలేజ", "कॉलेज")) and start != 4:
        dest = 4
    if not q or not valid_trip(start, dest):
        return fail("Select a route and ask a question")
    return ok(answer(q, search(start, dest), j.get("lang", "en")))

@app.post("/api/reset")
def reset():
    init_db(reset=True)
    return ok(message="Demo data reset")

with app.app_context():
    init_db()

if __name__ == "__main__":
    try:
        port = int(os.environ.get("PORT", "5001"))
    except ValueError:
        port = 5001
    app.run(debug=True, host="127.0.0.1", port=port)
