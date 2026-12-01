/**
 * Explore Page - Main exoplanet exploration interface.
 *
 * Displays planets in a grid or table view with filtering capabilities.
 * Uses API client to fetch data from the backend.
 */

import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Box,
  Container,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Grid,
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Tooltip,
  CircularProgress,
  Alert,
} from "@mui/material";
import TableViewIcon from "@mui/icons-material/TableView";
import GridViewIcon from "@mui/icons-material/GridView";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";

import {
  FilterPanel,
  PlanetCard,
  PlanetTable,
  PlanetDetailModal,
  ComparisonView,
} from "../components";
import {
  useExoplanets,
  fetchPlanets,
  fetchDiscoveryMethods,
  fetchStellarTypes,
  fetchYearRange,
} from "../hooks/useExoplanets";
import { Exoplanet, FilterState } from "../types";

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

export function ExplorePage() {
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [detailPlanet, setDetailPlanet] = useState<Exoplanet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Use local hook for comparison state management
  const {
    filters,
    setFilters,
    selectedForCompare,
    toggleCompare,
    clearComparison,
    selectedPlanets,
  } = useExoplanets();

  // Fetch data from API
  const [planets, setPlanets] = useState<Exoplanet[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [discoveryMethods, setDiscoveryMethods] = useState<string[]>([]);
  const [stellarTypes, setStellarTypes] = useState<string[]>([]);
  const [yearRange, setYearRange] = useState<{ min: number; max: number }>({
    min: 1992,
    max: 2024,
  });

  // Fetch filter options on mount
  useEffect(() => {
    async function loadFilterOptions() {
      try {
        const [methods, types, years] = await Promise.all([
          fetchDiscoveryMethods(),
          fetchStellarTypes(),
          fetchYearRange(),
        ]);
        setDiscoveryMethods(methods);
        setStellarTypes(types);
        setYearRange(years);
      } catch (err) {
        console.error("Failed to load filter options:", err);
        // Use defaults
        setDiscoveryMethods([
          "Radial Velocity",
          "Transit",
          "Imaging",
          "Microlensing",
          "Timing",
        ]);
        setStellarTypes(["G", "K", "M", "F", "A", "B", "O"]);
      }
    }
    loadFilterOptions();
  }, []);

  // Fetch planets when filters change
  useEffect(() => {
    async function loadPlanets() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetchPlanets(filters);
        setPlanets(response.data);
        setTotalCount(response.total);
      } catch (err) {
        console.error("Failed to load planets:", err);
        setError("Failed to load exoplanet data. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadPlanets();
  }, [filters]);

  // Format value helper
  const formatValue = useCallback((value: number | null, unit: string = "") => {
    if (value === null) return "—";
    if (value >= 1000) return `${(value / 1000).toFixed(1)}k ${unit}`;
    return `${value.toFixed(2)} ${unit}`;
  }, []);

  return (
    <Box
      sx={{
        flexGrow: 1,
        bgcolor: "background.default",
        minHeight: "100vh",
      }}
    >
      {/* App Bar */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "white",
          borderBottom: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              color: "text.primary",
              fontWeight: 600,
            }}
          >
            Exoplanet Explorer
          </Typography>
          <Tooltip title="Compare selected">
            <span>
              <IconButton
                disabled={selectedForCompare.size < 2}
                onClick={() => {}}
              >
                <Badge badgeContent={selectedForCompare.size} color="primary">
                  <CompareArrowsIcon />
                </Badge>
              </IconButton>
            </span>
          </Tooltip>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Explore the Exoplanet Catalog
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Discover {totalCount.toLocaleString()} known exoplanets from NASA and
          other facilities
        </Typography>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Comparison View */}
        {selectedForCompare.size >= 2 && (
          <ComparisonView
            planets={selectedPlanets}
            onRemove={toggleCompare}
            onClear={clearComparison}
            formatValue={formatValue}
          />
        )}

        {/* Main Grid */}
        <Box
          sx={{
            display: "flex",
            gap: 3,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* Filter Sidebar */}
          <Box sx={{ width: { xs: "100%", md: 320 }, flexShrink: 0 }}>
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              discoveryMethods={discoveryMethods}
              stellarTypes={stellarTypes}
              yearRange={yearRange}
              totalResults={planets.length}
            />
          </Box>

          {/* Planet Grid/Table */}
          <Box sx={{ flexGrow: 1 }}>
            {/* Toolbar */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                {loading ? (
                  <CircularProgress size={16} sx={{ mr: 1 }} />
                ) : (
                  `Showing ${planets.length.toLocaleString()} planets`
                )}
              </Typography>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(_, value) => value && setViewMode(value)}
                size="small"
              >
                <ToggleButton value="grid">
                  <GridViewIcon fontSize="small" />
                </ToggleButton>
                <ToggleButton value="table">
                  <TableViewIcon fontSize="small" />
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* Loading State */}
            {loading && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  py: 8,
                }}
              >
                <CircularProgress />
              </Box>
            )}

            {/* Empty State */}
            {!loading && planets.length === 0 && (
              <Box
                sx={{
                  textAlign: "center",
                  py: 8,
                  bgcolor: "grey.50",
                  borderRadius: 2,
                  border: "1px dashed",
                  borderColor: "grey.300",
                }}
              >
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No planets found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Try adjusting your filters to find more planets.
                </Typography>
              </Box>
            )}

            {/* Grid View */}
            {!loading && planets.length > 0 && viewMode === "grid" && (
              <Grid container spacing={2}>
                {planets.slice(0, 100).map((planet) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={planet.id}>
                    <PlanetCard
                      planet={planet}
                      isSelected={selectedForCompare.has(planet.id)}
                      onSelect={() => toggleCompare(planet.id)}
                      onViewDetails={() => setDetailPlanet(planet)}
                      maxSelection={selectedForCompare.size}
                      formatValue={formatValue}
                    />
                  </Grid>
                ))}
              </Grid>
            )}

            {/* Table View */}
            {!loading && planets.length > 0 && viewMode === "table" && (
              <PlanetTable
                planets={planets}
                selectedIds={selectedForCompare}
                onSelect={toggleCompare}
                onViewDetails={setDetailPlanet}
                formatValue={formatValue}
              />
            )}

            {/* Pagination Hint */}
            {planets.length > 100 && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 2, textAlign: "center" }}
              >
                Showing first 100 planets. Use filters to narrow results.
              </Typography>
            )}
          </Box>
        </Box>
      </Container>

      {/* Detail Modal */}
      <PlanetDetailModal
        planet={detailPlanet}
        open={!!detailPlanet}
        onClose={() => setDetailPlanet(null)}
        formatValue={formatValue}
      />
    </Box>
  );
}
