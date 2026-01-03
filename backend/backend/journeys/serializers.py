
from rest_framework import serializers
from .models import Journey

class JourneySerializer(serializers.ModelSerializer):
    class Meta:
        model = Journey
        fields = '__all__'



from rest_framework import serializers
from .models import TemporaryUser

class TemporaryUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = TemporaryUser
        fields = ['full_name', 'age', 'phone_number']


from rest_framework import serializers
from .models import Ticket

class TicketCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ticket
        fields = ("bus", "boarding_point", "destination_point", "pass_id")

    def validate(self, data):
        if data["boarding_point"] == data["destination_point"]:
            raise serializers.ValidationError(
                "Boarding point and destination cannot be same"
            )

        if not data["pass_id"].startswith("APSRTC-"):
            raise serializers.ValidationError(
                "Pass ID must start with APSRTC-"
            )

        return data
    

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

        return Response(
            {
                "message": "Ticket generated successfully",
                "ticket_id": ticket.id
            },
            status=status.HTTP_201_CREATED
        )

