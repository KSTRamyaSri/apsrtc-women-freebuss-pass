# safety/urls
from django.urls import path
from .views import BusComplaintCreateView

urlpatterns = [
    path('complaints/', BusComplaintCreateView.as_view(), name='create-complaint'),
]