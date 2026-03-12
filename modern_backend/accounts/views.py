from rest_framework import viewsets
from .models import AdminProfile
from .serializers import AdminProfileSerializer

class AdminProfileViewSet(viewsets.ModelViewSet):
    queryset = AdminProfile.objects.all().order_by('-created_at')
    serializer_class = AdminProfileSerializer
