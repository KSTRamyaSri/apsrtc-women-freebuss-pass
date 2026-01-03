from django.contrib import admin
from .models import BusComplaint

@admin.register(BusComplaint)
class BusComplaintAdmin(admin.ModelAdmin):
    list_display = (
        'bus_number',
        'complaint_about',
        'subject',
        'travel_date',
        'created_at',
    )

    list_filter = (
        'complaint_about',
        'travel_date',
        'created_at',
    )

    search_fields = (
        'bus_number',
        'subject',
        'boarding_point',
        'destination_point',
    )

    readonly_fields = ('created_at',)
