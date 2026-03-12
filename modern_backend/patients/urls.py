from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PatientViewSet, MedicalHistoryViewSet, DocumentViewSet, dashboard_stats

router = DefaultRouter()
router.register(r'patients', PatientViewSet)
router.register(r'medical-history', MedicalHistoryViewSet)
router.register(r'documents', DocumentViewSet)

urlpatterns = [
    path('stats/', dashboard_stats),
    path('', include(router.urls)),
]
