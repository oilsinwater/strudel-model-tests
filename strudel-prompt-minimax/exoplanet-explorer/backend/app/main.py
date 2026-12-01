"""
Main FastAPI application for Exoplanet Explorer.

Provides REST API for exploring and comparing exoplanet data.
"""

import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, get_db
from . import models
from .api import router as api_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan handler.
    Loads data on startup.
    """
    # Startup: Create tables and load data
    print("Starting Exoplanet Explorer API...")

    # Create tables
    models.Base.metadata.create_all(bind=engine)
    print("Database tables created")

    # Load CSV data if database is empty
    db = get_db()
    try:
        from . import crud
        count = crud.get_planet_count(db)
        if count == 0:
            csv_path = os.environ.get("CSV_PATH", "exoplanets.csv")
            if os.path.exists(csv_path):
                from .load_csv import load_exoplanets
                load_exoplanets(csv_path)
            else:
                print(f"Warning: CSV file not found at {csv_path}")
        else:
            print(f"Database already contains {count} planets")
    finally:
        db.close()

    yield

    # Shutdown
    print("Shutting down Exoplanet Explorer API...")


# Create FastAPI application
app = FastAPI(
    title="Exoplanet Explorer API",
    description="""
    REST API for the Exoplanet Explorer web application.

    ## Features

    - **List Planets**: Paginated list with filtering by discovery method, year, stellar type
    - **Planet Details**: Detailed information for individual planets
    - **Comparison**: Compare up to 4 planets side-by-side
    - **Metadata**: Discovery methods, stellar types, year ranges

    ## Data Source

    Data loaded from the NASA Exoplanet Archive CSV dataset.
    """,
    version="1.0.0",
    lifespan=lifespan,
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API router
app.include_router(api_router, prefix="/api/v1")


@app.get("/")
def root():
    """Root endpoint with API information."""
    return {
        "name": "Exoplanet Explorer API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health",
    }


@app.get("/health")
def health():
    """Health check endpoint."""
    return {"status": "healthy"}
