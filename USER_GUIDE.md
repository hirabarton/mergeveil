# Mergeveil User Guide 📊

Welcome to Mergeveil! This guide will walk you through using the application to merge Excel files with intelligent fuzzy matching.

## 🚀 Getting Started

Mergeveil helps you combine multiple Excel files by intelligently matching similar data across different columns. Perfect for merging organizational charts, system data, and other business information.

**Why Mergeveil?** Mergeveil isn't just for "joining spreadsheets" — it's for turning messy, mismatched Excel data into structured, unified datasets, without writing formulas or code.

> 🎯 **Transform Data Chaos into Clarity — Your Data, Perfectly Aligned.**

---

## 📋 Step-by-Step Instructions

### Step 1: Upload Your Files 📤

1. **Navigate to the Upload Page**
   - You'll see the message: "Drag, drop, and shine—aligned by design"

2. **Add Your Excel Files**
   - **Drag & Drop**: Simply drag your Excel files (.xlsx, .xls, .csv) into the upload area
   - **Click to Browse**: Click the upload area to select files from your computer
   - **Multiple Files**: You can upload multiple files at once

3. **File Requirements**
   - Supported formats: `.xlsx`, `.xls`, `.csv`
   - Maximum file size: 50MB per file
   - At least 2 files needed for merging

4. **Preview Your Data**
   - After upload, you'll see:
     - File names and row counts
     - Column headers detected
     - Preview of the first few rows

### Step 2: Configure Column Mapping 🔗

1. **Automatic Suggestions**
   - Mergeveil automatically analyzes your files
   - Suggests potential column matches based on:
     - Similar column names
     - Common patterns (names, IDs, departments)

2. **Create Mapping Rules**
   - **Add Rule**: Click "Add Rule" to create a new mapping
   - **Source File**: Select which file contains the data to match FROM
   - **Source Column**: Choose the column to use as the matching key
   - **Target File**: Select which file to enrich with additional data
   - **Target Column**: Choose the column to match AGAINST

3. **Match Types**
   - **Fuzzy Match** (Recommended): Handles variations like:
     - "Smith, John" ↔ "John Smith"
     - "IT Department" ↔ "Information Technology"
     - Minor spelling differences
   - **Exact Match**: Requires perfect string matches
   - **Custom Mapping**: Define specific value mappings

4. **Adjust Fuzzy Threshold**
   - Slider from 50% (loose matching) to 100% (strict matching)
   - **80%** is recommended for most use cases
   - Higher values = more strict matching
   - Lower values = more flexible matching

5. **Preview Matches**
   - See sample data from both columns before merging
   - Verify that your mapping makes sense

### Step 3: Review Results & Download 📊

1. **Merge Processing**
   - Click "Continue to Merge" to start the process
   - Mergeveil will:
     - Apply fuzzy matching algorithms
     - Combine data from all files
     - Generate match confidence scores

2. **Review Analytics**
   - **Match Rate**: Percentage of records successfully matched
   - **Total Records**: Combined number of rows
   - **Coverage Statistics**: How much data was enriched
   - **Column Statistics**: Completeness of each field

3. **Preview Merged Data**
   - See the first 10 rows of your merged dataset
   - Review match confidence scores
   - Identify any potential issues

4. **Download Your Results**
   - **Excel Format**: Formatted .xlsx file with proper headers
   - **CSV Format**: Plain text for maximum compatibility
   - **File includes**: All matched records with enriched data

---

## 🧭 Practical Business Use Cases

Mergeveil solves real-world business challenges where data from different systems needs to be combined, but inconsistent formatting makes traditional joins impossible. Here are proven scenarios where fuzzy matching delivers immediate value:

<details>
<summary><strong>🏢 1. Departmental Data Alignment</strong></summary>

**The Challenge:**
HR maintains an employee directory with formal names ("Smith, John"), while IT has system activity logs with casual formats ("John Smith"). Departments and titles vary between systems.

**Mergeveil Solution:**
- **File 1:** `hr_directory.xlsx` (Employee names, departments, roles)
- **File 2:** `it_activity_logs.xlsx` (System access, user activity)
- **Fuzzy Match:** Employee names across both systems
- **Result:** IT logs enriched with HR data (roles, departments, managers)

