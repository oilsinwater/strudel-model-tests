/**
 * API client for Exoplanet Explorer backend.
 */

import type {
  Exoplanet,
  PlanetListResponse,
  FilterState,
  YearRange,
  PlanetStats,
  SearchSuggestion,
} from "../types";

const API_BASE = "/api/v1";

/**
 * Build query string from filter state.
 */
function buildQueryString(filters: FilterState, page: number, pageSize: number): string {
  const params = new URLSearchParams();

  // Pagination
  params.set("skip", String((page - 1) * pageSize));
  params.set("limit", String(pageSize));

  // Search
  if (filters.search) {
    params.set("search", filters.search);
  }

  // Discovery method filter
  if (filters.discoveryMethod.length > 0) {
    params.set("discovery_method", filters.discoveryMethod[0]);
  }

  // Year range
  if (filters.discoveryYearMin !== null) {
    params.set("year_min", String(filters.discoveryYearMin));
  }
  if (filters.discoveryYearMax !== null) {
    params.set("year_max", String(filters.discoveryYearMax));
  }

  // Stellar type
  if (filters.stellarType.length > 0) {
    params.set("stellar_type", filters.stellarType[0]);
  }

  // Data availability
  if (filters.hasPlanetMass) {
    params.set("has_mass", "true");
  }
  if (filters.hasTemperature) {
    params.set("has_temp", "true");
  }

  return params.toString();
}

/**
 * Fetch paginated and filtered list of planets.
 */
export async function fetchPlanets(
  filters: FilterState,
  page: number = 1,
  pageSize: number = 100
): Promise<PlanetListResponse> {
  const queryString = buildQueryString(filters, page, pageSize);
  const response = await fetch(`${API_BASE}/planets?${queryString}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch planets: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch single planet by ID.
 */
export async function fetchPlanetById(id: number): Promise<Exoplanet> {
  const response = await fetch(`${API_BASE}/planets/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Planet not found");
    }
    throw new Error(`Failed to fetch planet: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch multiple planets by IDs for comparison.
 */
export async function fetchPlanetsByIds(ids: number[]): Promise<Exoplanet[]> {
  const params = new URLSearchParams();
  ids.forEach((id) => params.append("ids", String(id)));

  const response = await fetch(`${API_BASE}/planets/by-ids?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch planets for comparison: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch all unique discovery methods.
 */
export async function fetchDiscoveryMethods(): Promise<string[]> {
  const response = await fetch(`${API_BASE}/discovery-methods`);

  if (!response.ok) {
    throw new Error(`Failed to fetch discovery methods: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch all unique stellar types.
 */
export async function fetchStellarTypes(): Promise<string[]> {
  const response = await fetch(`${API_BASE}/stellar-types`);

  if (!response.ok) {
    throw new Error(`Failed to fetch stellar types: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch year range.
 */
export async function fetchYearRange(): Promise<YearRange> {
  const response = await fetch(`${API_BASE}/years`);

  if (!response.ok) {
    throw new Error(`Failed to fetch year range: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch dataset statistics.
 */
export async function fetchStats(): Promise<PlanetStats> {
  const response = await fetch(`${API_BASE}/stats`);

  if (!response.ok) {
    throw new Error(`Failed to fetch stats: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch search suggestions.
 */
export async function fetchSearchSuggestions(
  query: string,
  limit: number = 10
): Promise<SearchSuggestion[]> {
  const params = new URLSearchParams();
  params.set("q", query);
  params.set("limit", String(limit));

  const response = await fetch(`${API_BASE}/search/suggestions?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch suggestions: ${response.statusText}`);
  }

  return response.json();
}
