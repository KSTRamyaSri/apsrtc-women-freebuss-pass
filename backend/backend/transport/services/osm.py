import requests

HEADERS = {
    "User-Agent": "bus-project-student-app"
}

def geocode(place):
    url = "https://nominatim.openstreetmap.org/search"
    params = {
        "q": place,
        "format": "json",
        "limit": 1
    }

    res = requests.get(url, params=params, headers=HEADERS)
    data = res.json()

    if not data:
        raise Exception(f"Location not found: {place}")

    return float(data[0]["lat"]), float(data[0]["lon"])


def get_route_osm(start, end):
    start_lat, start_lng = geocode(start)
    end_lat, end_lng = geocode(end)

    url = f"https://router.project-osrm.org/route/v1/driving/{start_lng},{start_lat};{end_lng},{end_lat}"
    params = {
        "overview": "full",
        "geometries": "polyline",
        "steps": "true"
    }

    res = requests.get(url, params=params)
    data = res.json()

    if data.get("code") != "Ok":
        raise Exception("OSRM routing failed")

    route = data["routes"][0]
    steps = route["legs"][0]["steps"]

    # extract important places
    waypoints = []
    for step in steps:
        name = step.get("name")
        if name and name not in waypoints:
            waypoints.append(name)

    places = extract_places_from_polyline(route["geometry"])

    return {
        "start_lat": start_lat,
        "start_lng": start_lng,
        "end_lat": end_lat,
        "end_lng": end_lng,
        "distance_km": route["distance"] / 1000,
        "duration_min": route["duration"] // 60,
        "polyline": route["geometry"],
        "waypoints": places
    }

import polyline
import requests

HEADERS = {"User-Agent": "bus-project"}

def extract_places_from_polyline(encoded_polyline):
    coords = polyline.decode(encoded_polyline)

    places = []
    for i in range(0, len(coords), 5):  # 🔥 denser sampling
        lat, lng = coords[i]

        res = requests.get(
            "https://nominatim.openstreetmap.org/reverse",
            params={
                "lat": lat,
                "lon": lng,
                "format": "json"
            },
            headers=HEADERS
        )

        data = res.json()
        address = data.get("address", {})

        place = (
            address.get("suburb")
            or address.get("neighbourhood")
            or address.get("village")
            or address.get("town")
            or address.get("city")
            or address.get("road")
        )

        if place and place not in places:
            places.append(place)

        

    return places
