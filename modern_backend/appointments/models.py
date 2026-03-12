from django.db import models

class Appointment(models.Model):
    patient_id_legacy = models.CharField(max_length=50, blank=True, null=True)
    doctor = models.CharField(max_length=100, blank=True, null=True)
    app_date = models.DateField(blank=True, null=True)
    starttime = models.CharField(max_length=100, blank=True, null=True)
    endtime = models.CharField(max_length=100, blank=True, null=True)
    remark = models.TextField(blank=True, null=True)
    sms_sent = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Appointment on {self.app_date}"
