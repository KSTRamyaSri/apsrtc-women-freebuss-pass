from django.db import models

class Route(models.Model):
    start_point = models.CharField(max_length=100)
    end_point = models.CharField(max_length=100)

    start_lat = models.FloatField()
    start_lng = models.FloatField()
    end_lat = models.FloatField()
    end_lng = models.FloatField()

    distance_km = models.FloatField()
    duration_min = models.IntegerField()

    polyline = models.TextField()  # Google encoded polyline
    waypoints = models.JSONField(default=list)

    class Meta:
        unique_together = ('start_point', 'end_point')

    def __str__(self):
        return f"{self.start_point} → {self.end_point}"



class Bus(models.Model):
    bus_number = models.CharField(max_length=20, unique=True)
    route = models.ForeignKey(Route, on_delete=models.CASCADE, related_name='buses')

    bus_type = models.CharField(max_length=20)  # Express / Ordinary
    capacity = models.IntegerField()
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.bus_number



