
from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    photo = serializers.ImageField(required=False)

    class Meta:
        model = User
        exclude = ['password', 'last_login', 'is_superuser', 'is_staff']
        read_only_fields = ['user_id']

    def validate_aadhaar_number(self, value):
        if value and (not value.isdigit() or len(value) != 12):
            raise serializers.ValidationError("Aadhaar must be 12 digits")
        return value



class OTPSendSerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)

class OTPVerifySerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)
    code = serializers.CharField(max_length=6)