**Business Value:**
- ✅ **Security Audits:** Cross-reference system access with job roles
- ✅ **Compliance:** Identify orphan accounts or unauthorized access
- ✅ **Onboarding/Offboarding:** Ensure system access aligns with HR status
- ✅ **Reporting:** Generate role-based activity reports

**Time Saved:** 4-6 hours per audit cycle vs manual lookups

</details>

<details>
<summary><strong>📈 2. Sales Leads Enrichment</strong></summary>

**The Challenge:**
Marketing generates leads from campaigns with company names like "IBM Corp." while Sales maintains customer data with variations like "International Business Machines" or "IBM Inc."

**Mergeveil Solution:**
- **File 1:** `marketing_leads.xlsx` (Lead companies, contact info)
- **File 2:** `customer_master.xlsx` (Account IDs, owners, history)
- **Fuzzy Match:** Company names with 75% threshold
- **Result:** Leads enriched with existing account relationships

**Business Value:**
- ✅ **Eliminate Duplicate Outreach:** Prevent contacting existing customers as new leads
- ✅ **Proper Routing:** Assign leads to correct account managers
- ✅ **Pipeline Accuracy:** Clean lead data improves forecasting
- ✅ **Customer Experience:** Coordinated messaging across teams

**ROI Impact:** 25-30% improvement in lead conversion rates

</details>

<details>
<summary><strong>🧮 3. Financial Reconciliation</strong></summary>

**The Challenge:**
Vendor invoices contain inconsistent company names ("ABC Corp", "ABC Corporation", "A.B.C. Corp") while Procurement maintains standardized vendor master data with official IDs.

**Mergeveil Solution:**
- **File 1:** `vendor_invoices.xlsx` (Invoice amounts, vendor names)
- **File 2:** `vendor_master.xlsx` (Vendor IDs, payment terms, contacts)
- **Fuzzy Match:** Vendor names to link invoices with master records
- **Result:** Invoices automatically linked to vendor IDs and payment terms

**Business Value:**
- ✅ **Faster Reconciliation:** Automated vendor matching vs manual lookup
- ✅ **Reduced Errors:** Eliminate manual matching mistakes
- ✅ **Audit Trail:** Clear linkage between invoices and vendor masters
- ✅ **Cash Flow:** Proper payment terms applied automatically

**Efficiency Gain:** 60-70% reduction in reconciliation time

</details>

<details>
<summary><strong>🌐 4. Multi-System Integration Without APIs</strong></summary>

**The Challenge:**
Legacy systems export data as Excel files with no direct integration capabilities. Manual consolidation is time-consuming and error-prone.

**Mergeveil Solution:**
- **File 1:** `crm_export.xlsx` (Customer data from CRM system)
- **File 2:** `erp_export.xlsx` (Order data from ERP system)
- **File 3:** `support_tickets.xlsx` (Service data from help desk)
- **Fuzzy Match:** Customer names/IDs across all three systems
- **Result:** Unified customer view with sales, orders, and service history

**Business Value:**
- ✅ **360° Customer View:** Complete customer profile without expensive integration
- ✅ **Executive Reporting:** Cross-system analytics and dashboards
- ✅ **Process Efficiency:** Reduce manual data gathering for reports
- ✅ **Data Quality:** Identify and resolve data inconsistencies

**Cost Avoidance:** $50K-$200K vs custom integration project

</details>

<details>
<summary><strong>🧠 5. Research & Data Cleaning</strong></summary>

**The Challenge:**
Research teams receive survey responses, demographic data, and behavioral data from different sources. Participant identifiers and column names are inconsistent across datasets.

**Mergeveil Solution:**
- **File 1:** `survey_responses.xlsx` (Survey answers with participant IDs)
- **File 2:** `demographics.xlsx` (Age, location, background data)
- **File 3:** `behavioral_data.xlsx` (Usage patterns, preferences)
- **Fuzzy Match:** Participant names/IDs with flexible matching
- **Result:** Comprehensive research dataset ready for analysis

**Business Value:**
- ✅ **Research Velocity:** Faster time to insights vs manual joining
- ✅ **Data Quality:** Automated matching reduces human error
- ✅ **Reproducibility:** Save mapping templates for similar studies
- ✅ **Scalability:** Handle larger datasets without additional manual effort

**Research Acceleration:** 3-5x faster data preparation

