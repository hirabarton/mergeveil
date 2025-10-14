import os
import json

# Create sample_data directory
os.makedirs('sample_data', exist_ok=True)

# Create simple CSV files for testing (can be opened in Excel)
carbon_black_data = """ISSO_Name,System_Name,Department,Last_Scan_Date,Risk_Score
"Smith, John",ERP-Production-001,IT Department,2024-10-01,7.5
"Johnson, Sarah",CRM-Sales-002,Sales Department,2024-10-02,4.2
"Williams, Michael",HR-Portal-003,Human Resources,2024-10-03,8.1
"Brown, Jessica",Finance-System-004,Finance,2024-10-04,5.3
"Davis, Robert",Security-Gateway-005,IT Department,2024-10-05,9.2"""

org_chart_data = """Full_Name,Employee_ID,Position,Department,Email,Phone
John Smith,EMP1001,Information System Security Officer,Information Technology,john.smith@company.com,(555) 123-4567
Sarah Johnson,EMP1002,Security Analyst,Sales Department,sarah.johnson@company.com,(555) 234-5678
Michael Williams,EMP1003,Senior ISSO,Human Resources,michael.williams@company.com,(555) 345-6789
Jessica Brown,EMP1004,IT Security Specialist,Finance Department,jessica.brown@company.com,(555) 456-7890
Robert Davis,EMP1005,Cybersecurity Manager,Information Technology,robert.davis@company.com,(555) 567-8901"""

# Write CSV files
with open('sample_data/carbon_black_data.csv', 'w') as f:
    f.write(carbon_black_data)

with open('sample_data/org_chart_data.csv', 'w') as f:
    f.write(org_chart_data)

print("Sample CSV files created successfully!")
print("Files created:")
print("- sample_data/carbon_black_data.csv")
print("- sample_data/org_chart_data.csv")
print("")
print("These files can be opened in Excel and saved as .xlsx files for testing.")
print("")
print("Sample mapping scenario:")
print("- Carbon Black 'ISSO_Name' -> Org Chart 'Full_Name' (fuzzy match)")
print("- Expected matches: 'Smith, John' -> 'John Smith', etc.")