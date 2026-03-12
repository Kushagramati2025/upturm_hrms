from django.db import models

class Prescription(models.Model):
    date = models.CharField(max_length=50, blank=True, null=True)
    patient_legacy_id = models.CharField(max_length=50, blank=True, null=True)
    history = models.TextField(blank=True, null=True)
    medication = models.TextField(blank=True, null=True)
    note = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Prescription for {self.patient_legacy_id} on {self.date}"
