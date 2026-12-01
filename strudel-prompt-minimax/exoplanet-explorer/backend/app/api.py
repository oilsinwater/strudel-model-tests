"""
API endpoints for Exoplanet Explorer.

Provides REST API for planet data exploration and comparison.
"""

from fastapi import APIRouter, HTTPException, Query, Depends
from typing import List, Optional
from sqlalchemy.orm import Session

from .database import get_db
from . import crud

router = APIRouter()


@router.get("/planets", response_model=dict)
def list_planets(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=500, description="Maximum records to return"),
    search: Optional[str] = Query(None, description="Search in planet name, host, or facility"),
    discovery_method: Optional[str] = Query(None, description="Filter by discovery method"),
    year_min: Optional[int] = Query(None, ge=1992, le=2024, description="Minimum discovery year"),
    year_max: Optional[int] = Query(None, ge=1992, le=2024, description="Maximum discovery year"),
    stellar_type: Optional[str] = Query(None, description="Filter by stellar type prefix"),
    has_mass: bool = Query(False, description="Only return planets with mass data"),
    has_temp: bool = Query(False, description="Only return planets with temperature data"),
    db: Session = Depends(get_db),
):
    """
    List planets with optional filtering and pagination.

    Supports filtering by:
    - Search term (planet name, host, or facility)
    - Discovery method
    - Discovery year range
    - Stellar type
    - Data availability (mass, temperature)
    """
    planets, total = crud.get_planets(
        db=db,
        skip=skip,
        limit=limit,
        search=search,
        discovery_method=discovery_method,
        year_min=year_min,
        year_max=year_max,
        stellar_type=stellar_type,
        has_mass=has_mass,
        has_temp=has_temp,
    )

    return {
        "data": [p.to_dict() for p in planets],
        "total": total,
        "skip": skip,
        "limit": limit,
    }


@router.get("/planets/{planet_id}", response_model=dict)
def get_planet(planet_id: int, db: Session = Depends(get_db)):
    """
    Get detailed information for a single planet.
    """
    planet = crud.get_planet(db, planet_id)
    if not planet:
        raise HTTPException(status_code=404, detail="Planet not found")
    return planet.to_dict()


@router.get("/planets/by-ids", response_model=List[dict])
def get_planets_by_ids(
    ids: List[int] = Query(..., description="List of planet IDs to fetch"),
    db: Session = Depends(get_db),
):
    """
    Get multiple planets by their IDs for comparison.

    Maximum 4 planets can be requested at once.
    """
    if len(ids) > 4:
        raise HTTPException(status_code=400, detail="Maximum 4 planets can be compared at once")

    if len(ids) < 2:
        raise HTTPException(status_code=400, detail="At least 2 planets required for comparison")

    planets = crud.get_planets_by_ids(db, ids)
    if not planets:
        raise HTTPException(status_code=404, detail="No planets found with the provided IDs")

    return [p.to_dict() for p in planets]


@router.get("/discovery-methods", response_model=List[str])
def get_discovery_methods(db: Session = Depends(get_db)):
    """
    Get all unique discovery methods available in the dataset.
    """
    return crud.get_discovery_methods(db)


@router.get("/stellar-types", response_model=List[str])
def get_stellar_types(db: Session = Depends(get_db)):
    """
    Get all unique stellar types available in the dataset.
    """
    return crud.get_stellar_types(db)


@router.get("/years", response_model=dict)
def get_year_range(db: Session = Depends(get_db)):
    """
    Get the minimum and maximum discovery years in the dataset.
    """
    return crud.get_year_range(db)


@router.get("/stats", response_model=dict)
def get_stats(db: Session = Depends(get_db)):
    """
    Get basic statistics about the dataset.
    """
    year_range = crud.get_year_range(db)
    methods = crud.get_discovery_methods(db)
    types = crud.get_stellar_types(db)

    return {
        "total_planets": crud.get_planet_count(db),
        "discovery_methods": len(methods),
        "stellar_types": len(types),
        "year_range": year_range,
    }


@router.get("/search/suggestions", response_model=List[dict])
def get_search_suggestions(
    q: str = Query(..., min_length=2, description="Search query"),
    limit: int = Query(10, ge=1, le=20, description="Maximum suggestions"),
    db: Session = Depends(get_db),
):
    """
    Get search suggestions for planet names and hosts.
    """
    planets, _ = crud.get_planets(db, skip=0, limit=limit, search=q)
    return [
        {"id": p.id, "name": p.planet_name, "host": p.planet_host, "type": "planet"}
        for p in planets
    ]
