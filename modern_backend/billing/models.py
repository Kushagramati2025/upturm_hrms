from django.db import models

class Payment(models.Model):
    invoice_number = models.CharField(max_length=100, blank=True, null=True)
    patient_legacy_id = models.CharField(max_length=50, blank=True, null=True)
    doctor = models.CharField(max_length=100, blank=True, null=True)
    subtotal = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    discount = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    gross_total = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    amount_received = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    deposit_amount = models.CharField(max_length=100, blank=True, null=True)
    date = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Invoice {self.invoice_number} for Patient {self.patient_legacy_id}"

class Deposit(models.Model):
    patient_legacy_id = models.CharField(max_length=50, blank=True, null=True)
    invoice_number = models.CharField(max_length=100, blank=True, null=True)
    deposit_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    date = models.CharField(max_length=50, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Deposit {self.deposit_amount} for Patient {self.patient_legacy_id}"
