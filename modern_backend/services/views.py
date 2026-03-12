from rest_framework import viewsets
from .models import MainService, SubService
from .serializers import MainServiceSerializer, SubServiceSerializer

class MainServiceViewSet(viewsets.ModelViewSet):
    queryset = MainService.objects.all().order_by('-created_at')
    serializer_class = MainServiceSerializer

class SubServiceViewSet(viewsets.ModelViewSet):
    queryset = SubService.objects.all().order_by('-created_at')
    serializer_class = SubServiceSerializer
