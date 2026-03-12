from rest_framework import serializers
from .models import MainService, SubService

class MainServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = MainService
        fields = '__all__'

class SubServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubService
        fields = '__all__'
