# Mergeveil Technical Documentation 🔧
*Complete Developer & Maintenance Guide*

## 🏗️ System Architecture Overview

> **Current hosting:** the live demo at https://hirabarton.github.io/mergeveil/ is a
> static React build that parses, matches and merges files entirely in the browser.
> The Vercel/FastAPI design below describes the original full-stack deployment and
> remains supported for server-side use; it is not what GitHub Pages serves.

Mergeveil can run as a **unified full-stack Vercel deployment** with serverless backend functions:

```
┌─────────────────────────────────────────────────────────┐
│                    Vercel Platform                      │
│  ┌─────────────────┐              ┌──────────────────┐  │
│  │   React Frontend │              │ Python Serverless│  │
│  │   Static Build   │ ◄────────────► Functions (/api/)│  │
│  │   (/frontend/)   │   Same Domain │   Backend Logic  │  │
│  └─────────────────┘              └──────────────────┘  │
└─────────────────────────────────────────────────────────┘
         │                                      │
         ▼                                      ▼
┌─────────────────┐                  ┌──────────────────┐
│   Browser DOM   │                  │ Vercel Temp      │
│   Single Origin │                  │ Function Storage │
└─────────────────┘                  └──────────────────┘

Production URL (browser build): https://hirabarton.github.io/mergeveil/
API Endpoints (optional backend): set REACT_APP_API_URL to your FastAPI origin
```

---

## 📋 Complete Technology Stack

### **🐍 Backend Technologies (Vercel Serverless)**

#### **Core Framework & Runtime**
- **Python 3.11** - Serverless function runtime on Vercel
- **HTTP Handler** - Custom BaseHTTPRequestHandler for Vercel functions
- **No traditional web server** - Each API endpoint is a separate function

#### **Data Processing Libraries**
```python
pandas==2.1.3          # DataFrame operations, CSV/Excel I/O
openpyxl==3.1.2         # Excel file reading (.xlsx, .xls)  
rapidfuzz==3.5.2        # Fast fuzzy string matching algorithms
```

#### **Serverless Architecture Benefits**
- **Auto-scaling** - Functions scale automatically with traffic
- **Zero server management** - No infrastructure to maintain
- **Pay-per-execution** - Only charged when functions run
- **Global edge deployment** - Fast response times worldwide

#### **Serverless Limitations**
- **50MB function size limit** - Large files may hit limits
- **10-second execution timeout** - Long processing may timeout
- **No persistent storage** - Files must be processed in memory
- **Cold starts** - Initial function calls may be slower

### **⚛️ Frontend Technologies**

#### **Core Framework & Runtime**
- **Node.js 16+** - JavaScript runtime
- **React 18.2.0** - Component-based UI framework
- **React DOM 18.2.0** - React rendering engine
- **React Scripts 5.0.1** - Build toolchain

#### **UI & Styling Libraries**
```javascript
tailwindcss: "^3.3.6"        // Utility-first CSS framework
@headlessui/react: "^1.7.17" // Unstyled accessible components
@heroicons/react: "^2.0.18"  // Beautiful SVG icons
postcss: "^8.4.32"           // CSS processing tool
autoprefixer: "^10.4.16"     // Vendor prefixing
clsx: "^2.0.0"               // Conditional CSS classes
```

#### **Functionality Libraries**
```javascript
axios: "^1.6.0"              // HTTP client for API calls
react-router-dom: "^6.8.1"   // Client-side routing
react-dropzone: "^14.2.3"    // Drag & drop file upload
react-hot-toast: "^2.4.1"    // Toast notifications
file-saver: "^2.0.5"         // File download functionality
react-table: "^7.8.0"        // Data table components
```

#### **Development & Testing**
```javascript
@testing-library/jest-dom: "^5.17.0"    // Testing utilities
@testing-library/react: "^13.4.0"       // React testing
@testing-library/user-event: "^14.5.2"  // User interaction testing
```

### **🔧 Build & Development Tools**

#### **JavaScript Toolchain**
- **Webpack** (via react-scripts) - Module bundling and hot reload
- **Babel** (via react-scripts) - JavaScript transpilation
- **ESLint** - Code linting and style enforcement
- **Jest** - Unit testing framework

