from django.db import models

class Patient(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    address = models.TextField()
    phone = models.CharField(max_length=15)
    gender = models.CharField(max_length=10)
    birthdate = models.DateField()
    bloodgroup = models.CharField(max_length=5)
    status = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class MedicalHistory(models.Model):
    date = models.CharField(max_length=50, blank=True, null=True)
    patient_legacy_id = models.CharField(max_length=50, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Document(models.Model):
    doc_date = models.CharField(max_length=50, blank=True, null=True)
    patient_legacy_id = models.CharField(max_length=50, blank=True, null=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    file_name = models.CharField(max_length=150, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
