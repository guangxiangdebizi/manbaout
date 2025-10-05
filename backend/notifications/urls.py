from django.urls import path
from rest_framework.response import Response
from rest_framework.views import APIView


class NotificationsHealthView(APIView):
    """Simple health check endpoint for the notifications service."""

    def get(self, request):
        return Response({"status": "ok"})


urlpatterns = [
    path("health/", NotificationsHealthView.as_view(), name="notifications-health"),
]
