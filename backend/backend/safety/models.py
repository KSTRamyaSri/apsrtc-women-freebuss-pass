from django.db import models

class BusComplaint(models.Model):
    COMPLAINT_ABOUT_CHOICES = [
        ('conductor', 'Conductor'),
        ('driver', 'Driver'),
        ('bus', 'Bus'),
        ('other', 'Other'),
    ]

    # Bus info
    bus_number = models.CharField(max_length=20)

    # Travel details
    travel_date = models.DateField()
    travel_time = models.TimeField()
    boarding_point = models.CharField(max_length=100)
    destination_point = models.CharField(max_length=100)

    # Complaint details
    complaint_about = models.CharField(
        max_length=20,
        choices=COMPLAINT_ABOUT_CHOICES
    )
    subject = models.CharField(max_length=150)
    description = models.TextField()

    # Attachments (optional)
    attachment = models.FileField(
        upload_to='complaints/',
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.bus_number} - {self.subject}"