#### **CSS Processing**
- **PostCSS** - CSS transformation and optimization
- **Tailwind CSS** - Utility-first styling system
- **Autoprefixer** - Automatic vendor prefixing

---

## 🗂️ Detailed File Structure

```
mergeveil/
├── 📚 Documentation
│   ├── README.md                    # Project overview & quick start
│   ├── USER_GUIDE.md               # End-user instructions
│   ├── QUICK_START.md              # Quick reference guide  
│   ├── PROJECT_DOCUMENTATION.md    # High-level project info
│   └── TECHNICAL_DOCUMENTATION.md  # This file (dev/maintenance)
│
├── 🔧 Configuration & Deployment
│   ├── .vscode/                    # VS Code settings
│   │   ├── settings.json           # Editor preferences
│   │   └── extensions.json         # Recommended extensions
│   ├── .gitignore                  # Git exclusion rules
│   ├── vercel.json                 # � Vercel deployment configuration
│   ├── requirements.txt            # Python dependencies for serverless
│   ├── railway.toml                # Alternative: Railway deployment
│   └── render.yaml                 # Alternative: Render deployment
│
├── 🖥️ Backend (Serverless Functions)
│   ├── api/                        # � Vercel Serverless Functions
│   │   └── index.py                # Main API handler function
│   │
│   ├── backend/                    # 🔧 Legacy Local Development
│   │   ├── app/
│   │   │   ├── working_main.py     # Local development server
│   │   │   ├── models/
│   │   │   │   └── mapping_models.py # Data models
│   │   │   ├── services/
│   │   │   │   ├── excel_processor.py
│   │   │   │   ├── fuzzy_matcher.py
│   │   │   │   └── data_merger.py
│   │   │   └── uploads/            # Local temp storage
│   │   ├── venv/                   # Local virtual environment
│   │   ├── requirements.txt        # Local development dependencies
│   │   ├── Procfile               # Railway/Render deployment
│   │   └── runtime.txt            # Python version specification
│
└── 🌐 Frontend (React/JavaScript)
    ├── frontend/
    │   ├── public/
    │   │   ├── index.html              # HTML entry point
    │   │   └── favicon.ico             # App icon
    │   │
    │   ├── src/
    │   │   ├── components/             # React components
    │   │   │   ├── Header.js           # Navigation header
    │   │   │   ├── FileUpload.js       # File upload interface
    │   │   │   ├── ColumnMapping.js    # Mapping configuration
    │   │   │   ├── MergeResults.js     # Results display
    │   │   │   ├── HelpButton.js       # Help modal system
    │   │   │   └── QuickStart.js       # Visual guide component
    │   │   │
    │   │   ├── services/
    │   │   │   └── api.js              # API communication layer
    │   │   │
    │   │   ├── App.js                  # Main React application
    │   │   ├── App.css                 # Global styles
    │   │   └── index.js                # React entry point
    │   │
    │   ├── build/                      # Production build output (auto-generated)
    │   ├── .env                        # Environment variables
    │   ├── package.json                # Frontend dependencies & scripts
    │   ├── package-lock.json           # Dependency lock file
    │   ├── tailwind.config.js          # Tailwind CSS configuration
    │   └── postcss.config.js           # PostCSS configuration

🚀 DEPLOYMENT MODES:
├── Production: Vercel (api/ + frontend/ folders)
├── Alternative: Railway (backend/ + frontend/ folders) 
└── Local Dev: backend/app/working_main.py + frontend/npm start
```

---

## 🔌 System Capabilities & Connections

### **✅ What Mergeveil CAN Connect To:**

#### **File Formats (Input)**
- **.xlsx** - Excel 2007+ format (primary)
- **.xls** - Legacy Excel format  
- **.csv** - Comma-separated values
- **File size limit**: 50MB per file
- **Encoding**: UTF-8 recommended, ANSI supported

#### **File Formats (Output)**  
- **.xlsx** - Formatted Excel with styling
- **.csv** - Plain text CSV format
- **Export features**: Auto-sized columns, headers, match confidence scores

#### **Data Sources**
- **Local files** - Upload from user's computer
- **Network drives** - If accessible via browser file picker
- **Cloud storage** - Via browser download → upload workflow
- **Multiple files** - 2-10 files per merge operation

