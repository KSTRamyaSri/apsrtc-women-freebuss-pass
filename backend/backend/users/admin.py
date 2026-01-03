
# from django.contrib import admin
# from .models import User, OTP

# @admin.register(User)
# class UserAdmin(admin.ModelAdmin):
#     list_display = ('user_id', 'full_name', 'user_phone', 'parent_phone', 'created_at')
#     search_fields = ('full_name', 'user_phone', 'parent_phone')
#     list_filter = ('created_at',)

# @admin.register(OTP)
# class OTPAdmin(admin.ModelAdmin):
#     list_display = ('phone_number', 'code', 'created_at', 'expires_at', 'is_expired_display')

#     def is_expired_display(self, obj):
#         return obj.is_expired()
#     is_expired_display.boolean = True
#     is_expired_display.short_description = 'Expired?'

from django.contrib import admin
from .models import User, OTP
from transport.models import Route, Bus

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('user_id', 'full_name', 'user_phone', 'parent_phone', 'created_at')
    search_fields = ('full_name', 'user_phone', 'parent_phone')
    list_filter = ('created_at',)

@admin.register(OTP)
class OTPAdmin(admin.ModelAdmin):
    list_display = ('phone_number', 'code', 'created_at', 'expires_at', 'is_expired_display')

    def is_expired_display(self, obj):
        return obj.is_expired()
    is_expired_display.boolean = True
    is_expired_display.short_description = 'Expired?'

@admin.register(Route)
class RouteAdmin(admin.ModelAdmin):
    list_display = ('start_point', 'end_point')
    search_fields = ('start_point', 'end_point')

@admin.register(Bus)
class BusAdmin(admin.ModelAdmin):
    list_display = ('bus_number', 'route')
    search_fields = ('bus_number',)
    list_filter = ('route',)