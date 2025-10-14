# Mergeveil 🧠

A powerful web application for merging multiple Excel files with intelligent fuzzy matching, specifically designed for ISSO (Information System Security Officer) data management and organizational chart enrichment.

**Transform Your Data:** Mergeveil isn't just for "joining spreadsheets" — it's for turning messy, mismatched Excel data into structured, unified datasets, without writing formulas or code.

> **Transform Data Chaos into Clarity — Your Data, Perfectly Aligned.**

## ✨ Core Features

- 📤 **Multiple File Upload**: Upload and process multiple Excel files (Carbon Black data, Org charts, etc.)
- 🧠 **Smart Column Detection**: Auto-detect headers and suggest optimal column mappings
- 🔍 **Fuzzy Matching**: Advanced fuzzy matching for ISSO names, system names, and other identifiers
  - Handles variations like "Smith, John" vs "John Smith"
  - Configurable similarity thresholds
  - Multiple matching algorithms (token sort, token set, ratio)
- ➕ **Custom Mapping Rules**: Define custom join rules with multiple match types
- ⚡ **Intelligent Merging**: Merge results into unified datasets with enriched organizational fields
- 📊 **Export Options**: Export merged data to Excel or CSV formats
- 📈 **Analytics Dashboard**: Coverage statistics, match rates, and data quality metrics

## 🚀 Optional Extensions

- 💾 **Mapping Templates**: Save and reuse mapping configurations
- 🔍 **Unmatched Records**: Highlight and manually review unmatched records
- ⏰ **Batch Processing**: Support for scheduled merges and automation
- 📊 **Advanced Analytics**: Detailed coverage analysis and organizational insights

## 🛠 Tech Stack

### Backend
- **FastAPI** - High-performance Python web framework
- **pandas** - Data manipulation and analysis
- **rapidfuzz** - Fast fuzzy string matching
- **openpyxl** - Excel file processing
- **xlsxwriter** - Enhanced Excel output formatting

### Frontend
- **React** - Modern UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **React Dropzone** - File upload interface
- **React Hot Toast** - User notifications

## 🚀 Quick Start

### Prerequisites
- Python 3.8+ 
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate a virtual environment:
```bash
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On macOS/Linux
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the backend server:
```bash
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Or use the provided startup script:
```bash
start.bat  # On Windows
```

The backend API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Or use the provided startup script:
```bash
start.bat  # On Windows
```

The frontend will be available at `http://localhost:3000`

## 📋 Usage Guide

### Step 1: Upload Files
- Drag and drop or select multiple Excel files (.xlsx, .xls)
- Supported file size: up to 50MB per file
- View file headers and preview data

### Step 2: Configure Column Mapping
- Define mapping rules between source and target columns
- Choose match types:
  - **Fuzzy Match**: Intelligent similarity matching
  - **Exact Match**: Precise string matching
  - **Custom Mapping**: User-defined value mappings
- Adjust fuzzy matching threshold (50%-100%)
- Preview column data before merging

### Step 3: Review Results
- View merge analytics and coverage statistics
- Preview merged data with highlighted matches
- Download results in Excel or CSV format
- Analyze match quality and data completeness

## 🔧 Configuration

### Fuzzy Matching Settings
- **Threshold**: Controls matching sensitivity (0.5 = loose, 1.0 = strict)
- **Algorithms**: Multiple scoring methods for optimal matching
- **Name Handling**: Special processing for person names in different formats

### Export Options
- **Excel**: Formatted output with auto-sized columns and headers
- **CSV**: Plain text format for maximum compatibility
- **Templates**: Save mapping configurations for reuse

## 📊 API Documentation

The backend provides a REST API with the following main endpoints:

- `POST /upload-files` - Upload multiple Excel files
- `POST /analyze-columns` - Get column mapping suggestions
- `POST /join-data` - Perform data merge operation
- `GET /download/{output_id}` - Download merged results
- `POST /save-template` - Save mapping template
- `GET /templates` - Retrieve saved templates

Full API documentation is available at `http://localhost:8000/docs` when the backend is running.

## 🔍 Data Processing Pipeline

1. **File Upload & Validation**: Validate Excel files and extract headers
2. **Column Analysis**: Analyze column patterns and suggest mappings
3. **Fuzzy Matching**: Apply intelligent string matching algorithms
4. **Data Merging**: Join datasets based on mapping rules
5. **Quality Analysis**: Generate match statistics and coverage metrics
6. **Export Processing**: Format and prepare final output files

## 🛡 Security & Privacy

- Files are processed locally and temporarily stored
- No permanent data retention
- Automatic cleanup of uploaded files
- CORS protection for API endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues, feature requests, or questions:
- Create an issue in the GitHub repository
- Check the API documentation at `/docs`
- Review the troubleshooting section below

## 🔧 Troubleshooting

### Common Issues

**Backend won't start:**
- Ensure Python 3.8+ is installed
- Verify all dependencies are installed: `pip install -r requirements.txt`
- Check if port 8000 is available

**Frontend build errors:**
- Ensure Node.js 16+ is installed
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

**File upload issues:**
- Check file format (must be .xlsx or .xls)
- Verify file size (max 50MB)
- Ensure backend server is running

**Matching quality issues:**
- Adjust fuzzy threshold in Column Mapping step
- Try different match types (exact vs fuzzy)
- Review column data for formatting inconsistencies

---

Built with ❤️ for efficient ISSO data management and organizational enrichment.
