from django.urls import path
from rest_framework.response import Response
from rest_framework.views import APIView


class ContactsHealthView(APIView):
    """Simple health check endpoint for the contacts service."""

    def get(self, request):
        return Response({"status": "ok"})


urlpatterns = [
    path("health/", ContactsHealthView.as_view(), name="contacts-health"),
]
