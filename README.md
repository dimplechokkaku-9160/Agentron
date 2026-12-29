# YATRAMITRA: Know. Plan. Travel.
Team: RISHIKA and HYMAVATHI. Theme: Road Transportation.
**All data is simulated. This is not live APSRTC data.**

## Problem
At peak hours passengers do not know when the bus will come, if it is late, or if it has seats.

## Features
Route search, seat estimates, arrival countdown, conductor demo controls, saved routes,
English/Telugu/Hindi, Read Aloud, voice and text assistant, demo reset.

## Technology and files
HTML, CSS, JavaScript, Python Flask, SQLite, browser speech APIs.
- app.py: database, occupancy logic, API
- assistant.py: keyword-based answers (local demo assistant, not generative AI)
- templates/index.html: the three pages
- static/: style.css and app.js
- seed_data.py, tests/test_app.py, instance/ (database)

## Run (Python 3.9 or newer)
    python3 -m venv .venv
    source .venv/bin/activate          # Windows: .venv\Scripts\activate
    python3 -m pip install -r requirements.txt
    python3 seed_data.py
    python3 app.py
On Windows type `python` instead of `python3`. Open http://127.0.0.1:5001
(Port `5001` avoids macOS AirPlay Receiver, which uses port `5000` and returns HTTP 403.)
Tests: `python3 -m unittest discover tests`

## Demo
1. Press Reset Demo, then choose Home → College. Buses show green (52D), yellow (105), red (216).
2. Open /conductor in a second tab, pick 216, enter 10, press Record exits.
3. Return to the passenger tab: it refreshes within 5 seconds.
4. Press Save Route, switch to తెలుగు, open AI Voice Assistant.
5. Ask "Next bus eppudu vastundi?" by mic or keyboard.

## Voice
Use Chrome or Edge on http://127.0.0.1:5001 and allow the microphone. Voice input may need
internet. A phone opening your laptop over plain http cannot use the mic. Telugu/Hindi speech
needs a voice installed on the device; the text answer is always shown.
Romanised questions are best typed if the mic returns a different spelling.

## Passenger counting
onboard = previous + boarding - exiting. Seats used = min(onboard, 40).
A ticket and a boarding for the same person at a stop are counted once.
Ticket destinations could later help predict exits, but are not used now.

## Limitations
No real GPS or Leaflet map, no login on the conductor page, keyword assistant only,
no Gemini (so no API key or .env is needed), some labels and messages are English only.

## Future
Authorised APSRTC GPS and ticketing feeds, conductor login, Leaflet map,
optional Gemini called from Flask with the key in an environment variable.
