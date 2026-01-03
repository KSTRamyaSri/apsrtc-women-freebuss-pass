# safety/serializer.py
from rest_framework import serializers
from .models import BusComplaint


class BusComplaintSerializer(serializers.ModelSerializer):
    class Meta:
        model = BusComplaint
        fields = [
            'id',
            'bus_number',
            'travel_date',
            'travel_time',
            'boarding_point',
            'destination_point',
            'complaint_about',
            'subject',
            'description',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']
