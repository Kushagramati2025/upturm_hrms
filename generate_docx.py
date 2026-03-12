import docx
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

doc = docx.Document()

# Title
title = doc.add_heading('Upturn Hospital Management System (HMS)', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_paragraph('Upturn HMS is a comprehensive, web-based hospital management solution designed to streamline the administration, clinical operations, and financial management of a healthcare facility. Built originally using PHP and MySQL, the application has now been completely modernized to a decoupled Django + React stack.')

doc.add_heading('🌟 System Modernization Journey', level=1)

doc.add_heading('1. The Old Application', level=2)
doc.add_paragraph('The original Upturn HMS was a monolithic PHP 8 application utilizing a MySQL database (hms). It generated UI dynamically via PHP scripts, blending HTML, CSS, and basic JavaScript. While functional, it suffered from tight coupling, making extensive UI/UX enhancements and modular API extensions difficult to implement.')

doc.add_heading('2. How We Bootstrapped the New Application', level=2)
doc.add_paragraph('To modernize the technical foundation and deliver a premium user experience:')
doc.add_paragraph('New Backend: Bootstrapped a Django project (modern_backend) to provide a robust RESTful API using Django REST Framework. The database was switched to SQLite (for agility and simplicity), with Django ORM handling the data modeling.', style='List Bullet')
doc.add_paragraph('New Frontend: Generated a new React Single Page Application (SPA) inside modern_frontend using Vite. Built distinct stateful functional components, utilizing React Router for navigation, and standardizing CSS for entirely bespoke, premium aesthetics.', style='List Bullet')

doc.add_heading('3. How We Executed the Migration', level=2)
doc.add_paragraph('The migration was completed in multiple calculated phases:')
doc.add_paragraph('Data Migration: Executed a one-time Python script (load_legacy_data.py) to connect directly to the legacy hms MySQL database. It systematically queried the old tables and loaded them into the new Django SQLite database with the new ORM relational mappings, preserving legacy relationships.', style='List Bullet')
doc.add_paragraph('API Construction: Endpoint routers and serializers were developed for the core modules (Patients, Billing, Pharmacy, Services, Appointments) to establish a clear decoupled architecture.', style='List Bullet')
doc.add_paragraph('UI/UX Reimagination: We implemented a premium interface with modern features including glassmorphism, dynamic scrolling, hover micro-animations, structured datatables, and bespoke form components.', style='List Bullet')

doc.add_heading('4. Time Taken', level=2)
doc.add_paragraph('The complete modernization initiative—including backend/API construction, comprehensive data migration, front-end architecture, and bringing a modern, fully responsive premium UI to life—was accomplished rapidly over a timeline of 1 to 2 days.')

doc.add_heading('Current Technology Stack', level=1)
doc.add_paragraph('Backend: Python 3, Django, Django REST Framework', style='List Bullet')
doc.add_paragraph('Frontend: React (Vite.js), JavaScript, HTML, Vanilla CSS', style='List Bullet')
doc.add_paragraph('Database: SQLite (Backend), originally MySQL (Legacy)', style='List Bullet')

doc.add_heading('Key Features and Modules', level=1)
doc.add_paragraph('Based on the application\'s overall structure, the HMS is divided into multiple intuitive modules accessible from the dashboard:')

# Modules
doc.add_heading('1. Patient Management', level=2)
doc.add_paragraph('Registration: Register new patients capturing demographic details, blood group, gender, and contact information.', style='List Bullet')
doc.add_paragraph('Patient Information: Maintain and update comprehensive patient records including medical history.', style='List Bullet')
doc.add_paragraph('Medical History: Log patient conditions, diagnoses, and ongoing health details.', style='List Bullet')

doc.add_heading('2. Appointment Scheduling', level=2)
doc.add_paragraph('Booking: Book appointments for patients with specific doctors.', style='List Bullet')
doc.add_paragraph('Time Slots: Manage appointment start and end times to prevent overlaps.', style='List Bullet')
doc.add_paragraph('Notifications: Built-in fields indicating SMS notification possibilities.', style='List Bullet')

doc.add_heading('3. Pharmacy / Medicine Inventory', level=2)
doc.add_paragraph('Medicine Categorization: Group different types of medicine (e.g., Tablets, Capsules, Vitamins).', style='List Bullet')
doc.add_paragraph('Inventory Management: Add new medicines, define prices, quantities, generic names, and track expiration dates.', style='List Bullet')
doc.add_paragraph('Prescription System: Create and associate patient prescriptions indicating history, prescribed medication, and special notes.', style='List Bullet')

doc.add_heading('4. Billing & Finance', level=2)
doc.add_paragraph('Invoices & Payments: Generate invoices for hospital services. Calculate subtotals, apply discounts, and compute gross totals.', style='List Bullet')
doc.add_paragraph('Deposits: Log patient deposits toward treatments or hospital stays.', style='List Bullet')
doc.add_paragraph('Services Logging: Maintain a roster of Main Services (e.g., ECG, Ambulance, Oxygen) and Sub-Services with associated fees.', style='List Bullet')

doc.add_heading('5. Document Management', level=2)
doc.add_paragraph('File Uploads: Upload and associate patient-related files, lab results, and documents securely within the system.', style='List Bullet')

doc.add_heading('6. Administration & Security', level=2)
doc.add_paragraph('Authentication: Secure login gateway for hospital administrators and staff members.', style='List Bullet')
doc.add_paragraph('Staff Profiles: Maintain user profiles with role-based access. Includes functionalities for changing passwords and managing profile information.', style='List Bullet')

doc.add_heading('How to Run the Application', level=1)

doc.add_heading('1. Launch the Backend', level=2)
doc.add_paragraph('Navigate to the modern_backend directory, install dependencies if needed, and run the server:')
doc.add_paragraph('cd modern_backend\npython manage.py runserver')

doc.add_heading('2. Launch the Frontend', level=2)
doc.add_paragraph('Open a new terminal, navigate to the modern_frontend directory, install packages, and start Vite:')
doc.add_paragraph('cd modern_frontend\nnpm install\nnpm run dev')

doc.add_heading('3. Access the Modern System', level=2)
doc.add_paragraph('Open a web browser and navigate to the local development port generated by Vite (typically http://localhost:5173).')

doc.save('upturn_hms_documentation.docx')
