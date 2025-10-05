from django.urls import path
from rest_framework.response import Response
from rest_framework.views import APIView


class FeedHealthView(APIView):
    """Simple health check endpoint for the feed service."""

    def get(self, request):
        return Response({"status": "ok"})


urlpatterns = [
    path("health/", FeedHealthView.as_view(), name="feed-health"),
]
