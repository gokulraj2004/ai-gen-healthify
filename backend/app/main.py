from fastapi import FastAPI

from app.config import settings
from app.middleware.cors import setup_cors
from app.api.v1 import api_router

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# Setup middleware
setup_cors(app)

# Include API routes
app.include_router(api_router)


@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "app": settings.APP_NAME}