#### **Browser Compatibility**
- **Chrome** (Recommended - best performance)
- **Firefox** (Full support)
- **Edge** (Full support)  
- **Safari** (Basic support)

#### **Network Protocols**
- **HTTP/HTTPS** - API communication
- **WebSocket** (Future) - Real-time progress updates
- **CORS** - Cross-origin resource sharing configured

### **❌ What Mergeveil CANNOT Connect To:**

#### **Database Systems** (Current Limitation)
- ❌ **SQL Databases** (MySQL, PostgreSQL, SQL Server)
- ❌ **NoSQL Databases** (MongoDB, CouchDB)
- ❌ **Cloud Databases** (AWS RDS, Azure SQL)
- ❌ **Data Warehouses** (Snowflake, BigQuery)

#### **Cloud Services** (Direct Integration)
- ❌ **Google Sheets** (no direct API access)
- ❌ **Microsoft 365** (no direct integration)
- ❌ **Salesforce** (no CRM integration)
- ❌ **SharePoint** (no direct access)

#### **Enterprise Systems**
- ❌ **SAP** (no ERP integration)
- ❌ **Active Directory** (no user authentication)
- ❌ **LDAP** (no directory services)
- ❌ **SSO Providers** (no single sign-on)

#### **Real-time Data**
- ❌ **Live database connections** 
- ❌ **Streaming data** (Kafka, etc.)
- ❌ **API endpoints** (REST/GraphQL)
- ❌ **Web scraping** capabilities

#### **File Format Limitations**
- ❌ **PDF files** (cannot read)
- ❌ **Word documents** (.doc, .docx)
- ❌ **Google Sheets** (must export first)
- ❌ **Numbers** (Apple format)
- ❌ **Binary formats** (proprietary systems)

---

## 🚀 Development & Deployment

### **🔄 Development Workflow**

#### **Local Development Setup**
1. **Backend (for local testing)**:
   ```bash
   cd backend
   .\venv\Scripts\Activate.ps1  # Windows
   python -m uvicorn app.working_main:app --reload --port 8004
   ```

2. **Frontend (for local development)**:
   ```bash
   cd frontend
   npm install
   npm start  # Runs on localhost:3000
   ```

#### **Production Deployment (Vercel)**
1. **Single command deployment**:
   ```bash
   # Push to GitHub - Vercel deploys automatically
   git add .
   git commit -m "Deploy update"
   git push origin main
   ```

2. **Vercel handles**:
   - ✅ **Frontend build**: `cd frontend && npm install && npm run build`
   - ✅ **Backend functions**: Deploys `/api/*.py` as serverless functions
   - ✅ **Routing**: Frontend at `/`, API at `/api/*`
   - ✅ **CORS**: Same-origin, no CORS issues

### **🔄 Update Process**

#### **Code Updates**
1. **Update dependencies locally**:
   ```bash
   cd frontend
   npm update && npm audit fix
   
   # Update root requirements.txt for serverless functions
   pip install --upgrade pandas rapidfuzz openpyxl
   pip freeze | grep -E "(pandas|rapidfuzz|openpyxl)" > requirements.txt
   ```

2. **Test locally, then deploy**:
   ```bash
   # Test frontend
   cd frontend && npm run build
   
   # Deploy to production
   git add . && git commit -m "Update dependencies" && git push
   ```

#### **Serverless Function Updates**
1. **Edit `/api/index.py`** for backend logic changes
2. **Test locally** using the `backend/` folder for development
3. **Deploy** by pushing to Git - Vercel rebuilds functions automatically

### **🧪 Testing Strategy**

#### **Backend Testing**
```python
# Test fuzzy matching
python -c "
from app.services.fuzzy_matcher import FuzzyMatcher
matcher = FuzzyMatcher()
print(matcher.match_names('Smith, John', 'John Smith'))
"

# Test Excel processing
python backend/generate_sample_data.py
```

#### **Frontend Testing**
```bash
# Component testing
npm test

# Build verification
npm run build
cd build && python -m http.server 3000
```

### **🔧 Maintenance Tasks**

#### **Regular Maintenance**
- **Weekly**: Check dependency updates (`npm audit`, `pip list --outdated`)
- **Monthly**: Update minor versions, test compatibility
- **Quarterly**: Major version updates, security patches

