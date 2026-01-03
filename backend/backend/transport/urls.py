from django.urls import path
from .views import AssignBusRouteView, GetBusesByRoute, ConductorBusListView, ConductorBusRouteView

urlpatterns = [
    path('assign-bus-route/', AssignBusRouteView.as_view(), name='assign-bus-route'),
    path('buses-by-route/', GetBusesByRoute.as_view()),
    path("conductor/buses/", ConductorBusListView.as_view()),
    path("conductor/bus/<int:bus_id>/route/", ConductorBusRouteView.as_view()),



]