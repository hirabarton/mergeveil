import pandas as pd
import random
import os
from datetime import datetime, timedelta

def generate_sample_carbon_black_data():
    """Generate sample Carbon Black data"""
    
    # Sample ISSO names in different formats
    isso_names = [
        "Smith, John", "Johnson, Sarah", "Williams, Michael", "Brown, Jessica",
        "Davis, Robert", "Miller, Jennifer", "Wilson, David", "Moore, Lisa",
        "Taylor, Christopher", "Anderson, Ashley", "Thomas, Matthew", "Jackson, Amanda",
        "White, Daniel", "Harris, Michelle", "Martin, James", "Thompson, Emily"
    ]
    
    # Sample system names
    systems = [
        "ERP-Production", "CRM-Sales", "HR-Portal", "Finance-System",
        "Security-Gateway", "Email-Server", "Database-Main", "Web-Portal",
        "Backup-System", "Network-Monitor", "VPN-Gateway", "File-Server"
    ]
    
    # Sample organizations
    orgs = [
        "IT Department", "Finance", "Human Resources", "Operations",
        "Security", "Marketing", "Sales", "Engineering"
    ]
    
    data = []
    for i in range(100):
        data.append({
            'System_Name': random.choice(systems) + f"-{i:03d}",
            'ISSO_Name': random.choice(isso_names),
            'Last_Scan_Date': (datetime.now() - timedelta(days=random.randint(1, 30))).strftime('%Y-%m-%d'),
            'Vulnerability_Count': random.randint(0, 50),
            'Risk_Score': round(random.uniform(1.0, 10.0), 1),
            'Status': random.choice(['Active', 'Maintenance', 'Offline']),
            'IP_Address': f"192.168.{random.randint(1, 255)}.{random.randint(1, 255)}",
            'Department': random.choice(orgs)
        })
    
    return pd.DataFrame(data)

def generate_sample_org_chart_data():
    """Generate sample organizational chart data"""
    
    # ISSO names in slightly different formats
    isso_names_alt = [
        "John Smith", "Sarah Johnson", "Michael Williams", "Jessica Brown",
        "Robert Davis", "Jennifer Miller", "David Wilson", "Lisa Moore",
        "Christopher Taylor", "Ashley Anderson", "Matthew Thomas", "Amanda Jackson",
        "Daniel White", "Michelle Harris", "James Martin", "Emily Thompson"
    ]
    
    departments = [
        "Information Technology", "Finance Department", "Human Resources", "Operations",
        "Security Division", "Marketing", "Sales Department", "Engineering"
    ]
    
    positions = [
        "Information System Security Officer", "Senior ISSO", "Lead Security Analyst",
        "IT Security Specialist", "Cybersecurity Manager", "Security Administrator"
    ]
    
    data = []
    for i, name in enumerate(isso_names_alt):
        data.append({
            'Employee_ID': f"EMP{1000 + i}",
            'Full_Name': name,
            'Position': random.choice(positions),
            'Department': random.choice(departments),
            'Manager': random.choice(isso_names_alt),
            'Phone': f"(555) {random.randint(100, 999)}-{random.randint(1000, 9999)}",
            'Email': f"{name.lower().replace(' ', '.')}@company.com",
            'Location': random.choice(['Building A', 'Building B', 'Remote', 'Building C']),
            'Hire_Date': (datetime.now() - timedelta(days=random.randint(365, 2000))).strftime('%Y-%m-%d'),
            'Security_Clearance': random.choice(['Public Trust', 'Secret', 'Top Secret', 'None'])
        })
    
    return pd.DataFrame(data)

def generate_sample_system_inventory():
    """Generate sample system inventory data"""
    
    systems = [
        "ERP-Production-001", "CRM-Sales-002", "HR-Portal-003", "Finance-System-004",
        "Security-Gateway-005", "Email-Server-006", "Database-Main-007", "Web-Portal-008"
    ]
    
    data = []
    for i, system in enumerate(systems):
        data.append({
            'System_ID': f"SYS-{i+1:04d}",
            'System_Name': system,
            'Description': f"Description for {system}",
            'Owner': random.choice([
                "Smith, John", "Johnson, Sarah", "Williams, Michael", "Brown, Jessica"
            ]),
            'Criticality': random.choice(['High', 'Medium', 'Low']),
            'Environment': random.choice(['Production', 'Development', 'Testing']),
            'OS_Type': random.choice(['Windows Server 2019', 'Linux RedHat 8', 'Ubuntu 20.04']),
            'Last_Updated': (datetime.now() - timedelta(days=random.randint(1, 90))).strftime('%Y-%m-%d'),
            'Compliance_Status': random.choice(['Compliant', 'Non-Compliant', 'In Review'])
        })
    
    return pd.DataFrame(data)

def create_sample_files():
    """Create sample Excel files for testing"""
    
    # Ensure sample_data directory exists
    os.makedirs('sample_data', exist_ok=True)
    
    # Generate and save Carbon Black data
    cb_data = generate_sample_carbon_black_data()
    cb_data.to_excel('sample_data/carbon_black_data.xlsx', index=False, sheet_name='Carbon Black')
    
    # Generate and save Org Chart data
    org_data = generate_sample_org_chart_data()
    org_data.to_excel('sample_data/org_chart_data.xlsx', index=False, sheet_name='Organization')
    
    # Generate and save System Inventory data
    sys_data = generate_sample_system_inventory()
    sys_data.to_excel('sample_data/system_inventory.xlsx', index=False, sheet_name='Systems')
    
    print("Sample files created successfully!")
    print("\nFiles created:")
    print("- sample_data/carbon_black_data.xlsx (100 records)")
    print("- sample_data/org_chart_data.xlsx (16 records)")
    print("- sample_data/system_inventory.xlsx (8 records)")
    
    print("\nSample mapping scenarios:")
    print("1. Carbon Black 'ISSO_Name' -> Org Chart 'Full_Name' (fuzzy match)")
    print("2. Carbon Black 'System_Name' -> System Inventory 'System_Name' (fuzzy match)")
    print("3. Carbon Black 'Department' -> Org Chart 'Department' (fuzzy match)")

if __name__ == "__main__":
    create_sample_files()