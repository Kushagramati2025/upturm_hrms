from rest_framework import viewsets
from .models import Category, Medicine
from .serializers import CategorySerializer, MedicineSerializer

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class MedicineViewSet(viewsets.ModelViewSet):
    queryset = Medicine.objects.all().order_by('-created_at')
    serializer_class = MedicineSerializer
