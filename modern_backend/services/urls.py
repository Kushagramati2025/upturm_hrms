from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MainServiceViewSet, SubServiceViewSet

router = DefaultRouter()
router.register(r'main-services', MainServiceViewSet)
router.register(r'sub-services', SubServiceViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
