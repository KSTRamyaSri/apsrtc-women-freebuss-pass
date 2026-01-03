from django.contrib import admin
from .models import Ticket


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = (
        "pass_id",
        "bus",
        "boarding_point",
        "destination_point",
        "issued_at",
    )
    search_fields = ("pass_id", "bus__bus_number")
    list_filter = ("issued_at",)
    readonly_fields = ("issued_at",)

    fieldsets = (
        ("Ticket Info", {
            "fields": (
                "pass_id",
                "bus",
                "boarding_point",
                "destination_point",
            )
        }),
        ("System Info", {
            "fields": ("issued_at",)
        }),
    )
