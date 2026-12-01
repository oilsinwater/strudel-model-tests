"""
CSV data loader for Exoplanet Explorer.

Loads exoplanet data from CSV into PostgreSQL database.
"""

import pandas as pd
from sqlalchemy import create_engine
from .models import Base, Planet
from .database import engine, get_db


def load_exoplanets(csv_path: str = "exoplanets.csv") -> int:
    """
    Load exoplanet CSV data into PostgreSQL.

    Args:
        csv_path: Path to the exoplanets.csv file.

    Returns:
        Number of planets loaded.
    """
    print(f"Loading exoplanets from {csv_path}...")

    # Read CSV
    df = pd.read_csv(csv_path)

    # Rename columns to match model
    column_mapping = {
        "Planet Name": "planet_name",
        "Planet Host": "planet_host",
        "Num Stars": "num_stars",
        "Num Planets": "num_planets",
        "Spectral Type": "spectral_type",
        "Stellar Effective Temperature": "stellar_temperature",
        "Stellar Radius": "stellar_radius",
        "Stellar Mass": "stellar_mass",
        "Stellar Metallicity": "stellar_metallicity",
        "Stellar Surface Gravity": "stellar_surface_gravity",
        "Orbital Period Days": "orbital_period_days",
        "Orbit Semi-Major Axis": "orbit_semi_major_axis",
        "Eccentricity": "eccentricity",
        "Discovery Method": "discovery_method",
        "Discovery Year": "discovery_year",
        "Discovery Facility": "discovery_facility",
        "Mass": "planet_mass",
        "Insolation Flux": "insolation_flux",
        "Equilibrium Temperature": "equilibrium_temperature",
        "Distance": "distance",
        "Gaia Magnitude": "gaia_magnitude",
    }

    df = df.rename(columns=column_mapping)

    # Create table
    Base.metadata.create_all(bind=engine)

    # Insert data using SQLAlchemy
    db = get_db()
    try:
        # Clear existing data
        db.query(Planet).delete()

        # Insert new data
        for _, row in df.iterrows():
            planet = Planet(
                planet_name=row["planet_name"],
                planet_host=row["planet_host"],
                num_stars=int(row["num_stars"]) if pd.notna(row["num_stars"]) else 1,
                num_planets=int(row["num_planets"]) if pd.notna(row["num_planets"]) else 1,
                spectral_type=row["spectral_type"] if pd.notna(row["spectral_type"]) else None,
                stellar_temperature=float(row["stellar_temperature"]) if pd.notna(row["stellar_temperature"]) else None,
                stellar_radius=float(row["stellar_radius"]) if pd.notna(row["stellar_radius"]) else None,
                stellar_mass=float(row["stellar_mass"]) if pd.notna(row["stellar_mass"]) else None,
                stellar_metallicity=float(row["stellar_metallicity"]) if pd.notna(row["stellar_metallicity"]) else None,
                stellar_surface_gravity=float(row["stellar_surface_gravity"]) if pd.notna(row["stellar_surface_gravity"]) else None,
                orbital_period_days=float(row["orbital_period_days"]) if pd.notna(row["orbital_period_days"]) else None,
                orbit_semi_major_axis=float(row["orbit_semi_major_axis"]) if pd.notna(row["orbit_semi_major_axis"]) else None,
                eccentricity=float(row["eccentricity"]) if pd.notna(row["eccentricity"]) else None,
                discovery_method=row["discovery_method"] if pd.notna(row["discovery_method"]) else None,
                discovery_year=int(row["discovery_year"]) if pd.notna(row["discovery_year"]) else None,
                discovery_facility=row["discovery_facility"] if pd.notna(row["discovery_facility"]) else None,
                planet_mass=float(row["planet_mass"]) if pd.notna(row["planet_mass"]) else None,
                insolation_flux=float(row["insolation_flux"]) if pd.notna(row["insolation_flux"]) else None,
                equilibrium_temperature=float(row["equilibrium_temperature"]) if pd.notna(row["equilibrium_temperature"]) else None,
                distance=float(row["distance"]) if pd.notna(row["distance"]) else None,
                gaia_magnitude=float(row["gaia_magnitude"]) if pd.notna(row["gaia_magnitude"]) else None,
            )
            db.add(planet)

        db.commit()
        print(f"Successfully loaded {len(df)} exoplanets")

    except Exception as e:
        db.rollback()
        print(f"Error loading data: {e}")
        raise
    finally:
        db.close()

    return len(df)
