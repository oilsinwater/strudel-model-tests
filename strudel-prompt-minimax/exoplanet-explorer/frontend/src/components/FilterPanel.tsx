/**
 * Filter Panel Component
 *
 * Sidebar component for filtering exoplanets by various criteria.
 */

import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Typography,
  Chip,
  Slider,
  Collapse,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import { FilterState } from "../types";

interface FilterPanelProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  discoveryMethods: string[];
  stellarTypes: string[];
  yearRange: { min: number; max: number };
  totalResults: number;
}

export function FilterPanel({
  filters,
  setFilters,
  discoveryMethods,
  stellarTypes,
  yearRange,
  totalResults,
}: FilterPanelProps) {
  const [expanded, setExpanded] = useState(true);

  const handleDiscoveryMethodChange = (value: string[]) => {
    setFilters((prev) => ({ ...prev, discoveryMethod: value }));
  };

  const handleStellarTypeChange = (value: string[]) => {
    setFilters((prev) => ({ ...prev, stellarType: value }));
  };

  const handleYearChange = (_: Event, value: number | number[]) => {
    setFilters((prev) => ({
      ...prev,
      discoveryYearMin: (value as number[])[0],
      discoveryYearMax: (value as number[])[1],
    }));
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        bgcolor: "grey.50",
        borderRadius: 2,
        border: "1px solid",
        borderColor: "grey.200",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <FilterListIcon color="primary" />
          <Typography variant="h6" fontWeight={600}>
            Filters
          </Typography>
          <Chip
            label={totalResults}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>
      </Box>

      {/* Filter Fields */}
      <Collapse in={expanded}>
        <Box
          sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 3 }}
        >
          {/* Search */}
          <TextField
            label="Search"
            placeholder="Name, host, or facility..."
            size="small"
            value={filters.search}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
            fullWidth
          />

          {/* Discovery Method */}
          <FormControl fullWidth size="small">
            <InputLabel>Discovery Method</InputLabel>
            <Select
              multiple
              value={filters.discoveryMethod}
              label="Discovery Method"
              onChange={(e) =>
                handleDiscoveryMethodChange(e.target.value as string[])
              }
              renderValue={(selected) => (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {discoveryMethods.map((method) => (
                <MenuItem key={method} value={method}>
                  {method}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Stellar Type */}
          <FormControl fullWidth size="small">
            <InputLabel>Stellar Type</InputLabel>
            <Select
              multiple
              value={filters.stellarType}
              label="Stellar Type"
              onChange={(e) =>
                handleStellarTypeChange(e.target.value as string[])
              }
              renderValue={(selected) => (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {stellarTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type} Type
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Discovery Year */}
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Discovery Year:{" "}
              {filters.discoveryYearMin || yearRange.min} -{" "}
              {filters.discoveryYearMax || yearRange.max}
            </Typography>
            <Slider
              value={[
                filters.discoveryYearMin || yearRange.min,
                filters.discoveryYearMax || yearRange.max,
              ]}
              onChange={handleYearChange}
              valueLabelDisplay="auto"
              min={yearRange.min}
              max={yearRange.max}
            />
          </Box>

          {/* Has Planet Mass */}
          <FormControlLabel
            control={
              <Switch
                checked={filters.hasPlanetMass}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    hasPlanetMass: e.target.checked,
                  }))
                }
              />
            }
            label="Has planet mass"
          />

          {/* Has Temperature */}
          <FormControlLabel
            control={
              <Switch
                checked={filters.hasTemperature}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    hasTemperature: e.target.checked,
                  }))
                }
              />
            }
            label="Has temperature data"
          />

          {/* Clear Filters */}
          {(filters.search ||
            filters.discoveryMethod.length > 0 ||
            filters.stellarType.length > 0 ||
            filters.hasPlanetMass ||
            filters.hasTemperature) && (
            <Typography
              variant="body2"
              color="primary"
              sx={{ cursor: "pointer", textAlign: "center" }}
              onClick={() =>
                setFilters({
                  search: "",
                  discoveryMethod: [],
                  discoveryYearMin: null,
                  discoveryYearMax: null,
                  stellarType: [],
                  hasPlanetMass: false,
                  hasTemperature: false,
                })
              }
            >
              Clear all filters
            </Typography>
          )}
        </Box>
      </Collapse>
    </Paper>
  );
}
