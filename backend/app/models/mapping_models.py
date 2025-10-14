from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from enum import Enum

class MatchType(str, Enum):
    EXACT = "exact"
    FUZZY = "fuzzy"
    CUSTOM = "custom"

class MappingRule(BaseModel):
    source_file_id: str
    source_column: str
    target_file_id: str
    target_column: str
    match_type: MatchType = MatchType.FUZZY
    fuzzy_threshold: float = 0.8
    custom_mappings: Optional[Dict[str, str]] = None

class MappingTemplate(BaseModel):
    name: str
    description: Optional[str] = None
    mapping_rules: List[MappingRule]
    created_at: str

class JoinRequest(BaseModel):
    file_ids: List[str]
    mapping_rules: List[MappingRule]
    fuzzy_threshold: float = 0.8
    merge_strategy: str = "left"  # left, inner, outer
    template_name: Optional[str] = None

class FileInfo(BaseModel):
    file_id: str
    filename: str
    headers: List[str]
    preview: List[Dict[str, Any]]
    row_count: int

class AnalyticsResult(BaseModel):
    total_records: int
    matched_records: int
    unmatched_records: int
    match_rate: float
    org_coverage: Dict[str, int]
    column_stats: Dict[str, Any]