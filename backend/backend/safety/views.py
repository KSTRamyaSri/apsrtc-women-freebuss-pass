from django.shortcuts import render

# # Create your views here.
# safety/view.py
from rest_framework import generics, status
from rest_framework.response import Response
from .models import BusComplaint
from .serializers import BusComplaintSerializer


class BusComplaintCreateView(generics.CreateAPIView):
    queryset = BusComplaint.objects.all()
    serializer_class = BusComplaintSerializer

    def create(self, request, *args, **kwargs):
        print("=== COMPLAINT CREATE REQUEST ===")
        print("Incoming data:", request.data)

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        self.perform_create(serializer)

        print("Complaint saved successfully")

        return Response(
            {
                "success": True,
                "message": "Complaint submitted successfully",
                "complaint_id": serializer.instance.id,
            },
            status=status.HTTP_201_CREATED,
        )
