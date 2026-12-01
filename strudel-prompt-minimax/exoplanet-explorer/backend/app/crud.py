"""
CRUD operations for Exoplanet Explorer.

Provides database query functions for planet data.
"""

from sqlalchemy.orm import Session
from sqlalchemy import func, or_
from typing import List, Optional, Tuple

from .models import Planet


def get_planets(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    discovery_method: Optional[str] = None,
    year_min: Optional[int] = None,
    year_max: Optional[int] = None,
    stellar_type: Optional[str] = None,
    has_mass: bool = False,
    has_temp: bool = False,
) -> Tuple[List[Planet], int]:
    """
    Get filtered list of planets.

    Args:
        db: Database session.
        skip: Number of records to skip (pagination).
        limit: Maximum number of records to return.
        search: Search term for planet name, host, or facility.
        discovery_method: Filter by discovery method.
        year_min: Minimum discovery year.
        year_max: Maximum discovery year.
        stellar_type: Filter by spectral type prefix (e.g., 'G', 'K', 'M').
        has_mass: Only return planets with mass data.
        has_temp: Only return planets with temperature data.

    Returns:
        Tuple of (list of planets, total count).
    """
    query = db.query(Planet)

    # Apply filters
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            or_(
                Planet.planet_name.ilike(search_term),
                Planet.planet_host.ilike(search_term),
                Planet.discovery_facility.ilike(search_term),
            )
        )

    if discovery_method:
        query = query.filter(Planet.discovery_method == discovery_method)

    if year_min is not None:
        query = query.filter(Planet.discovery_year >= year_min)

    if year_max is not None:
        query = query.filter(Planet.discovery_year <= year_max)

    if stellar_type:
        query = query.filter(Planet.spectral_type.ilike(f"{stellar_type}%"))

    if has_mass:
        query = query.filter(Planet.planet_mass.isnot(None))

    if has_temp:
        query = query.filter(Planet.equilibrium_temperature.isnot(None))

    # Get total count
    total = query.count()

    # Apply pagination and ordering
    planets = (
        query
        .order_by(Planet.planet_name)
        .offset(skip)
        .limit(limit)
        .all()
    )

    return planets, total


def get_planet(db: Session, planet_id: int) -> Optional[Planet]:
    """Get a single planet by ID."""
    return db.query(Planet).filter(Planet.id == planet_id).first()


def get_planet_by_name(db: Session, planet_name: str) -> Optional[Planet]:
    """Get a single planet by name."""
    return db.query(Planet).filter(Planet.planet_name == planet_name).first()


def get_planets_by_ids(db: Session, ids: List[int]) -> List[Planet]:
    """Get multiple planets by their IDs (for comparison)."""
    return db.query(Planet).filter(Planet.id.in_(ids)).all()


def get_unique_values(db: Session, column_name: str) -> List[str]:
    """Get all unique values for a column."""
    column = getattr(Planet, column_name)
    results = db.query(column).filter(column.isnot(None)).distinct().all()
    return sorted([r[0] for r in results if r[0]])


def get_discovery_methods(db: Session) -> List[str]:
    """Get all unique discovery methods."""
    return get_unique_values(db, "discovery_method")


def get_stellar_types(db: Session) -> List[str]:
    """Get all unique spectral types."""
    return get_unique_values(db, "spectral_type")


def get_year_range(db: Session) -> dict:
    """Get minimum and maximum discovery years."""
    min_year = db.query(func.min(Planet.discovery_year)).filter(Planet.discovery_year.isnot(None)).scalar()
    max_year = db.query(func.max(Planet.discovery_year)).filter(Planet.discovery_year.isnot(None)).scalar()
    return {"min": min_year or 1992, "max": max_year or 2024}


def get_planet_count(db: Session) -> int:
    """Get total number of planets."""
    return db.query(Planet).count()
