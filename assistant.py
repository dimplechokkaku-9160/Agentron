"""Local demo assistant: keyword matching on current data (not generative AI)."""
TEXT = {
 "en": {"bus": "Route {r} is expected in about {m} minutes with about {s} seats available.",
        "late": "Route {r} is delayed by {d} minutes (simulated).", "ontime": "Route {r} has no reported delay.",
        "none": "No matching bus information is available.", "old": " This data may be outdated.",
        "help": "Ask me about the next bus, seats, crowd or delay."},
 "te": {"bus": "{r} బస్సు సుమారు {m} నిమిషాల్లో వస్తుంది. సుమారు {s} సీట్లు ఖాళీగా ఉన్నాయి.",
        "late": "{r} బస్సు {d} నిమిషాలు ఆలస్యంగా ఉంది.", "ontime": "{r} బస్సుకు ఆలస్యం నమోదు కాలేదు.",
        "none": "బస్సు సమాచారం అందుబాటులో లేదు.", "old": " ఈ సమాచారం పాతది కావచ్చు.",
        "help": "తదుపరి బస్సు, సీట్లు, రద్దీ లేదా ఆలస్యం గురించి అడగండి."},
 "hi": {"bus": "{r} बस लगभग {m} मिनट में आएगी। लगभग {s} सीटें खाली हैं।",
        "late": "{r} बस {d} मिनट देरी से है।", "ontime": "{r} बस में कोई देरी दर्ज नहीं है।",
        "none": "बस की जानकारी उपलब्ध नहीं है।", "old": " यह जानकारी पुरानी हो सकती है।",
        "help": "अगली बस, सीट, भीड़ या देरी के बारे में पूछें।"}}
WORDS = {
 "delay": ["delay", "late", "alasyam", "ఆలస్య", "देरी", "लेट"],
 "crowd": ["crowd", "raddi", "bheed", "bhid", "రద్దీ", "भीड़"],
 "seats": ["seat", "khaali", "khali", "సీట్", "ఖాళీ", "सीट", "खाली"],
 "next": ["next", "when", "eppudu", "kab", "bus", "తదుపరి", "ఎప్పుడు", "బస్", "अगली", "कब", "बस"]}

def answer(question, buses, lang="en"):
    t = TEXT.get(lang, TEXT["en"])
    intent = next((k for k, words in WORDS.items() if any(w in question for w in words)), None)
    named = [r for r in ("52d", "105", "216") if r in question]
    if named:
        buses = [b for b in buses if b["route"].lower() in named]
        intent = intent or "next"
    if not intent:
        return t["help"]
    if not buses:
        return t["none"]
    bus = buses[0]  # already sorted by arrival time
    if intent == "crowd":
        bus = min(buses, key=lambda b: b["onboard"])
    if intent == "seats" and not named:
        bus = next((b for b in buses if b["available"]), bus)
    if intent == "delay":
        if not named:
            bus = next((b for b in buses if b["delay"]), bus)
        reply = t["late" if bus["delay"] else "ontime"].format(r=bus["route"], d=bus["delay"])
    else:
        minutes = -(-bus["eta_seconds"] // 60)  # round up
        reply = t["bus"].format(r=bus["route"], m=minutes, s=bus["available"])
    return reply + (t["old"] if bus["stale"] else "")
