/**
 * TypeScript types for Exoplanet Explorer API.
 * Matches the backend SQLAlchemy models.
 */

export interface Exoplanet {
  id: number;
  planet_name: string;
  planet_host: string;
  num_stars: number;
  num_planets: number;
  spectral_type: string | null;
  stellar_temperature: number | null;
  stellar_radius: number | null;
  stellar_mass: number | null;
  stellar_metallicity: number | null;
  stellar_surface_gravity: number | null;
  orbital_period_days: number | null;
  orbit_semi_major_axis: number | null;
  eccentricity: number | null;
  discovery_method: string | null;
  discovery_year: number | null;
  discovery_facility: string | null;
  planet_mass: number | null;
  insolation_flux: number | null;
  equilibrium_temperature: number | null;
  distance: number | null;
  gaia_magnitude: number | null;
}

export interface PlanetListResponse {
  data: Exoplanet[];
  total: number;
  skip: number;
  limit: number;
}

export interface FilterState {
  search: string;
  discoveryMethod: string[];
  discoveryYearMin: number | null;
  discoveryYearMax: number | null;
  stellarType: string[];
  hasPlanetMass: boolean;
  hasTemperature: boolean;
}

export interface YearRange {
  min: number;
  max: number;
}

export interface PlanetStats {
  total_planets: number;
  discovery_methods: number;
  stellar_types: number;
  year_range: YearRange;
}

export interface SearchSuggestion {
  id: number;
  name: string;
  host: string;
  type: string;
}
