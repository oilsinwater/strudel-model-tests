/**
 * Custom hook for managing exoplanet comparison state.
 *
 * This hook manages the local comparison state (selected planets)
 * while the main data fetching is handled by the API client.
 */

import { useState, useCallback } from "react";
import { FilterState } from "../types";

// Initial filter state
const initialFilters: FilterState = {
  search: "",
  discoveryMethod: [],
  discoveryYearMin: null,
  discoveryYearMax: null,
  stellarType: [],
  hasPlanetMass: false,
  hasTemperature: false,
};

export function useExoplanets() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [selectedForCompare, setSelectedForCompare] = useState<Set<number>>(
    new Set()
  );

  const toggleCompare = useCallback((id: number) => {
    setSelectedForCompare((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < 4) {
        next.add(id);
      }
      return next;
    });
  }, []);

  const clearComparison = useCallback(() => {
    setSelectedForCompare(new Set());
  }, []);

  return {
    filters,
    setFilters,
    selectedForCompare,
    toggleCompare,
    clearComparison,
    selectedPlanets: [], // Will be populated by the ExplorePage component
  };
}
