from django.db import models

# Create your models here.
import uuid
from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from django.utils import timezone



class UserManager(BaseUserManager):
    def create_user(self, user_phone, password=None, **extra_fields):
        if not user_phone:
            raise ValueError("User phone number is required")

        user = self.model(user_phone=user_phone, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, user_phone, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)

        return self.create_user(user_phone, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    user_id = models.CharField(max_length=20, unique=True, editable=False)

    user_phone = models.CharField(max_length=15, unique=True)
    parent_phone = models.CharField(max_length=15)

    aadhaar_number = models.CharField(max_length=12, unique=True, null=True, blank=True )

    full_name = models.CharField(max_length=100)

    age = models.IntegerField(null=True, blank=True)
    gender = models.CharField(max_length=10, null=True, blank=True)
    state = models.CharField(max_length=50, null=True, blank=True)

    address = models.TextField()
    guardian_name = models.CharField(max_length=100)
    relation = models.CharField(max_length=50)

    photo = models.ImageField(upload_to="users/", null=True, blank=True)

    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    objects = UserManager()

    USERNAME_FIELD = "user_phone"
    REQUIRED_FIELDS = ["full_name"]

    def save(self, *args, **kwargs):
        if not self.user_id:
            self.user_id = f"APSRTC-{uuid.uuid4().hex[:8].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return self.user_phone









# users/models.py (user tablelo oka line change chayali)
# import uuid
# from django.db import models
# from django.utils import timezone


# class User(models.Model):
#     user_id = models.CharField(max_length=20, unique=True, editable=False)

#     full_name = models.CharField(max_length=100)
#     age = models.IntegerField(null=True, blank=True)
#     gender = models.CharField(max_length=10, null=True, blank=True)
#     state = models.CharField(max_length=5, null=True, blank=True)

#     address = models.TextField()

#     guardian_name = models.CharField(max_length=100)
#     relation = models.CharField(max_length=50)

#     user_phone = models.CharField(max_length=15)
#     parent_phone = models.CharField(max_length=15)

#     photo = models.ImageField(upload_to='users/', null=True, blank=True)

#     created_at = models.DateTimeField(auto_now_add=True)

#     def save(self, *args, **kwargs):
#         if not self.user_id:
#             self.user_id = f"APSRTC-{uuid.uuid4().hex[:8].upper()}"
#         super().save(*args, **kwargs)











class OTP(models.Model):
    phone_number = models.CharField(max_length=15)
    code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()

    def is_expired(self):
        return timezone.now() > self.expires_at

    def __str__(self):
        return f"{self.phone_number} - {self.code}"
