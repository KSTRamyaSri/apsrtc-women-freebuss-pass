
from django.urls import path
from .views import send_otp, verify_otp, RegisterUser, GetPass, CheckUserExists

urlpatterns = [
    path('register/', RegisterUser.as_view()),
    path('pass/<str:user_id>/', GetPass.as_view()),
    path('send-otp/', send_otp),
    path('verify-otp/', verify_otp),
    path('check/<str:user_id>/', CheckUserExists.as_view()),
]