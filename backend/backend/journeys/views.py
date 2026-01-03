

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from users.models import User
from transport.models import Route
from .models import Journey

class GenerateJourneyView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        user_id = request.data.get('user_id')
        start = request.data.get('start_point')
        end = request.data.get('end_point')
        bus_number = request.data.get('bus_number')
        via = request.data.get('via')

        # Validate user
        try:
            user = User.objects.get(user_id=user_id)
        except User.DoesNotExist:
            return Response({"error": "Invalid User ID"}, status=400)

        # Validate route
        try:
            route = Route.objects.get(
                start_point__iexact=start,
                end_point__iexact=end
            )
        except Route.DoesNotExist:
            return Response({"error": "Route not found"}, status=400)

        journey = Journey.objects.create(
            user=user,
            route=route,
            bus_number=bus_number,
            via=via
        )

        # 🔔 SMS PLACEHOLDER
        print(f"SMS to {user.user_phone}: Happy Journey {start} → {end}")
        print(f"SMS to {user.parent_phone}: Journey created")

        return Response({
            "success": True,
            "journey_id": journey.id
        })

# journeys/views.py
# journeys/views.py

# journeys/views.py

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

# Predefined routes data
ROUTES = {
    "Kakinada-Visakhapatnam": {
        "route": [
            "Kakinada", "Samalkot", "Pithapuram", "Tuni", 
            "Payakaraopeta", "Nakkapalle", "Anakapalle", "Visakhapatnam"
        ],
        "highway": "NH16",
        "distance": "150 km",
        "time": "4–5 hours",
    },
    "Kakinada-Rajahmundry": {
        "route": ["Kakinada", "Peddapuram", "Samalkot", "Rangampeta", "Rajahmundry"],
        "highway": "NH216 / SH",
        "distance": "65 km",
        "time": "1.5–2 hours",
        "alternate": ["Kakinada", "Tallarevu", "Dowleswaram", "Rajahmundry"]
    },
    "Visakhapatnam-Hyderabad": {
        "route": ["Visakhapatnam", "Anakapalle", "Narsipatnam Road", "Tuni", "Rajahmundry",
                  "Eluru", "Vijayawada", "Suryapet", "Nalgonda", "Hyderabad"],
        "highway": "NH16 + NH65",
        "distance": "620 km",
        "time": "11–13 hours"
    },
    "Hyderabad-Kakinada": {
        "route": ["Hyderabad", "Nalgonda", "Vijayawada", "Eluru", "Rajahmundry",
                  "Tuni", "Anakapalle", "Pithapuram", "Samalkot", "Kakinada"],
        "highway": "NH16 + NH65 (reverse)",
        "distance": "500–520 km",
        "time": "10–12 hours"
    },
    "Kakinada-Narsipatnam": {
        "route": ["Kakinada", "Samalkot", "Pithapuram", "Tuni", "Payakaraopeta",
                  "Nakkapalle", "Anakapalle", "Narsipatnam"],
        "highway": "NH16 & SH",
        "distance": "approx. 130 km",
        "time": "3–4 hours"
    },
    # You can add more routes here following the same structure
}

# Generate reverse routes automatically
for key, value in list(ROUTES.items()):
    start, end = key.split("-")
    reverse_key = f"{end}-{start}"
    if reverse_key not in ROUTES:
        ROUTES[reverse_key] = {
            "route": list(reversed(value["route"])),
            "highway": value["highway"] + " (reverse)",
            "distance": value.get("distance", ""),
            "time": value.get("time", ""),
        }
        if "alternate" in value:
            ROUTES[reverse_key]["alternate"] = [list(reversed(value["alternate"]))]

