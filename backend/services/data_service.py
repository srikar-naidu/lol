import pandas as pd
import io
import json
import duckdb

class DataService:
    def __init__(self):
        self.df = None
        self.filename = None

    def load_data(self, content, filename):
        self.filename = filename
        try:
            if filename.endswith('.csv'):
                # Try UTF-8 first, fallback to latin-1
                try:
                    self.df = pd.read_csv(io.BytesIO(content), encoding='utf-8')
                except UnicodeDecodeError:
                    self.df = pd.read_csv(io.BytesIO(content), encoding='latin-1')
            elif filename.endswith(('.xlsx', '.xls')):
                self.df = pd.read_excel(io.BytesIO(content))
            else:
                raise ValueError(f"Unsupported file format: {filename}")
            
            # Basic cleanup
            self.df.columns = [str(c).strip() for c in self.df.columns]
            
            return self.get_schema_info()
        except Exception as e:
            print(f"Error loading data: {e}")
            raise e

    def get_schema_info(self):
        if self.df is None:
            return None
        
        schema = {
            "rows": len(self.df),
            "columns": list(self.df.columns),
            "data_types": self.df.dtypes.apply(lambda x: str(x)).to_dict(),
            "missing_values": self.df.isnull().sum().to_dict(),
            "sample_data": self.df.head(5).to_dict(orient='records')
        }
        return schema

    def execute_sql(self, sql_query):
        if self.df is None:
            return None
        
        try:
            # duckdb can query pandas dataframes directly if they are in the local scope
            df = self.df 
            result_df = duckdb.query(sql_query).to_df()
            return result_df.to_dict(orient='records')
        except Exception as e:
            print(f"SQL Error: {e}")
            return None

    def query_data(self, chart_config):
        # Legacy support, redirecting to SQL if possible or using old logic
        sql = chart_config.get('sql_query')
        if sql:
            return self.execute_sql(sql)
            
        if self.df is None:
            return None
        
        x = chart_config.get('x_axis')
        y = chart_config.get('y_axis')
        agg = chart_config.get('aggregation', 'sum')
        
        if x not in self.df.columns or y not in self.df.columns:
            return None
        
        # Simple aggregation logic
        if agg == 'sum':
            result = self.df.groupby(x)[y].sum().reset_index()
        elif agg == 'avg':
            result = self.df.groupby(x)[y].mean().reset_index()
        elif agg == 'count':
            result = self.df.groupby(x)[y].count().reset_index()
        else:
            result = self.df.groupby(x)[y].sum().reset_index()
            
        return result.to_dict(orient='records')

data_service = DataService()