#### **File Cleanup**
```bash
# Clean temporary uploads
rm -rf backend/app/uploads/*

# Clear Node modules cache
rm -rf frontend/node_modules
npm install

# Clear Python cache
find . -type d -name "__pycache__" -delete
```

#### **Performance Monitoring**
- **File upload speed** - Monitor for files > 10MB
- **Fuzzy matching time** - Should be < 1 second per 1000 records
- **Memory usage** - Backend should stay under 500MB for normal operations

---

## 🚀 Deployment Guide

### **Primary Deployment: Vercel (Recommended)**

#### **✅ Single-Platform Full-Stack Deployment**
```bash
# 1. Push code to GitHub
git init
git add .
git commit -m "Initial Mergeveil deployment"
git branch -M main
git remote add origin https://github.com/yourusername/mergeveil.git
git push -u origin main

# 2. Deploy to Vercel
# Go to vercel.com → Import GitHub repository → Deploy
# Vercel automatically detects and builds both frontend and API functions
```

#### **🏗️ Vercel Build Process**
1. **Frontend Build**: `cd frontend && npm install && npm run build`
2. **API Functions**: Deploy `/api/*.py` as serverless functions  
3. **Routing Setup**: 
   - `https://yourapp.vercel.app/` → React frontend
   - `https://yourapp.vercel.app/api/*` → Python backend functions
4. **Environment Variables**: Set in Vercel dashboard if needed

#### **📋 Vercel Configuration (`vercel.json`)**
```json
{
  "version": 2,
  "name": "mergeveil",
  "builds": [
    {
      "src": "frontend/package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "build" }
    },
    {
      "src": "api/*.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    { "src": "/api/(.*)", "dest": "/api/$1" },
    { "src": "/(.*)", "dest": "/frontend/build/$1" }
  ]
}
```

### **Alternative Deployments**

#### **Railway (Full-Stack Alternative)**
```bash
# 1. Push to GitHub (same as above)
# 2. Go to railway.app → Deploy from GitHub
# 3. Railway automatically detects Python + Node.js
# 4. Uses railway.toml configuration
```

#### **Render (Full-Stack Alternative)**  
```bash
# 1. Push to GitHub (same as above)
# 2. Go to render.com → New Web Service → Connect repository
# 3. Uses render.yaml configuration for both frontend/backend
```

### **🔧 Local Development vs Production**

| **Environment** | **Frontend** | **Backend** | **API URL** |
|-----------------|--------------|-------------|-------------|
| **Local Dev** | `npm start` (port 3000) | `uvicorn` (port 8004) | `http://localhost:8004` |
| **Vercel Prod** | Static build | Serverless functions | `/api/*` (same domain) |

### **🌐 Environment Configuration**

#### **Frontend API Configuration (`frontend/src/services/api.js`)**
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8004';
```

#### **Environment Variables**
- **Local**: Uses `frontend/.env` → `REACT_APP_API_URL=http://localhost:8004`
- **Vercel**: Uses `/api/*` routes automatically (no env var needed)

### **📊 Deployment Comparison**

| **Platform** | **Frontend** | **Backend** | **Database** | **Complexity** | **Cost** |
|--------------|--------------|-------------|--------------|----------------|----------|
| **Vercel** | ✅ Excellent | ✅ Serverless | ❌ None | 🟢 Simple | 🟢 Free tier |
| **Railway** | ✅ Good | ✅ Full Python | ✅ PostgreSQL | 🟡 Medium | 🟡 Paid tiers |
| **Render** | ✅ Good | ✅ Full Python | ✅ PostgreSQL | 🟡 Medium | 🟢 Free tier |
| **Local Only** | ✅ Dev mode | ✅ Full features | ❌ None | 🟢 Simple | 🟢 Free |

---

## 💾 Data Persistence & Storage

### **What Mergeveil DOES Save**

#### **✅ Temporary Files (During Processing)**
- **Uploaded Excel files** - Stored in `backend/app/uploads/` with UUID names
  ```
  22c440bb-7b29-4ef7-9db9-d00706190a2d_filename.xlsx
  ```