class FetchViaRoute(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        start = request.GET.get("start")
        end = request.GET.get("end")

        if not start or not end:
            return Response({"via": ""})

        start = start.strip().title()
        end = end.strip().title()
        key = f"{start}-{end}"

        if key not in ROUTES:
            return Response({"via": "Route not found"})

        route_info = ROUTES[key]
        via_string = "\n".join(route_info["route"])
        response_data = {
            "via": via_string,
            "highway": route_info.get("highway", ""),
            "distance": route_info.get("distance", ""),
            "time": route_info.get("time", ""),
        }
        if "alternate" in route_info:
            response_data["alternate"] = [" -> ".join(alt) for alt in route_info["alternate"]]

        return Response(response_data)


from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from users.models import User
from transport.models import Route
from .models import TemporaryUser, Journey
from .serializers import TemporaryUserSerializer

# -----------------------------
# Temporary User Registration
# -----------------------------
class TempRegisterTemporaryUser(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = TemporaryUserSerializer(data=request.data)
        if serializer.is_valid():
            temp_user = serializer.save()
            print(f"Temporary User ID: {temp_user.temp_user_id}, Phone: {temp_user.phone_number}")
            return Response({
    "temp_user_id": temp_user.temp_user_id,
    "full_name": temp_user.full_name,
    "phone_number": temp_user.phone_number,
    "message": "Temporary user registered successfully",
}, status=201)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)




# -----------------------------
# Generate Journey for Temporary Users
# -----------------------------
# class TempGenerateJourneyView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         temp_user_id = request.data.get('temp_user_id')
#         start = request.data.get('start_point')
#         end = request.data.get('end_point')
#         bus_number = request.data.get('bus_number')
#         via = request.data.get('via')

#         try:
#             temp_user = TemporaryUser.objects.get(temp_user_id=temp_user_id)
#         except TemporaryUser.DoesNotExist:
#             return Response({"error": "Invalid Temporary User ID"}, status=400)

#         try:
#             route = Route.objects.get(start_point__iexact=start, end_point__iexact=end)
#         except Route.DoesNotExist:
#             return Response({"error": "Route not found"}, status=400)

#         journey = Journey.objects.create(
#             user=None,
#             route=route,
#             bus_number=bus_number,
#             via=via
#         )

#         print(f"SMS to {temp_user.phone_number}: Happy Journey {start} → {end}")

#         return Response({
#             "success": True,
#             "journey_id": journey.id
#         })
    

class TempGenerateJourneyView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        temp_user_id = request.data.get('temp_user_id')
        start = request.data.get('start_point')
        end = request.data.get('end_point')
        bus_number = request.data.get('bus_number')
        via = request.data.get('via')

        if not all([temp_user_id, start, end, bus_number]):
            return Response({"error": "Missing fields"}, status=400)

        try:
            temp_user = TemporaryUser.objects.get(temp_user_id=temp_user_id)
        except TemporaryUser.DoesNotExist:
            return Response({"error": "Invalid Temporary User ID"}, status=400)

        journey = Journey.objects.create(
            user=None,
            route=None,   # 🔥 KEY FIX
            bus_number=bus_number,
            via=via
        )

        print(f"SMS to {temp_user.phone_number}: Happy Journey {start} → {end}")

        return Response({
            "success": True,
            "journey_id": journey.id
        }, status=201)



from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status
from .serializers import TicketCreateSerializer






class GenerateTicketView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = TicketCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        ticket = serializer.save()

        # ================= PRINT SMS IN CMD =================
        pass_id = ticket.pass_id

        print("\n========== TICKET CONFIRMED ==========")

        user = User.objects.filter(user_id=pass_id).first()

        if user:
            print(f"Passenger Phone : {user.user_phone}")
            print(f"Parent Phone    : {user.parent_phone}")
            print("User Type       : Registered User")
        else:
            temp_user = TemporaryUser.objects.filter(
                temp_user_id=pass_id
            ).first()

            if temp_user:
                print(f"Passenger Phone : {temp_user.phone_number}")
                print("User Type       : Temporary User")
            else:
                print("User Type       : Unknown")

        print(f"Journey         : {ticket.boarding_point} -> {ticket.destination_point}")
        print(f"Bus             : {ticket.bus.bus_number}")
        print("Message         : Your ticket has been confirmed. Have a safe journey!")
        print("=====================================\n")
        # =====================================================

        return Response(
            {"message": "Ticket generated successfully"},
            status=status.HTTP_201_CREATED
        )
