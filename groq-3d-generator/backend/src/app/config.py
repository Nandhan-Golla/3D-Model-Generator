import os

class Config:
    def __init__(self):
        self.API_KEY = os.getenv("API_KEY", "your_default_api_key")
        self.GROQ_CLOUD_URL = os.getenv("GROQ_CLOUD_URL", "https://api.groq.com")
        self.S3_BUCKET_NAME = os.getenv("S3_BUCKET_NAME", "your_default_bucket_name")
        self.REGION_NAME = os.getenv("REGION_NAME", "us-east-1")
        self.DEBUG = os.getenv("DEBUG", "False") == "True"

config = Config()