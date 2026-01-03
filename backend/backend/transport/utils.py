from .models import Route
from .services.osm import get_route_osm

def get_or_create_route(start, end):
    route = Route.objects.filter(
        start_point=start,
        end_point=end
    ).first()

    if route and route.waypoints:
        return route

    data = get_route_osm(start, end)

    if route:
        for key, value in data.items():
            setattr(route, key, value)
        route.save()
        return route

    return Route.objects.create(
        start_point=start,
        end_point=end,
        **data
    )
