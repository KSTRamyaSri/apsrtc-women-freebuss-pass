from django.urls import path
from .views import GenerateJourneyView,FetchViaRoute,TempRegisterTemporaryUser,TempGenerateJourneyView, GenerateTicketView


urlpatterns = [
    path('generate/', GenerateJourneyView.as_view()),
    path('fetch-via/', FetchViaRoute.as_view()),
    path('temp-register/', TempRegisterTemporaryUser.as_view(), name='temp-register'),
    path('temp-generate/', TempGenerateJourneyView.as_view(), name='temp-generate'),
    path("conductor/ticket/", GenerateTicketView.as_view()),
]

