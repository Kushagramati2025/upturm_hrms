import os
import sys
import django
import random
from datetime import datetime, timedelta

sys.path.append(r'd:\app_m\upturn_hms\modern_backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from patients.models import Patient, MedicalHistory
from appointments.models import Appointment
from pharmacy.models import Category, Medicine
from billing.models import Payment
from prescriptions.models import Prescription
from services.models import MainService, SubService

def generate_data():
    print("Generating Dummy Data...")

    # Patients
    first_names = ["John", "Jane", "Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace", "Hank"]
    last_names = ["Smith", "Johnson", "Williams", "Jones", "Brown", "Davis", "Miller", "Wilson", "Moore", "Taylor"]
    blood_groups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
    
    patients = []
    print("Creating 20 Patients...")
    for i in range(20):
        name = f"{random.choice(first_names)} {random.choice(last_names)}"
        email = f"patient_{random.randint(1000,9999)}@example.com"
        phone = f"555-{random.randint(100,999)}-{random.randint(1000,9999)}"
        gender = random.choice(["Male", "Female", "Other"])
        bloodgroup = random.choice(blood_groups)
        p = Patient.objects.create(
            name=name,
            email=email,
            phone=phone,
            address=f"{random.randint(100, 9999)} Main St, Cityville",
            gender=gender,
            birthdate=f"19{random.randint(60, 99)}-0{random.randint(1,9)}-1{random.randint(0,9)}",
            bloodgroup=bloodgroup,
            status=True
        )
        patients.append(p)
    
    # Categories
    print("Creating Categories & Medicines...")
    cat1, _ = Category.objects.get_or_create(name="Antibiotics", description="Drugs to treat infections")
    cat2, _ = Category.objects.get_or_create(name="Painkillers", description="Relieve pain")
    cat3, _ = Category.objects.get_or_create(name="Vitamins", description="Dietary supplements")

    medicines = [
        ("Amoxicillin", cat1, 15.50), ("Penicillin", cat1, 10.00), ("Ciprofloxacin", cat1, 25.00),
        ("Paracetamol", cat2, 5.00), ("Ibuprofen", cat2, 8.50), ("Aspirin", cat2, 4.00),
        ("Vitamin C", cat3, 12.00), ("Multivitamin", cat3, 22.00), ("Vitamin D3", cat3, 18.00)
    ]
    
    for med in medicines:
        Medicine.objects.create(
            name=med[0],
            category=med[1].name,
            price=med[2],
            quantity=random.randint(10, 200),
            generic_name=med[0] + " Generic",
            company="PharmaCorp",
            expire_date="2027-12-31"
        )
        
    # Main and Sub Services
    print("Creating Services...")
    ms1, _ = MainService.objects.get_or_create(name="Consultation")
    ms2, _ = MainService.objects.get_or_create(name="Laboratory Tests")
    
    SubService.objects.create(main_service_legacy_id=str(ms1.id), name="General Checkup", fee=50.00)
    SubService.objects.create(main_service_legacy_id=str(ms1.id), name="Specialist Consultation", fee=150.00)
    SubService.objects.create(main_service_legacy_id=str(ms2.id), name="Blood Test", fee=30.00)
    SubService.objects.create(main_service_legacy_id=str(ms2.id), name="X-Ray", fee=80.00)

    # Appointments
    print("Creating 50 Appointments...")
    doctors = ["Dr. Smith", "Dr. Adams", "Dr. Johnson", "Dr. Lee"]
    for i in range(50):
        app_date = datetime.now() + timedelta(days=random.randint(-10, 30))
        patient = random.choice(patients)
        Appointment.objects.create(
            patient_id_legacy=str(patient.id),
            doctor=random.choice(doctors),
            app_date=app_date.strftime("%Y-%m-%d"),
            starttime=f"{random.randint(9, 16)}:00",
            endtime=f"{random.randint(10, 17)}:00",
            remark="Routine checkup" if random.choice([True, False]) else "Follow-up",
            sms_sent=random.choice([True, False])
        )

    # Medical History & Prescriptions
    print("Creating Histories & Prescriptions...")
    for p in patients:
        MedicalHistory.objects.create(
            patient_legacy_id=str(p.id),
            date=datetime.now().strftime("%Y-%m-%d"),
            description="Patient reported feeling well. No known allergies."
        )
        
        if random.choice([True, False]):
            Prescription.objects.create(
                patient_legacy_id=str(p.id),
                date=datetime.now().strftime("%Y-%m-%d"),
                history="Fever and cough",
                medication="Paracetamol, Amoxicillin",
                note="Take 2 times a day after meals."
            )
            
            # Payment for this prescription
            Payment.objects.create(
                invoice_number=f"INV-{random.randint(10000, 99999)}",
                patient_legacy_id=str(p.id),
                doctor=random.choice(doctors),
                subtotal=100.00,
                discount=10.00,
                gross_total=90.00,
                amount_received=90.00,
                deposit_amount="90",
                date=datetime.now().strftime("%Y-%m-%d")
            )

    print("Dummy data successfully generated!")

if __name__ == "__main__":
    generate_data()
