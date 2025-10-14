from rapidfuzz import fuzz, process
from typing import List, Dict, Tuple, Any, Optional
import pandas as pd
import re

class FuzzyMatcher:
    """Service for fuzzy string matching and column mapping suggestions"""
    
    def __init__(self):
        # Common column name patterns for ISSO data
        self.isso_patterns = {
            'isso_name': ['isso', 'name', 'full_name', 'fullname', 'person', 'individual'],
            'system_name': ['system', 'application', 'app', 'service', 'platform'],
            'organization': ['org', 'organization', 'department', 'dept', 'division', 'unit'],
            'email': ['email', 'mail', 'e-mail', 'contact'],
            'phone': ['phone', 'telephone', 'tel', 'contact_number'],
            'id': ['id', 'identifier', 'key', 'code', 'number'],
            'status': ['status', 'state', 'condition', 'active'],
            'location': ['location', 'site', 'building', 'office', 'address']
        }
    
    def suggest_column_mappings(self, headers: List[str]) -> Dict[str, List[str]]:
        """
        Suggest column mappings based on header names
        
        Args:
            headers: List of column headers
            
        Returns:
            Dictionary mapping semantic types to matching columns
        """
        suggestions = {}
        
        for semantic_type, patterns in self.isso_patterns.items():
            matches = []
            
            for header in headers:
                header_clean = self._clean_header(header)
                
                # Check for pattern matches
                for pattern in patterns:
                    if fuzz.partial_ratio(pattern.lower(), header_clean.lower()) > 70:
                        match_score = fuzz.ratio(pattern.lower(), header_clean.lower())
                        matches.append({
                            'column': header,
                            'score': match_score,
                            'pattern': pattern
                        })
            
            # Sort by score and keep top matches
            if matches:
                matches.sort(key=lambda x: x['score'], reverse=True)
                suggestions[semantic_type] = [m['column'] for m in matches[:3]]
        
        return suggestions
    
    def find_best_matches(self, 
                         source_values: List[str], 
                         target_values: List[str], 
                         threshold: float = 0.8) -> List[Tuple[str, str, float]]:
        """
        Find best fuzzy matches between two lists of values
        
        Args:
            source_values: Values to match from
            target_values: Values to match to
            threshold: Minimum similarity threshold
            
        Returns:
            List of tuples (source_value, target_value, score)
        """
        matches = []
        
        for source_val in source_values:
            if not source_val or str(source_val).strip() == '':
                continue
                
            source_clean = self._clean_name(str(source_val))
            
            # Find best match in target values
            result = process.extractOne(
                source_clean, 
                [self._clean_name(str(val)) for val in target_values if val and str(val).strip() != ''],
                scorer=fuzz.token_sort_ratio
            )
            
            if result and result[1] >= threshold * 100:
                # Find original target value
                original_target = target_values[[self._clean_name(str(val)) for val in target_values].index(result[0])]
                matches.append((source_val, original_target, result[1] / 100))
        
        return matches
    
    def create_fuzzy_mapping(self, 
                           df1: pd.DataFrame, 
                           df2: pd.DataFrame,
                           col1: str, 
                           col2: str,
                           threshold: float = 0.8) -> Dict[str, str]:
        """
        Create fuzzy mapping between two columns
        
        Args:
            df1: Source DataFrame
            df2: Target DataFrame
            col1: Source column name
            col2: Target column name
            threshold: Minimum similarity threshold
            
        Returns:
            Dictionary mapping source values to target values
        """
        source_values = df1[col1].dropna().unique().tolist()
        target_values = df2[col2].dropna().unique().tolist()
        
        matches = self.find_best_matches(source_values, target_values, threshold)
        
        mapping = {}
        for source, target, score in matches:
            mapping[source] = target
        
        return mapping
    
    def match_names(self, name1: str, name2: str) -> float:
        """
        Specialized name matching with various formats
        
        Args:
            name1: First name to compare
            name2: Second name to compare
            
        Returns:
            Similarity score (0-1)
        """
        if not name1 or not name2:
            return 0.0
        
        # Clean and normalize names
        clean1 = self._clean_name(name1)
        clean2 = self._clean_name(name2)
        
        # Try different matching strategies
        scores = [
            fuzz.ratio(clean1, clean2) / 100,
            fuzz.token_sort_ratio(clean1, clean2) / 100,
            fuzz.token_set_ratio(clean1, clean2) / 100
        ]
        
        # Check for reversed name formats (Last, First vs First Last)
        if ',' in clean1 or ',' in clean2:
            reversed1 = self._reverse_name_format(clean1)
            reversed2 = self._reverse_name_format(clean2)
            scores.extend([
                fuzz.ratio(reversed1, clean2) / 100,
                fuzz.ratio(clean1, reversed2) / 100,
                fuzz.ratio(reversed1, reversed2) / 100
            ])
        
        return max(scores)
    
    def _clean_header(self, header: str) -> str:
        """Clean column header for matching"""
        if not header:
            return ''
        
        # Remove special characters and normalize
        cleaned = re.sub(r'[^\w\s]', ' ', str(header))
        cleaned = re.sub(r'\s+', ' ', cleaned).strip()
        return cleaned
    
    def _clean_name(self, name: str) -> str:
        """Clean name for fuzzy matching"""
        if not name:
            return ''
        
        # Convert to string and clean
        name = str(name).strip()
        
        # Remove common prefixes/suffixes
        prefixes = ['mr', 'mrs', 'ms', 'dr', 'prof']
        suffixes = ['jr', 'sr', 'ii', 'iii', 'iv']
        
        # Split into parts
        parts = name.lower().split()
        parts = [p.strip('.,') for p in parts if p.strip('.,') not in prefixes + suffixes]
        
        return ' '.join(parts)
    
    def _reverse_name_format(self, name: str) -> str:
        """Convert 'Last, First' to 'First Last' and vice versa"""
        if ',' in name:
            parts = name.split(',', 1)
            if len(parts) == 2:
                return f"{parts[1].strip()} {parts[0].strip()}"
        else:
            parts = name.split()
            if len(parts) >= 2:
                return f"{parts[-1]}, {' '.join(parts[:-1])}"
        
        return name
    
    def validate_matches(self, matches: List[Tuple[str, str, float]], 
                        manual_review_threshold: float = 0.85) -> Dict[str, List[Tuple[str, str, float]]]:
        """
        Categorize matches for validation
        
        Args:
            matches: List of (source, target, score) tuples
            manual_review_threshold: Threshold below which matches need manual review
            
        Returns:
            Dictionary categorizing matches as 'confident', 'review', 'unmatched'
        """
        categorized = {
            'confident': [],
            'review': [],
            'unmatched': []
        }
        
        for match in matches:
            source, target, score = match
            
            if score >= manual_review_threshold:
                categorized['confident'].append(match)
            elif score >= 0.6:  # Minimum threshold for consideration
                categorized['review'].append(match)
            else:
                categorized['unmatched'].append((source, None, score))
        
        return categorized