
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from .serializers import RouteSerializer

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status

from .serializers import AssignBusRouteSerializer
from .models import Bus
from .utils import get_or_create_route   # <-- IMPORTANT

class AssignBusRouteView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = AssignBusRouteSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        start = serializer.validated_data["start_point"]
        end = serializer.validated_data["end_point"]
        bus_numbers = serializer.validated_data["bus_numbers"]

        # ✅ This creates route WITH lat/lng/polyline
        route = get_or_create_route(start, end)

        created_buses = []
        for bus_no in bus_numbers:
            bus, _ = Bus.objects.get_or_create(
                bus_number=bus_no,
                defaults={
                    "route": route,
                    "bus_type": "Ordinary",
                    "capacity": 50,
                    "is_active": True
                }
            )
            bus.route = route
            bus.save()
            created_buses.append(bus.bus_number)

        return Response(
            {
                "message": "Bus(es) assigned successfully",
                "route": f"{start} → {end}",
                "buses": created_buses
            },
            status=status.HTTP_201_CREATED
        )

    

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Route

class GetBusesByRoute(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        start = request.GET.get('start_point')
        end = request.GET.get('end_point')

        try:
            route = Route.objects.get(
                start_point__iexact=start,
                end_point__iexact=end
            )
            buses = [b.bus_number for b in route.buses.all()]
            return Response({"bus_numbers": buses})
        except Route.DoesNotExist:
            return Response({"bus_numbers": []})
        

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Bus
from .serializers import BusListSerializer

class ConductorBusListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        buses = Bus.objects.filter(is_active=True)
        serializer = BusListSerializer(buses, many=True)
        return Response(serializer.data)
    




from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Bus
from .serializers import RouteStopsSerializer

class ConductorBusRouteView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, bus_id):
        bus = Bus.objects.get(id=bus_id)
        serializer = RouteStopsSerializer(bus.route)
        return Response(serializer.data)