- **Merged result files** - Saved as JSON files during processing
  ```
  merged_0610e5b8-7191-4312-9505-f513f1f20614.json
  ```
- **Processing duration** - Files persist until manual cleanup

#### **✅ Mapping Templates (Optional Feature)**
```python
# Code location: backend/app/working_main.py lines 186-198
@app.post("/save-template")
async def save_template(template: Dict[str, Any]):
    template_path = os.path.join(UPLOAD_DIR, f"template_{template_name}.json")
```

**Template Contents:**
- Mapping rules (source file → target file relationships)
- Column configurations and match types
- Fuzzy thresholds and custom mappings
- Creation timestamps

### **What Mergeveil DOES NOT Save**

#### **❌ User Data (No Persistence)**
- **No user accounts** - No login system implemented
- **No user preferences** - Settings don't persist between sessions
- **No session history** - No record of past merge operations
- **No user profiles** - Completely anonymous usage

#### **❌ Business Data (No Database)**
- **No permanent data storage** - No SQL/NoSQL database backend
- **No merged data retention** - Results exist only until download
- **No audit trails** - No record of who processed what data when
- **No data history** - No version control or backup system

#### **❌ System State**
- **No configuration persistence** - App settings reset each session
- **No usage analytics** - No tracking of application performance
- **No error logging** - No permanent error or debug logs
- **No monitoring data** - No historical performance metrics

### **Data Lifecycle Flow**

```
1. File Upload    → Temporary storage (/uploads/ with UUID)
2. Processing     → In-memory pandas DataFrames
3. Merging        → Temporary JSON result files
4. Download       → User receives Excel/CSV output
5. Cleanup        → Manual deletion required (auto-cleanup not implemented)
```

### **Storage Locations**

| **Data Type** | **Production (Vercel)** | **Local Development** | **Duration** | **Format** |
|---------------|------------------------|-----------------------|--------------|------------|
| **Uploaded Files** | ✅ Function temp memory | `backend/app/uploads/` | Function execution only | Original Excel/CSV |
| **Merged Results** | ✅ Function response | `backend/app/uploads/` | Until download | JSON/Excel |
| **Mapping Templates** | ❌ No persistence* | `backend/app/uploads/` | N/A / Until cleanup | JSON files |
| **User Sessions** | ❌ Never | ❌ Never | N/A | N/A |
| **Processing History** | ❌ Never | ❌ Never | N/A | N/A |
| **Function Logs** | ✅ Vercel logs | Console only | 24 hours | Text output |

*Serverless functions are stateless - no permanent file storage

### **Privacy & Security Implications**

#### **✅ Privacy-Friendly Aspects:**
- **No permanent data retention** - Business data doesn't persist on server
- **No user tracking** - Anonymous usage with no identification
- **Local processing** - Data isn't sent to external cloud services
- **Stateless design** - Each session is independent

#### **⚠️ Security Considerations:**
- **Temporary files persist** - Not automatically cleaned up in current version
- **No encryption at rest** - Temporary files stored as plain text
- **Local file access** - Anyone with server access can view temp files
- **No authentication** - No access control to the application

### **File Cleanup Requirements**

#### **Manual Cleanup Process:**
```bash
# Clean temporary uploads (run periodically)
rm -rf backend/app/uploads/*.xlsx
rm -rf backend/app/uploads/*.csv
rm -rf backend/app/uploads/merged_*.json

# Keep mapping templates (optional)
# Files named template_*.json can be preserved
```

#### **Recommended Cleanup Schedule:**
- **Daily**: Remove uploaded files older than 24 hours
- **Weekly**: Clear all temporary merge results
- **Monthly**: Review and clean mapping templates

### **Production Storage Recommendations**

#### **Immediate Improvements Needed:**
1. **Automatic file cleanup** - Implement timed deletion of temp files
2. **Encrypted temporary storage** - Encrypt files at rest
3. **Configurable retention** - Allow admin to set file retention policies
4. **Audit logging** - Track file processing events

#### **Enterprise Enhancements:**
1. **Database backend** - Move from file-based to database storage
2. **User authentication** - Implement proper user management
3. **Data governance** - Classification and retention policies
4. **Backup system** - Regular backups of templates and configurations

### **Memory vs Disk Storage**