</details>

<details>
<summary><strong>🧰 6. Vendor/Partner List Consolidation</strong></summary>

**The Challenge:**
Multiple business units maintain separate vendor lists with different naming conventions, sometimes in different languages. Procurement needs a unified master list for better negotiation and compliance.

**Mergeveil Solution:**
- **File 1:** `na_vendors.xlsx` (North America vendor list)
- **File 2:** `eu_partners.xlsx` (European partner directory)  
- **File 3:** `asia_suppliers.xlsx` (Asian supplier database)
- **Fuzzy Match:** Company names across regions and languages
- **Result:** Master vendor list with consolidated contact info and capabilities

**Business Value:**
- ✅ **Procurement Power:** Identify duplicate vendors for better negotiation
- ✅ **Compliance:** Unified vendor screening and management
- ✅ **Cost Optimization:** Eliminate redundant vendor relationships
- ✅ **Global Visibility:** Complete supplier ecosystem view

**Procurement Savings:** 10-15% through consolidated vendor management

</details>

<details>
<summary><strong>🛡️ 7. Security & Compliance (ISSO Use Case)</strong></summary>

**The Challenge:**
Information System Security Officers (ISSOs) need to correlate security events from system logs with employee data from HR systems. Names and identifiers are formatted differently across security and business systems.

**Mergeveil Solution:**
- **File 1:** `carbon_black_alerts.xlsx` (Security events with ISSO names)
- **File 2:** `employee_directory.xlsx` (HR data with full names, departments)
- **File 3:** `system_access_log.xlsx` (Login attempts, system usage)
- **Fuzzy Match:** Employee identifiers across security and HR systems
- **Result:** Security events enriched with employee context

**Business Value:**
- ✅ **Threat Investigation:** Rapid correlation of security events with employee profiles
- ✅ **Insider Threat Detection:** Identify unusual activity patterns by role
- ✅ **Compliance Reporting:** Generate role-based security reports for auditors
- ✅ **Incident Response:** Faster identification of affected personnel

**Security Impact:** 50-75% faster security incident investigation

</details>

### 🎯 Why Choose Mergeveil Over Manual Methods?

| **Challenge** | **Manual Excel VLOOKUPs** | **Mergeveil Solution** |
|---------------|----------------------------|-------------------------|
| **Name Variations** | Requires exact matches | Handles "John Smith" ↔ "Smith, John" |
| **Time Investment** | 2-4 hours per merge | 5-10 minutes automated |
| **Error Rate** | 5-15% human errors | <1% with confidence scoring |
| **Scalability** | Gets harder with more files | Handles 2-10 files equally well |
| **Reproducibility** | Manual process each time | Save templates for reuse |
| **Complex Matching** | Limited fuzzy logic | Advanced algorithms built-in |

---

## ✨ Tips for Best Results

### 📝 Data Preparation
- **Clean your data** before upload (remove extra spaces, standardize formats)
- **Use descriptive column headers** (e.g., "Employee_Name" vs "Col1")
- **Include unique identifiers** when possible (employee IDs, system codes)

### 🎛️ Matching Settings
- **Start with 80% fuzzy threshold** and adjust based on results
- **Use exact matching** for IDs, codes, or standardized data
- **Test with a small dataset** first to verify your mapping rules

### 🔍 Troubleshooting
- **Low match rate?** Try lowering the fuzzy threshold
- **Too many false matches?** Increase the fuzzy threshold
- **Missing matches?** Check for extra spaces or different formatting
- **Wrong mappings?** Verify you selected the correct source/target columns

### 💾 Save Mapping Templates
- Save successful mapping configurations for reuse
- Great for regular data processing workflows
- Templates can be shared across similar datasets

---

## 🛠️ Technical Requirements

### Browser Support
- **Chrome** (Recommended)
- **Firefox**
- **Edge**
- **Safari**

### File Limitations
- **Maximum file size**: 50MB per file
- **Supported formats**: Excel (.xlsx, .xls), CSV (.csv)
- **Encoding**: UTF-8 recommended for special characters

### Performance Notes
- **Processing time** depends on file size and complexity
- **Large files** (1000+ rows) may take 30-60 seconds to process
- **Multiple mapping rules** increase processing time

---

## 📞 Support & Troubleshooting

