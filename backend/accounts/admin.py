from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin

from .models import User


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    """Admin configuration for the custom user model."""

    fieldsets = DjangoUserAdmin.fieldsets + (
        (
            "Profile",
            {
                "fields": (
                    "display_name",
                    "avatar",
                    "status_message",
                    "language",
                    "timezone",
                    "google_sub",
                )
            },
        ),
    )
    list_display = (
        "username",
        "display_name",
        "email",
        "language",
        "timezone",
        "is_active",
    )
    search_fields = ("username", "display_name", "email", "google_sub")
