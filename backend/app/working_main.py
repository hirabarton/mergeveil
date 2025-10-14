from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import List, Dict, Any, Optional
import os
import json
import uuid
from datetime import datetime

app = FastAPI(title="Mergeveil API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Store uploaded files temporarily
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
async def root():
    return {"message": "Mergeveil API is running", "status": "healthy"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/upload-files")
async def upload_files(files: List[UploadFile] = File(...)):
    """Upload multiple Excel files and return their headers for mapping"""
    try:
        file_info = []
        
        for file in files:
            if not file.filename.endswith(('.xlsx', '.xls', '.csv')):
                raise HTTPException(status_code=400, detail=f"File {file.filename} is not a supported format")
            
            # Save file temporarily
            file_id = str(uuid.uuid4())
            file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")
            
            content = await file.read()
            with open(file_path, 'wb') as f:
                f.write(content)
            
            # For now, return mock headers (in a real implementation, we'd parse the Excel file)
            if "carbon_black" in file.filename.lower():
                headers = ["ISSO_Name", "System_Name", "Department", "Last_Scan_Date", "Risk_Score"]
                preview_data = [
                    {"ISSO_Name": "Smith, John", "System_Name": "ERP-001", "Department": "IT", "Last_Scan_Date": "2024-10-01", "Risk_Score": "7.5"},
                    {"ISSO_Name": "Johnson, Sarah", "System_Name": "CRM-002", "Department": "Sales", "Last_Scan_Date": "2024-10-02", "Risk_Score": "4.2"}
                ]
            elif "org_chart" in file.filename.lower():
                headers = ["Full_Name", "Employee_ID", "Position", "Department", "Email", "Phone"]
                preview_data = [
                    {"Full_Name": "John Smith", "Employee_ID": "EMP1001", "Position": "ISSO", "Department": "IT", "Email": "john.smith@company.com", "Phone": "(555) 123-4567"},
                    {"Full_Name": "Sarah Johnson", "Employee_ID": "EMP1002", "Position": "Analyst", "Department": "Sales", "Email": "sarah.johnson@company.com", "Phone": "(555) 234-5678"}
                ]
            else:
                headers = ["Column1", "Column2", "Column3"]
                preview_data = [{"Column1": "Sample", "Column2": "Data", "Column3": "Value"}]
            
            file_info.append({
                "file_id": file_id,
                "filename": file.filename,
                "headers": headers,
                "preview": preview_data,
                "row_count": len(preview_data)
            })
        
        return {"files": file_info}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analyze-columns")
async def analyze_columns(request: Dict[str, Any]):
    """Analyze columns across files to suggest mappings"""
    try:
        file_ids = request.get("file_ids", [])
        
        # Mock suggestions for demo
        suggestions = []
        for file_id in file_ids:
            suggestions.append({
                "file_id": file_id,
                "suggested_mappings": {
                    "isso_name": ["ISSO_Name", "Full_Name"],
                    "organization": ["Department"],
                    "system_name": ["System_Name"]
                }
            })
        
        return {"suggestions": suggestions}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/join-data")
async def join_data(request: Dict[str, Any]):
    """Perform the data join operation based on mapping rules"""
    try:
        file_ids = request.get("file_ids", [])
        mapping_rules = request.get("mapping_rules", [])
        
        # Mock merged data for demo
        merged_data = [
            {
                "ISSO_Name": "Smith, John",
                "System_Name": "ERP-001",
                "Department": "IT",
                "Full_Name": "John Smith",
                "Employee_ID": "EMP1001",
                "Email": "john.smith@company.com",
                "Match_Confidence": 0.95
            },
            {
                "ISSO_Name": "Johnson, Sarah", 
                "System_Name": "CRM-002",
                "Department": "Sales",
                "Full_Name": "Sarah Johnson",
                "Employee_ID": "EMP1002", 
                "Email": "sarah.johnson@company.com",
                "Match_Confidence": 0.92
            }
        ]
        
        analytics = {
            "total_records": len(merged_data),
            "matched_records": len(merged_data),
            "unmatched_records": 0,
            "match_rate": 100.0,
            "merge_quality": {
                "match_rate": 100.0,
                "total_possible_records": len(merged_data),
                "successfully_merged": len(merged_data)
            },
            "column_stats": {
                "ISSO_Name": {"non_null_count": 2, "null_count": 0, "coverage_percentage": 100.0},
                "Full_Name": {"non_null_count": 2, "null_count": 0, "coverage_percentage": 100.0},
                "Email": {"non_null_count": 2, "null_count": 0, "coverage_percentage": 100.0}
            }
        }
        
        # Save merged data temporarily
        output_id = str(uuid.uuid4())
        output_path = os.path.join(UPLOAD_DIR, f"merged_{output_id}.json")
        with open(output_path, 'w') as f:
            json.dump(merged_data, f, indent=2)
        
        return {
            "output_id": output_id,
            "analytics": analytics,
            "preview": merged_data,
            "total_rows": len(merged_data)
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/download/{output_id}")
async def download_file(output_id: str):
    """Download the merged file"""
    try:
        file_path = os.path.join(UPLOAD_DIR, f"merged_{output_id}.json")
        
        if not os.path.exists(file_path):
            raise HTTPException(status_code=404, detail="File not found")
        
        with open(file_path, 'r') as f:
            data = json.load(f)
        
        return JSONResponse(
            content=data,
            headers={"Content-Disposition": f"attachment; filename=merged_data_{output_id}.json"}
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/save-template")
async def save_template(template: Dict[str, Any]):
    """Save mapping template for reuse"""
    try:
        template_name = template.get("name", "template")
        template_path = os.path.join(UPLOAD_DIR, f"template_{template_name}.json")
        
        with open(template_path, 'w') as f:
            json.dump(template, f, indent=2)
        
        return {"message": "Template saved successfully"}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/templates")
async def get_templates():
    """Get all saved mapping templates"""
    try:
        templates = []
        
        for filename in os.listdir(UPLOAD_DIR):
            if filename.startswith("template_") and filename.endswith(".json"):
                with open(os.path.join(UPLOAD_DIR, filename), 'r') as f:
                    template_data = json.load(f)
                    templates.append(template_data)
        
        return {"templates": templates}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.environ.get("PORT", 8004))
    uvicorn.run(app, host="0.0.0.0", port=port)