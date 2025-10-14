from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any, Optional
import pandas as pd
import aiofiles
import os
import json
from datetime import datetime
import uuid

# Use absolute imports to avoid issues
import sys
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from services.excel_processor import ExcelProcessor
    from services.fuzzy_matcher import FuzzyMatcher  
    from services.data_merger import DataMerger
    from models.mapping_models import MappingRule, MappingTemplate, JoinRequest
except ImportError as e:
    print(f"Import error: {e}")
    # Create minimal implementations for testing
    class ExcelProcessor:
        def get_headers_and_preview(self, file_path):
            return [], []
        def load_excel_file(self, file_path):
            return pd.DataFrame()
        def save_to_excel(self, df, output_path):
            pass
    
    class FuzzyMatcher:
        def suggest_column_mappings(self, headers):
            return {}
        def create_fuzzy_mapping(self, df1, df2, col1, col2, threshold):
            return {}
    
    class DataMerger:
        def merge_dataframes(self, dataframes, mapping_rules, fuzzy_threshold):
            return pd.DataFrame()
        def generate_analytics(self, merged_data, dataframes):
            return {}

app = FastAPI(title="DataJoiner API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
excel_processor = ExcelProcessor()
fuzzy_matcher = FuzzyMatcher()
data_merger = DataMerger()

# Store uploaded files temporarily
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
async def root():
    return {"message": "DataJoiner API is running"}

@app.post("/upload-files")
async def upload_files(files: List[UploadFile] = File(...)):
    """Upload multiple Excel files and return their headers for mapping"""
    try:
        file_info = []
        
        for file in files:
            if not file.filename.endswith(('.xlsx', '.xls')):
                raise HTTPException(status_code=400, detail=f"File {file.filename} is not an Excel file")
            
            # Save file temporarily
            file_id = str(uuid.uuid4())
            file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")
            
            async with aiofiles.open(file_path, 'wb') as f:
                content = await file.read()
                await f.write(content)
            
            # Process Excel file to get headers and preview
            headers, preview_data = excel_processor.get_headers_and_preview(file_path)
            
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
        suggestions = []
        
        for file_id in file_ids:
            file_path = None
            for filename in os.listdir(UPLOAD_DIR):
                if filename.startswith(file_id):
                    file_path = os.path.join(UPLOAD_DIR, filename)
                    break
            
            if file_path:
                headers, _ = excel_processor.get_headers_and_preview(file_path)
                suggested_mappings = fuzzy_matcher.suggest_column_mappings(headers)
                suggestions.append({
                    "file_id": file_id,
                    "suggested_mappings": suggested_mappings
                })
        
        return {"suggestions": suggestions}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/join-data")
async def join_data(request: JoinRequest):
    """Perform the data join operation based on mapping rules"""
    try:
        # Load data from uploaded files
        dataframes = {}
        
        for file_id in request.file_ids:
            file_path = None
            for filename in os.listdir(UPLOAD_DIR):
                if filename.startswith(file_id):
                    file_path = os.path.join(UPLOAD_DIR, filename)
                    break
            
            if file_path:
                df = excel_processor.load_excel_file(file_path)
                dataframes[file_id] = df
        
        # Perform the merge
        merged_data = data_merger.merge_dataframes(
            dataframes, 
            request.mapping_rules,
            request.fuzzy_threshold
        )
        
        # Generate analytics
        analytics = data_merger.generate_analytics(merged_data, dataframes)
        
        # Save merged data temporarily
        output_id = str(uuid.uuid4())
        output_path = os.path.join(UPLOAD_DIR, f"merged_{output_id}.xlsx")
        excel_processor.save_to_excel(merged_data, output_path)
        
        return {
            "output_id": output_id,
            "analytics": analytics,
            "preview": merged_data.head(10).to_dict('records'),
            "total_rows": len(merged_data)
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/download/{output_id}")
async def download_file(output_id: str):
    """Download the merged Excel file"""
    file_path = os.path.join(UPLOAD_DIR, f"merged_{output_id}.xlsx")
    
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")
    
    return {"download_url": f"/files/{output_id}"}

@app.post("/save-template")
async def save_template(template: MappingTemplate):
    """Save mapping template for reuse"""
    try:
        template_path = os.path.join(UPLOAD_DIR, f"template_{template.name}.json")
        
        # Convert template to dict and handle the mapping_rules field
        template_dict = template.model_dump()
        
        with open(template_path, 'w') as f:
            json.dump(template_dict, f, indent=2)
        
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
    uvicorn.run(app, host="0.0.0.0", port=8000)