#### **In-Memory Processing:**
- **pandas DataFrames** - Large files processed entirely in RAM
- **Fuzzy matching results** - Computed and stored in memory during processing
- **API responses** - JSON data held in memory before transmission

#### **Disk Storage:**
- **Input files** - Saved to disk immediately upon upload
- **Output files** - Temporarily written to disk before download
- **Templates** - Persisted to disk as JSON files

### **Storage Capacity Planning**

#### **Disk Space Requirements:**
- **Per file upload**: 2-3x original file size (original + processed + output)
- **Concurrent users**: Multiply by expected simultaneous users
- **Template storage**: Minimal (~1KB per template)

#### **Example Calculation:**
```
50MB file upload = ~150MB disk usage
10 concurrent users = ~1.5GB temporary storage needed
+ Templates and system files = ~2GB recommended minimum
```

---

## �🔒 Security & Limitations

### **Security Features**
- ✅ **CORS protection** - Configured for localhost development
- ✅ **File validation** - Type and size checking
- ✅ **Temporary storage** - Files auto-deleted after processing
- ✅ **Input sanitization** - pandas handles malicious Excel content

### **Security Limitations**
- ⚠️ **No user authentication** - Anyone with URL access can use
- ⚠️ **No file encryption** - Temporary files stored in plain text
- ⚠️ **No audit logging** - No record of who processed what files
- ⚠️ **Local hosting only** - Not configured for public deployment

### **Performance Limitations**
- **File size**: 50MB maximum per file
- **Row limit**: ~20,000 rows optimal, 100,000+ may slow down
- **Column limit**: 100+ columns supported but slower processing
- **Memory**: Large files (20MB+) may require 2-4x RAM

---

## 🔮 Future Enhancement Opportunities

### **Immediate Improvements**
1. **Database connectivity** - Add SQL/NoSQL support
2. **User authentication** - JWT-based login system
3. **Template persistence** - Save mapping configurations
4. **Batch processing** - Handle multiple merge jobs

### **Advanced Features**
1. **Cloud deployment** - AWS/Azure hosting
2. **Real-time collaboration** - Multiple users, shared workspaces
3. **API integrations** - Direct Google Sheets, Salesforce connections
4. **Scheduled merges** - Automated processing workflows

### **Enterprise Features**
1. **SSO integration** - Active Directory, LDAP
2. **Audit logging** - Compliance and security tracking
3. **Role-based access** - Different user permission levels
4. **Data governance** - Classification and retention policies

---

## 📞 Troubleshooting & Support

### **Common Development Issues**

#### **Backend Issues**
```bash
# Virtual environment not found
python -m venv venv
.\venv\Scripts\Activate.ps1

# Import errors
pip install -r requirements.txt
python -c "import pandas; print('Pandas OK')"

# Port conflicts
netstat -ano | findstr :8004
# Change port in uvicorn command if needed
```

#### **Frontend Issues**
```bash
# Node modules corrupted
rm -rf node_modules package-lock.json
npm install

# Port 3000 in use
npm start -- --port 3001

# Build failures
npm run build
# Check console for specific errors
```

#### **File Processing Issues**
- **Large files**: Increase memory limits, process in chunks
- **Corrupted Excel**: Validate with pandas.read_excel() first
- **Encoding issues**: Ensure UTF-8, handle special characters

### **Debug Mode**
```python
# Backend debug logging
import logging
logging.basicConfig(level=logging.DEBUG)

# Enable FastAPI debug
uvicorn app.working_main:app --reload --log-level debug
```

---

## 📊 Performance Benchmarks

### **Expected Performance**
- **File upload**: 1-5 seconds per 10MB file
- **Column analysis**: < 1 second for 1000 rows
- **Fuzzy matching**: 100-1000 records/second depending on complexity
- **Excel export**: 2-10 seconds for 5000 rows with formatting

### **Resource Usage**
- **RAM**: 50-200MB base, +100MB per 10MB file
- **CPU**: Single-threaded, utilizes one core fully
- **Disk**: Temporary files 2-3x input file size
- **Network**: Local only, minimal bandwidth usage

---

This technical documentation provides everything needed for maintaining, updating, and understanding the capabilities/limitations of Mergeveil. Keep this updated as the system evolves! 🚀