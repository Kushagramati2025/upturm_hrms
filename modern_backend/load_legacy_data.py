import os
import django
import re
import csv
from io import StringIO
import sys

sys.path.append(r'd:\app_m\upturn_hms\modern_backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from patients.models import Patient, MedicalHistory, Document
from appointments.models import Appointment
from pharmacy.models import Category, Medicine
from billing.models import Payment, Deposit
from prescriptions.models import Prescription
from services.models import MainService, SubService
from accounts.models import AdminProfile
from services.models import MainService, SubService

sql_file = r'd:\app_m\upturn_hms\database\hms.sql'
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

def parse_values(values_str):
    rows = []
    lines = values_str.strip().split('),')
    for line in lines:
        line = line.strip().strip('()')
        if not line:
            continue
        reader = csv.reader(StringIO(line), quotechar="'", escapechar="\\", skipinitialspace=True)
        cols = list(reader)[0]
        rows.append(cols)
    return rows

print("Extracting from patientregister...")
match = re.search(r"INSERT INTO `patientregister` .*? VALUES\n(.*?);", content, re.DOTALL)
if match:
    rows = parse_values(match.group(1))
    for cols in rows:
        name = cols[2].strip()
        email = cols[3].strip()
        address = cols[5].strip()
        phone = cols[6].strip()
        gender = cols[7].strip()
        birthdate = cols[8].strip()
        bloodgroup = cols[9].strip()
        status = True if cols[11].strip() == '1' else False
        Patient.objects.update_or_create(
            email=email,
            defaults={'name': name, 'address': address, 'phone': phone, 'gender': gender, 'birthdate': birthdate, 'bloodgroup': bloodgroup, 'status': status}
        )

print("Extracting from patientinfo...")
match2 = re.search(r"INSERT INTO `patientinfo` .*? VALUES\n(.*?);", content, re.DOTALL)
if match2:
    rows = parse_values(match2.group(1))
    for cols in rows:
        name = f"{cols[3].strip()} {cols[5].strip()}".strip()
        gender = cols[6].strip()
        bloodgroup = cols[7].strip().replace(' ', '')
        birthdate = cols[8].strip()
        phone = cols[9].strip()
        address = cols[10].strip()
        email = cols[11].strip()
        status = True if cols[13].strip() == '1' else False
        Patient.objects.update_or_create(
            email=email,
            defaults={'name': name, 'address': address, 'phone': phone, 'gender': gender, 'birthdate': birthdate, 'bloodgroup': bloodgroup, 'status': status}
        )

print("Extracting from addmedicalhistory...")
match_hist = re.search(r"INSERT INTO `addmedicalhistory` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_hist:
    rows = parse_values(match_hist.group(1))
    for cols in rows:
        MedicalHistory.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'date': cols[1].strip(),
                'patient_legacy_id': cols[2].strip(),
                'description': cols[3].strip()
            }
        )

print("Extracting from addfiles...")
match_file = re.search(r"INSERT INTO `addfiles` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_file:
    rows = parse_values(match_file.group(1))
    for cols in rows:
        Document.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'doc_date': cols[1].strip(),
                'patient_legacy_id': cols[2].strip(),
                'title': cols[3].strip(),
                'file_name': cols[4].strip()
            }
        )

print("Extracting from addappointment...")
match3 = re.search(r"INSERT INTO `addappointment` .*? VALUES\n(.*?);", content, re.DOTALL)
if match3:
    rows = parse_values(match3.group(1))
    for cols in rows:
        app_date = cols[3].strip()
        if not app_date:
             app_date = None
        Appointment.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'patient_id_legacy': cols[1].strip(),
                'doctor': cols[2].strip(),
                'app_date': app_date,
                'starttime': cols[4].strip(),
                'endtime': cols[5].strip(),
                'remark': cols[6].strip(),
                'sms_sent': True if cols[7].strip() == '1' else False,
            }
        )

