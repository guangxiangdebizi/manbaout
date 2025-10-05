from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    """Serializer for exposing user profile information."""

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "display_name",
            "avatar",
            "status_message",
            "language",
            "timezone",
            "date_joined",
            "last_login",
        ]
        read_only_fields = ["username", "email", "date_joined", "last_login"]
