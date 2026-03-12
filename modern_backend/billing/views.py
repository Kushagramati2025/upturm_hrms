from rest_framework import viewsets
from .models import Payment, Deposit
from .serializers import PaymentSerializer, DepositSerializer

class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all().order_by('-created_at')
    serializer_class = PaymentSerializer

class DepositViewSet(viewsets.ModelViewSet):
    queryset = Deposit.objects.all().order_by('-created_at')
    serializer_class = DepositSerializer
