import pandas as pd
from typing import List, Dict, Any, Optional
try:
    from .fuzzy_matcher import FuzzyMatcher
except ImportError:
    from fuzzy_matcher import FuzzyMatcher

class DataMerger:
    """Service for merging DataFrames with fuzzy matching"""
    
    def __init__(self):
        self.fuzzy_matcher = FuzzyMatcher()
    
    def merge_dataframes(self, 
                        dataframes: Dict[str, pd.DataFrame],
                        mapping_rules: List[Dict[str, Any]],
                        fuzzy_threshold: float = 0.8) -> pd.DataFrame:
        """
        Merge multiple DataFrames based on mapping rules
        
        Args:
            dataframes: Dictionary of file_id -> DataFrame
            mapping_rules: List of mapping rule dictionaries
            fuzzy_threshold: Threshold for fuzzy matching
            
        Returns:
            Merged DataFrame
        """
        if not dataframes or not mapping_rules:
            raise ValueError("DataFrames and mapping rules are required")
        
        # Start with the first DataFrame as base
        file_ids = list(dataframes.keys())
        merged_df = dataframes[file_ids[0]].copy()
        
        # Add source file identifier
        merged_df['_source_file'] = file_ids[0]
        
        # Process each mapping rule
        for rule in mapping_rules:
            source_file_id = rule['source_file_id']
            target_file_id = rule['target_file_id']
            source_column = rule['source_column']
            target_column = rule['target_column']
            match_type = rule.get('match_type', 'fuzzy')
            
            if source_file_id not in dataframes or target_file_id not in dataframes:
                continue
            
            source_df = dataframes[source_file_id]
            target_df = dataframes[target_file_id]
            
            # Create mapping based on match type
            if match_type == 'exact':
                mapping = self._create_exact_mapping(source_df, target_df, source_column, target_column)
            elif match_type == 'fuzzy':
                mapping = self.fuzzy_matcher.create_fuzzy_mapping(
                    source_df, target_df, source_column, target_column, fuzzy_threshold
                )
            elif match_type == 'custom':
                mapping = rule.get('custom_mappings', {})
            else:
                mapping = {}
            
            # Apply mapping and merge
            merged_df = self._apply_mapping_and_merge(
                merged_df, target_df, source_column, target_column, mapping, rule
            )
        
        # Clean up the merged DataFrame
        merged_df = self._clean_merged_data(merged_df)
        
        return merged_df
    
    def _create_exact_mapping(self, 
                             source_df: pd.DataFrame,
                             target_df: pd.DataFrame,
                             source_col: str,
                             target_col: str) -> Dict[str, str]:
        """Create exact string matching mapping"""
        mapping = {}
        
        source_values = source_df[source_col].dropna().unique()
        target_values = target_df[target_col].dropna().unique()
        
        for source_val in source_values:
            if source_val in target_values:
                mapping[source_val] = source_val
        
        return mapping
    
    def _apply_mapping_and_merge(self,
                                merged_df: pd.DataFrame,
                                target_df: pd.DataFrame,
                                source_column: str,
                                target_column: str,
                                mapping: Dict[str, str],
                                rule: Dict[str, Any]) -> pd.DataFrame:
        """Apply mapping and merge DataFrames"""
        
        # Create a copy of target DataFrame with mapped keys
        target_mapped = target_df.copy()
        
        # Create reverse mapping for joining
        reverse_mapping = {v: k for k, v in mapping.items()}
        
        # Map target column values to source column values for joining
        target_mapped[f'_join_key'] = target_mapped[target_column].map(reverse_mapping)
        
        # Add prefix to target columns to avoid conflicts
        target_file_id = rule['target_file_id']
        rename_dict = {
            col: f"{target_file_id}_{col}" 
            for col in target_mapped.columns 
            if col not in [target_column, '_join_key']
        }
        target_mapped = target_mapped.rename(columns=rename_dict)
        
        # Merge DataFrames
        merged_df = pd.merge(
            merged_df,
            target_mapped,
            left_on=source_column,
            right_on='_join_key',
            how='left',
            suffixes=('', f'_{target_file_id}')
        )
        
        # Clean up join key
        merged_df = merged_df.drop('_join_key', axis=1, errors='ignore')
        
        return merged_df
    
    def _clean_merged_data(self, df: pd.DataFrame) -> pd.DataFrame:
        """Clean and optimize merged DataFrame"""
        
        # Remove duplicate columns
        df = df.loc[:, ~df.columns.duplicated()]
        
        # Fill NaN values appropriately
        for col in df.columns:
            if df[col].dtype == 'object':
                df[col] = df[col].fillna('')
            else:
                df[col] = df[col].fillna(0)
        
        return df
    
    def generate_analytics(self, 
                          merged_df: pd.DataFrame,
                          original_dataframes: Dict[str, pd.DataFrame]) -> Dict[str, Any]:
        """Generate analytics on the merge results"""
        
        analytics = {
            'total_records': len(merged_df),
            'source_file_counts': {},
            'column_stats': {},
            'merge_quality': {}
        }
        
        # Count records from each source file
        for file_id, df in original_dataframes.items():
            analytics['source_file_counts'][file_id] = len(df)
        
        # Calculate merge statistics
        non_empty_cols = [col for col in merged_df.columns if not col.startswith('_')]
        
        for col in non_empty_cols:
            if col in merged_df.columns:
                non_null_count = merged_df[col].notna().sum()
                analytics['column_stats'][col] = {
                    'non_null_count': int(non_null_count),
                    'null_count': int(len(merged_df) - non_null_count),
                    'coverage_percentage': round((non_null_count / len(merged_df)) * 100, 2)
                }
        
        # Calculate overall match rates
        total_possible_matches = sum(len(df) for df in original_dataframes.values())
        actual_matches = len(merged_df)
        analytics['merge_quality'] = {
            'match_rate': round((actual_matches / total_possible_matches) * 100, 2),
            'total_possible_records': total_possible_matches,
            'successfully_merged': actual_matches
        }
        
        return analytics
    
    def identify_unmatched_records(self,
                                  source_df: pd.DataFrame,
                                  target_df: pd.DataFrame,
                                  source_col: str,
                                  target_col: str,
                                  mapping: Dict[str, str]) -> Dict[str, List[str]]:
        """Identify records that couldn't be matched"""
        
        mapped_source_values = set(mapping.keys())
        mapped_target_values = set(mapping.values())
        
        source_values = set(source_df[source_col].dropna().unique())
        target_values = set(target_df[target_col].dropna().unique())
        
        unmatched = {
            'unmatched_source': list(source_values - mapped_source_values),
            'unmatched_target': list(target_values - mapped_target_values)
        }
        
        return unmatched
    
    def suggest_potential_matches(self,
                                 unmatched_source: List[str],
                                 unmatched_target: List[str],
                                 threshold: float = 0.6) -> List[Dict[str, Any]]:
        """Suggest potential matches for manual review"""
        
        suggestions = []
        
        for source_val in unmatched_source:
            matches = self.fuzzy_matcher.find_best_matches(
                [source_val], unmatched_target, threshold
            )
            
            for source, target, score in matches:
                suggestions.append({
                    'source_value': source,
                    'suggested_target': target,
                    'confidence_score': round(score, 3),
                    'needs_review': score < 0.85
                })
        
        # Sort by confidence score
        suggestions.sort(key=lambda x: x['confidence_score'], reverse=True)
        
        return suggestions