### Common Issues

**"Failed to analyze columns"**
- Check internet connection
- Verify files are valid Excel/CSV format
- Try refreshing the page

**"No matches found"**
- Lower the fuzzy threshold
- Check column data for consistency
- Verify you selected the right columns

**Application not loading**
- Clear browser cache
- Check that both frontend and backend are running
- Verify URLs: Frontend (localhost:3000), Backend (localhost:8004)

### Need Help?
- Review this guide again
- Check file formats and data quality
- Try with smaller test files first
- Verify your mapping configuration

---

## ❓ Frequently Asked Questions (FAQ)

### 🧭 **General Usage**

**❓ How many files can I upload and merge at once?**
- Mergeveil supports merging **2-10 files** in a single operation
- Each file must be under 50MB
- Processing time increases with more files

**❓ Is there a limit on the number of columns per file?**
- **No hard limit** on columns per file
- Performance may slow with **100+ columns**
- All columns are preserved in the output unless filtered

**❓ Does Mergeveil automatically detect which columns to match, or do I need to set it manually?**
- **Automatic suggestions** are provided based on:
  - Similar column names (e.g., "Name" matches "Full_Name")
  - Common patterns (employee, organization, system identifiers)
- **Manual configuration** is required to confirm or modify suggestions
- You have full control over all mapping rules

**❓ What happens if files have no headers or different header formats?**
- Files **without headers**: Mergeveil will use generic names (Column1, Column2, etc.)
- **Different formats**: You can map any column to any other column regardless of naming
- **Recommendation**: Add descriptive headers before upload for best results

**❓ Can I join more than two files in one merge operation (e.g., 3+ datasets)?**
- **Yes!** Mergeveil supports **multi-file joins**
- Create multiple mapping rules between different file pairs
- Example: File A → File B, File A → File C, File B → File C
- Results in a unified dataset with data from all sources

**❓ Can I join files with different encodings (e.g., UTF-8 vs ANSI)?**
- **UTF-8 is recommended** for best compatibility
- Most modern Excel files use UTF-8 by default
- **Special characters** (accents, symbols) work best with UTF-8
- If encoding issues occur, save files as UTF-8 before upload

---

### 🔗 **Column Mapping / Matching**

**❓ How are duplicate column names handled across files?**
- Duplicate column names are **automatically renamed** with suffixes
- Example: "Name" becomes "Name_File1", "Name_File2"
- You can see the final column names in the preview
- **Original data is preserved** with clear source identification

**❓ Can I map one source column to multiple target columns (or vice versa)?**
- **One-to-many mapping**: One source column can match multiple target columns
- **Many-to-one mapping**: Multiple source columns can enrich one target
- **Use case**: Match "Employee_ID" to both "EMP_ID" and "User_ID" columns
- Each mapping rule is independent and flexible

**❓ How are unmatched records handled—are they dropped, flagged, or kept?**
- **Unmatched records are kept** in the final output
- **Flagged with indicators**: Empty cells for missing data
- **Match confidence scores** show matching quality
- **Analytics section** reports unmatched count and percentage

**❓ Can I match multiple columns at once to improve accuracy (e.g., First + Last Name)?**
- **Currently single-column matching** per rule
- **Workaround**: Concatenate columns in Excel before upload
- **Future enhancement**: Multi-column composite matching planned
- **Best practice**: Use the most unique identifier available

**❓ Does fuzzy matching support case insensitivity, special characters, or diacritics?**
- **Case insensitive**: "SMITH" matches "smith" 
- **Special characters**: Handles punctuation (periods, commas, hyphens)
- **Diacritics**: Limited support (é, ñ, ü may not match perfectly)
- **Recommendation**: Normalize special characters before upload for best results

**❓ Which fuzzy matching algorithm is used (e.g., Levenshtein, Jaro-Winkler)?**
- **RapidFuzz library** with multiple algorithms:
  - **Token Sort Ratio**: Handles word order ("John Smith" vs "Smith, John")
  - **Token Set Ratio**: Handles partial matches and extra words
  - **Simple Ratio**: Basic character-by-character comparison
- **Automatic selection** of best algorithm based on data patterns
- **Threshold controls** overall matching strictness

---

### 📊 **Output & Download**

