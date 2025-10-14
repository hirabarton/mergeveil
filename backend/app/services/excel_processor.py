import pandas as pd
import os
from typing import List, Tuple, Dict, Any
from openpyxl import load_workbook

class ExcelProcessor:
    """Service for processing Excel files"""
    
    def __init__(self):
        self.supported_formats = ['.xlsx', '.xls']
    
    def get_headers_and_preview(self, file_path: str, preview_rows: int = 5) -> Tuple[List[str], List[Dict[str, Any]]]:
        """
        Extract headers and preview data from Excel file
        
        Args:
            file_path: Path to Excel file
            preview_rows: Number of rows to include in preview
            
        Returns:
            Tuple of (headers, preview_data)
        """
        try:
            # Read Excel file
            df = pd.read_excel(file_path, nrows=preview_rows + 1)
            
            # Get headers (column names)
            headers = df.columns.tolist()
            
            # Get preview data
            preview_data = df.head(preview_rows).fillna('').to_dict('records')
            
            return headers, preview_data
            
        except Exception as e:
            raise Exception(f"Error processing Excel file {file_path}: {str(e)}")
    
    def load_excel_file(self, file_path: str, sheet_name: str = None) -> pd.DataFrame:
        """
        Load complete Excel file into DataFrame
        
        Args:
            file_path: Path to Excel file
            sheet_name: Specific sheet to load (default: first sheet)
            
        Returns:
            pandas DataFrame
        """
        try:
            df = pd.read_excel(file_path, sheet_name=sheet_name)
            
            # Clean column names (remove extra spaces, special characters)
            df.columns = df.columns.str.strip()
            
            # Fill NaN values with empty strings for text processing
            df = df.fillna('')
            
            return df
            
        except Exception as e:
            raise Exception(f"Error loading Excel file {file_path}: {str(e)}")
    
    def get_sheet_names(self, file_path: str) -> List[str]:
        """
        Get all sheet names from Excel file
        
        Args:
            file_path: Path to Excel file
            
        Returns:
            List of sheet names
        """
        try:
            workbook = load_workbook(file_path, read_only=True)
            return workbook.sheetnames
            
        except Exception as e:
            raise Exception(f"Error reading sheet names from {file_path}: {str(e)}")
    
    def save_to_excel(self, df: pd.DataFrame, output_path: str, sheet_name: str = 'Merged Data') -> None:
        """
        Save DataFrame to Excel file
        
        Args:
            df: DataFrame to save
            output_path: Path for output file
            sheet_name: Name of the Excel sheet
        """
        try:
            with pd.ExcelWriter(output_path, engine='xlsxwriter') as writer:
                df.to_excel(writer, sheet_name=sheet_name, index=False)
                
                # Get the workbook and worksheet objects
                workbook = writer.book
                worksheet = writer.sheets[sheet_name]
                
                # Add formatting
                header_format = workbook.add_format({
                    'bold': True,
                    'text_wrap': True,
                    'valign': 'top',
                    'fg_color': '#D7E4BC',
                    'border': 1
                })
                
                # Write headers with formatting
                for col_num, value in enumerate(df.columns.values):
                    worksheet.write(0, col_num, value, header_format)
                
                # Auto-adjust column widths
                for col_num, col in enumerate(df.columns):
                    max_length = max(
                        df[col].astype(str).str.len().max(),
                        len(str(col))
                    )
                    worksheet.set_column(col_num, col_num, min(max_length + 2, 50))
                    
        except Exception as e:
            raise Exception(f"Error saving to Excel file {output_path}: {str(e)}")
    
    def save_to_csv(self, df: pd.DataFrame, output_path: str) -> None:
        """
        Save DataFrame to CSV file
        
        Args:
            df: DataFrame to save
            output_path: Path for output file
        """
        try:
            df.to_csv(output_path, index=False, encoding='utf-8')
            
        except Exception as e:
            raise Exception(f"Error saving to CSV file {output_path}: {str(e)}")
    
    def detect_column_types(self, df: pd.DataFrame) -> Dict[str, str]:
        """
        Detect column data types for better processing
        
        Args:
            df: DataFrame to analyze
            
        Returns:
            Dictionary mapping column names to detected types
        """
        column_types = {}
        
        for col in df.columns:
            # Sample non-empty values
            sample_values = df[col].dropna().head(100)
            
            if len(sample_values) == 0:
                column_types[col] = 'empty'
                continue
            
            # Check for common patterns
            if sample_values.dtype in ['int64', 'float64']:
                column_types[col] = 'numeric'
            elif sample_values.astype(str).str.contains('@').any():
                column_types[col] = 'email'
            elif sample_values.astype(str).str.contains(r'\d{4}-\d{2}-\d{2}').any():
                column_types[col] = 'date'
            elif sample_values.astype(str).str.len().mean() > 50:
                column_types[col] = 'text'
            else:
                column_types[col] = 'categorical'
        
        return column_types