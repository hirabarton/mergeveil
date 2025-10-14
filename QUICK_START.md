# Quick Usage Instructions 🚀

## How to Use Mergeveil

### Step 1: Start the Application
1. Open your browser to `http://localhost:3000`
2. You'll see the upload screen with instructions

### Step 2: Upload Your Files 📤
- **Drag and drop** Excel files (.xlsx, .xls, .csv) into the upload area
- **Or click** to browse and select files
- **Minimum 2 files** required for merging
- **Maximum 50MB** per file

### Step 3: Map Your Columns 🔗
1. **Review suggestions** - Mergeveil automatically suggests potential matches
2. **Create mapping rules**:
   - Choose **Source File** and **Source Column** (data to match FROM)
   - Choose **Target File** and **Target Column** (data to match TO)
   - Select **Match Type** (Fuzzy recommended for names)
3. **Adjust fuzzy threshold** (80% recommended)
4. **Preview your mappings** before proceeding

### Step 4: Review Results 📊
1. **Check analytics** - Match rates, coverage statistics
2. **Preview merged data** - First 10 rows with confidence scores  
3. **Download results** - Excel or CSV format

## Common Use Cases

### ISSO Data + Org Chart
- **Source**: System data with "ISSO_Name" 
- **Target**: Employee directory with "Full_Name"
- **Result**: System data enriched with employee contact info

### Customer Database Merge  
- **Source**: Sales leads with "Company_Name"
- **Target**: Customer database with "Organization"  
- **Result**: Leads enriched with customer details

## Tips for Success ✨

- **Clean your data** before upload (remove extra spaces)
- **Use descriptive headers** (e.g., "Employee_Name" vs "Col1")  
- **Start with 80% fuzzy threshold** and adjust as needed
- **Test with small files** first to verify your mapping
- **Click the blue help button** (bottom-right) for detailed guide

## Troubleshooting 🛠️

- **Low match rate?** → Lower the fuzzy threshold
- **Too many false matches?** → Increase the fuzzy threshold  
- **File won't upload?** → Check format (.xlsx, .xls, .csv) and size (< 50MB)
- **No matches found?** → Verify you selected the correct columns

## Need More Help?

- **Click the help button** (?) in the bottom-right corner for detailed instructions
- **Check USER_GUIDE.md** for comprehensive documentation
- **Start simple** and work with larger datasets as you get comfortable

---

*Ready to merge your data? Start by uploading your first Excel files!* 📊✨