print("Extracting from medicinecategory...")
match_cat = re.search(r"INSERT INTO `medicinecategory` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_cat:
    rows = parse_values(match_cat.group(1))
    for cols in rows:
        Category.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'name': cols[1].strip(),
                'description': cols[2].strip()
            }
        )

print("Extracting from addnewmedicine...")
match_med = re.search(r"INSERT INTO `addnewmedicine` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_med:
    rows = parse_values(match_med.group(1))
    for cols in rows:
        Medicine.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'name': cols[1].strip(),
                'category': cols[2].strip(),
                'price': float(cols[3].strip()),
                'quantity': int(cols[4].strip()),
                'generic_name': cols[5].strip(),
                'company': cols[6].strip(),
                'effects': cols[7].strip(),
                'expire_date': cols[8].strip(),
            }
        )

print("Extracting from addpayment...")
match_pay = re.search(r"INSERT INTO `addpayment` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_pay:
    rows = parse_values(match_pay.group(1))
    for cols in rows:
        Payment.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'invoice_number': cols[1].strip(),
                'patient_legacy_id': cols[2].strip(),
                'doctor': cols[3].strip(),
                'subtotal': float(cols[5].strip() or 0),
                'discount': float(cols[6].strip() or 0),
                'gross_total': float(cols[7].strip() or 0),
                'amount_received': float(cols[8].strip() or 0),
                'deposit_amount': cols[9].strip(),
                'date': cols[10].strip(),
            }
        )

print("Extracting from addnewpres...")
match_pres = re.search(r"INSERT INTO `addnewpres` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_pres:
    rows = parse_values(match_pres.group(1))
    for cols in rows:
        Prescription.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'date': cols[1].strip(),
                'patient_legacy_id': cols[2].strip(),
                'history': cols[3].strip(),
                'medication': cols[4].strip(),
                'note': cols[5].strip()
            }
        )

print("Extracting from mainservices...")
match_mser = re.search(r"INSERT INTO `mainservices` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_mser:
    rows = parse_values(match_mser.group(1))
    for cols in rows:
        MainService.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'name': cols[1].strip()
            }
        )

print("Extracting from subservices...")
match_sser = re.search(r"INSERT INTO `subservices` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_sser:
    rows = parse_values(match_sser.group(1))
    for cols in rows:
        SubService.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'main_service_legacy_id': cols[1].strip(),
                'name': cols[2].strip(),
                'fee': float(cols[3].strip() or 0)
            }
        )

print("Extracting from adddeposit...")
match_dep = re.search(r"INSERT INTO `adddeposit` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_dep:
    rows = parse_values(match_dep.group(1))
    for cols in rows:
        Deposit.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'patient_legacy_id': cols[1].strip(),
                'invoice_number': cols[2].strip(),
                'deposit_amount': float(cols[3].strip() or 0),
                'date': cols[4].strip()
            }
        )

print("Extracting from login + profile...")
match_log = re.search(r"INSERT INTO `login` .*? VALUES\n(.*?);", content, re.DOTALL)
if match_log:
    rows = parse_values(match_log.group(1))
    for cols in rows:
        AdminProfile.objects.update_or_create(
            id=int(cols[0].strip()),
            defaults={
                'profile_pic': cols[1].strip(),
                'first_name': cols[2].strip(),
                'last_name': cols[3].strip(),
                'username': cols[4].strip(),
                'password_hash': cols[5].strip()
            }
        )

print(f"Migration completed fully!!")
print(f"Patients: {Patient.objects.count()}")
print(f"Appointments: {Appointment.objects.count()}")
print(f"Medicines: {Medicine.objects.count()}")
print(f"Prescriptions: {Prescription.objects.count()}")
print(f"Main Services: {MainService.objects.count()}")
print(f"Sub Services: {SubService.objects.count()}")
print(f"Deposits: {Deposit.objects.count()}")
print(f"Profiles: {AdminProfile.objects.count()}")
