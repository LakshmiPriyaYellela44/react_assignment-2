import os
from dotenv import load_dotenv
from src.exceptions import ConfigurationError

class ConfigLoader:
    def __init__(self, filepath):
        load_dotenv(filepath)
    
    def get(self, key):
        return os.getenv(key)
    
    def get_bool(self, key):
        value = self.get(key)
        return value.lower() in ['true', '1', 't', 'y', 'yes']
    
    def get_int(self, key):
        value = self.get(key)
        if value.isdigit():
            return int(value)
        raise ValueError(f"Expected integer for {key} but got {value}")
    
    def require(self, key):
        value = self.get(key)
        if value is None:
            raise ConfigurationError(f"Required configuration '{key}' not found.")
        return value