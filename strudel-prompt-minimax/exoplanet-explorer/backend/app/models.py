"""
SQLAlchemy models for Exoplanet Explorer.

These models map to the exoplanets.csv data structure.
"""

from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()


class Planet(Base):
    """
    Exoplanet model representing a single planet from the catalog.

    Maps to the exoplanets.csv schema with 23 columns.
    """
    __tablename__ = "planets"

    # Primary key
    id = Column(Integer, primary_key=True, autoincrement=True)

    # Identification
    planet_name = Column(String, unique=True, index=True, nullable=False)
    planet_host = Column(String, index=True)

    # Stellar properties
    num_stars = Column(Integer, default=1)
    num_planets = Column(Integer, default=1)
    spectral_type = Column(String)
    stellar_temperature = Column(Float)  # Kelvin
    stellar_radius = Column(Float)  # Solar radii
    stellar_mass = Column(Float)  # Solar masses
    stellar_metallicity = Column(Float)  # [Fe/H]
    stellar_surface_gravity = Column(Float)  # log(g)

    # Orbital properties
    orbital_period_days = Column(Float)
    orbit_semi_major_axis = Column(Float)  # AU
    eccentricity = Column(Float)

    # Discovery information
    discovery_method = Column(String, index=True)
    discovery_year = Column(Integer, index=True)
    discovery_facility = Column(String)

    # Physical measurements
    planet_mass = Column(Float)  # Earth masses
    insolation_flux = Column(Float)  # Earth flux
    equilibrium_temperature = Column(Float)  # Kelvin
    distance = Column(Float)  # parsecs
    gaia_magnitude = Column(Float)

    def to_dict(self) -> dict:
        """Convert model to dictionary for JSON serialization."""
        return {
            "id": self.id,
            "planet_name": self.planet_name,
            "planet_host": self.planet_host,
            "num_stars": self.num_stars,
            "num_planets": self.num_planets,
            "spectral_type": self.spectral_type,
            "stellar_temperature": self.stellar_temperature,
            "stellar_radius": self.stellar_radius,
            "stellar_mass": self.stellar_mass,
            "stellar_metallicity": self.stellar_metallicity,
            "stellar_surface_gravity": self.stellar_surface_gravity,
            "orbital_period_days": self.orbital_period_days,
            "orbit_semi_major_axis": self.orbit_semi_major_axis,
            "eccentricity": self.eccentricity,
            "discovery_method": self.discovery_method,
            "discovery_year": self.discovery_year,
            "discovery_facility": self.discovery_facility,
            "planet_mass": self.planet_mass,
            "insolation_flux": self.insolation_flux,
            "equilibrium_temperature": self.equilibrium_temperature,
            "distance": self.distance,
            "gaia_magnitude": self.gaia_magnitude,
        }
