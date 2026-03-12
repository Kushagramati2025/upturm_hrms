from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Patient, MedicalHistory, Document
from appointments.models import Appointment
from pharmacy.models import Medicine
from prescriptions.models import Prescription
from .models import Patient, MedicalHistory, Document
from .serializers import PatientSerializer, MedicalHistorySerializer, DocumentSerializer

class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all().order_by('-created_at')
    serializer_class = PatientSerializer

class MedicalHistoryViewSet(viewsets.ModelViewSet):
    queryset = MedicalHistory.objects.all().order_by('-created_at')
    serializer_class = MedicalHistorySerializer

class DocumentViewSet(viewsets.ModelViewSet):
    queryset = Document.objects.all().order_by('-created_at')
    serializer_class = DocumentSerializer

@api_view(['GET'])
def dashboard_stats(request):
    return Response({
        'patients': Patient.objects.count(),
        'appointments': Appointment.objects.count(),
        'medicines': Medicine.objects.count(),
        'prescriptions': Prescription.objects.count(),
    })
