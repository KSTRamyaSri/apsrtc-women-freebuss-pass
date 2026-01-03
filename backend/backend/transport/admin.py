# from django.contrib import admin
# from .models import Route, Bus


# @admin.register(Route)
# class RouteAdmin(admin.ModelAdmin):
#     list_display = (
#         "start_point",
#         "end_point",
#         "distance_km",
#         "duration_min",
#     )
#     search_fields = ("start_point", "end_point")
#     readonly_fields = (
#         "start_lat",
#         "start_lng",
#         "end_lat",
#         "end_lng",
#         "distance_km",
#         "duration_min",
#         "polyline",
#         "waypoints",
#     )


# @admin.register(Bus)
# class BusAdmin(admin.ModelAdmin):
#     list_display = (
#         "bus_number",
#         "route",
#         "bus_type",
#         "capacity",
#         "is_active",
#     )
