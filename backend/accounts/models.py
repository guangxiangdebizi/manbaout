from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Custom user model extending Django's base user."""

    display_name = models.CharField(max_length=150, blank=True)
    avatar = models.URLField(blank=True)
    status_message = models.CharField(max_length=255, blank=True)
    language = models.CharField(max_length=20, default="zh-Hans")
    timezone = models.CharField(max_length=50, default="Asia/Shanghai")
    google_sub = models.CharField(
        max_length=255,
        unique=True,
        null=True,
        blank=True,
        help_text="Google OAuth subject identifier",
    )

    def __str__(self) -> str:
        return self.display_name or self.username
