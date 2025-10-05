from django.urls import path
from rest_framework.response import Response
from rest_framework.views import APIView


class ConversationsHealthView(APIView):
    """Simple health check endpoint for the conversations service."""

    def get(self, request):
        return Response({"status": "ok"})


urlpatterns = [
    path("health/", ConversationsHealthView.as_view(), name="conversations-health"),
]
