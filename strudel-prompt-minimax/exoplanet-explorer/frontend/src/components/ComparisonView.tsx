/**
 * Comparison View Component
 *
 * Side-by-side comparison table for up to 4 selected planets.
 */

import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ScienceIcon from "@mui/icons-material/Science";
import { Exoplanet } from "../types";

interface ComparisonViewProps {
  planets: Exoplanet[];
  onRemove: (id: number) => void;
  onClear: () => void;
  formatValue?: (value: number | null, unit: string, precision?: number) => string;
}

export function ComparisonView({
  planets,
  onRemove,
  onClear,
  formatValue = (v: number | null, u: string, p?: number) =>
    v === null ? "—" : `${v.toFixed(p ?? 2)} ${u}`,
}: ComparisonViewProps) {
  if (planets.length < 2) return null;

  const comparisonRows = [
    {
      label: "Discovery",
      icon: <ScienceIcon fontSize="small" />,
      items: [
        { label: "Method", getValue: (p: Exoplanet) => p.discovery_method || "—" },
        { label: "Year", getValue: (p: Exoplanet) => p.discovery_year?.toString() || "—" },
        { label: "Facility", getValue: (p: Exoplanet) => p.discovery_facility || "—" },
      ],
    },
    {
      label: "Physical",
      icon: null,
      items: [
        { label: "Mass (M⊕)", getValue: (p: Exoplanet) => formatValue(p.planet_mass, "M⊕") },
        { label: "Eq. Temp (K)", getValue: (p: Exoplanet) => formatValue(p.equilibrium_temperature, "K") },
        { label: "Insolation (F⊕)", getValue: (p: Exoplanet) => formatValue(p.insolation_flux, "F⊕") },
      ],
    },
    {
      label: "Orbital",
      icon: null,
      items: [
        { label: "Period (days)", getValue: (p: Exoplanet) => formatValue(p.orbital_period_days, "days") },
        { label: "Semi-Major Axis (AU)", getValue: (p: Exoplanet) => formatValue(p.orbit_semi_major_axis, "AU") },
        { label: "Eccentricity", getValue: (p: Exoplanet) => p.eccentricity?.toFixed(4) || "—" },
      ],
    },
    {
      label: "Stellar",
      icon: null,
      items: [
        { label: "Host Star", getValue: (p: Exoplanet) => p.planet_host },
        { label: "Spectral Type", getValue: (p: Exoplanet) => p.spectral_type || "—" },
        { label: "Star Temp (K)", getValue: (p: Exoplanet) => formatValue(p.stellar_temperature, "K", 0) },
        { label: "Star Radius (R☉)", getValue: (p: Exoplanet) => formatValue(p.stellar_radius, "R☉") },
        { label: "Star Mass (M☉)", getValue: (p: Exoplanet) => formatValue(p.stellar_mass, "M☉") },
        { label: "Distance (pc)", getValue: (p: Exoplanet) => formatValue(p.distance, "pc") },
      ],
    },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        bgcolor: "primary.50",
        border: "2px solid",
        borderColor: "primary.200",
        borderRadius: 2,
        mb: 3,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="h6" fontWeight={600}>
            Comparing {planets.length} Planet{planets.length > 1 ? "s" : ""}
          </Typography>
          <Chip
            label={`${planets.length}/4`}
            size="small"
            color={planets.length === 4 ? "warning" : "primary"}
          />
        </Box>
        <Button size="small" onClick={onClear}>
          Clear All
        </Button>
      </Box>

      {/* Comparison Table */}
      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: "grey.100" }}>
              <TableCell sx={{ fontWeight: 600, width: "20%" }}>
                Property
              </TableCell>
              {planets.map((planet) => (
                <TableCell
                  key={planet.id}
                  sx={{ fontWeight: 600, position: "relative" }}
                >
                  <Box sx={{ pr: 4 }}>
                    <Typography variant="body2" fontWeight={600}>
                      {planet.planet_name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {planet.planet_host}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={() => onRemove(planet.id)}
                    sx={{
                      position: "absolute",
                      right: 4,
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {comparisonRows.map((section, idx) => (
              <React.Fragment key={section.label}>
                {/* Section Header */}
                {(idx > 0) && (
                  <TableRow>
                    <TableCell
                      colSpan={planets.length + 1}
                      sx={{ py: 0 }}
                    >
                      <Divider />
                    </TableCell>
                  </TableRow>
                )}
                <TableRow sx={{ bgcolor: "grey.50" }}>
                  <TableCell
                    colSpan={planets.length + 1}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      {section.icon}
                      <Typography variant="subtitle2" fontWeight={600}>
                        {section.label}
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
                {/* Property Rows */}
                {section.items.map((item) => (
                  <TableRow key={item.label}>
                    <TableCell
                      component="th"
                      scope="row"
                      sx={{ fontWeight: 500 }}
                    >
                      {item.label}
                    </TableCell>
                    {planets.map((planet) => (
                      <TableCell key={planet.id}>
                        {item.getValue(planet)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