**❓ Does the merged file include only matched rows, or all rows with indicators?**
- **All rows are included** from all source files
- **Matched rows**: Complete data from both/all sources
- **Unmatched rows**: Partial data with empty cells for missing matches
- **Match indicators**: Confidence scores show match quality

**❓ Can I choose which columns to include in the final output?**
- **Currently all columns** are included in output
- **Column filtering**: Not yet available in current version
- **Workaround**: Use Excel to hide/delete unwanted columns after download
- **Future feature**: Column selection planned for next version

**❓ Are unmatched rows stored in a separate sheet/file for review?**
- **Single sheet output** with all data combined
- **Unmatched rows** are clearly identifiable by empty cells
- **Analytics report** shows unmatched count and percentage
- **Future enhancement**: Separate unmatched records report planned

**❓ Are match confidence scores included in the exported file?**
- **Yes!** Match confidence scores are included as a new column
- **Values**: 0.0 to 1.0 (0% to 100% confidence)
- **Interpretation**: Higher scores indicate better matches
- **Use**: Filter or sort by confidence to review questionable matches

---

### ⚡ **Performance & Limits**

**❓ What's the maximum recommended dataset size (rows & columns) before performance degrades?**
- **Optimal performance**: Up to 5,000 rows per file
- **Acceptable performance**: Up to 20,000 rows (may take 2-3 minutes)
- **Column limit**: 100+ columns supported but slower processing
- **File size**: 50MB maximum per file
- **Total processing**: Depends on number of files and mapping complexity

**❓ Does the browser tab need to stay open during processing?**
- **Yes**, keep the browser tab **active and open**
- **Background processing**: Limited by browser restrictions
- **Processing indicators**: Progress bars show current status
- **Recommendation**: Don't switch tabs during large file processing

**❓ Can I cancel a merge in progress?**
- **Currently no cancel option** once processing starts
- **Browser refresh**: Will stop processing but lose progress
- **Future feature**: Cancel/pause functionality planned
- **Workaround**: Start with smaller test files to verify mapping first

---

### 💾 **Persistence & Templates**

**❓ Where are saved mapping templates stored? (Local storage vs. cloud)**
- **Server-side storage**: Templates saved on the backend server
- **Session persistence**: Available across browser sessions
- **Local access**: Templates tied to your server instance
- **No cloud sync**: Currently local server storage only

**❓ Can I export/import mapping templates between machines or users?**
- **Currently no export/import** of templates
- **Server-specific**: Templates stored on local server only
- **Workaround**: Document mapping rules manually for sharing
- **Future feature**: Template export/import planned for team collaboration

---

### 🧠 **Advanced / Edge Cases**

**❓ Does Mergeveil support many-to-one or one-to-many relationships?**
- **One-to-many**: ✅ One source record can match multiple target records
- **Many-to-one**: ✅ Multiple source records can match one target record
- **Result**: Cartesian product (all valid combinations included)
- **Example**: One employee matches multiple system accounts

**❓ What happens if multiple fuzzy matches are found for the same record?**
- **Best match selection**: Highest confidence score wins
- **Tie breaking**: First match found is used
- **Multiple results**: Other potential matches are not included
- **Recommendation**: Adjust fuzzy threshold to reduce ambiguous matches

**❓ Can I prioritize certain columns or rules over others when conflicts occur?**
- **Rule order matters**: First matching rule takes precedence
- **Manual prioritization**: Arrange rules in desired priority order
- **Conflict resolution**: Higher confidence scores override lower ones
- **Best practice**: Put most reliable matching rules first

**❓ Can I preview the entire merged dataset before downloading, not just 10 rows?**
- **Current limitation**: Preview shows first 10 rows only
- **Performance reason**: Large datasets would slow browser rendering
- **Analytics available**: Full statistics and coverage metrics provided
- **Workaround**: Download and open in Excel for full review
- **Future enhancement**: Paginated full preview planned

---

## 🎉 You're Ready to Go!

Mergeveil makes it easy to combine Excel files with intelligent matching. Start with your first upload and let the application guide you through the process.

**Remember**: Start simple, test your mappings, and gradually work with larger datasets as you become comfortable with the tool.

> 🚀 **Your Data, Perfectly Aligned** — Transform chaos into clarity, one merge at a time!

---

*© 2025 Developed by Hira Barton - All rights reserved.*
