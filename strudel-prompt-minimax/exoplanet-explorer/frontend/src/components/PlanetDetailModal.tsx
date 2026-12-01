/**
 * Planet Detail Modal Component
 *
 * Displays comprehensive details for a single planet in a modal dialog.
 */

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Grid,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ScienceIcon from "@mui/icons-material/Science";
import TimelineIcon from "@mui/icons-material/Timeline";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import ScaleIcon from "@mui/icons-material/Scale";
import { Exoplanet } from "../types";

interface PlanetDetailModalProps {
  planet: Exoplanet | null;
  open: boolean;
  onClose: () => void;
  formatValue?: (value: number | null, unit: string, precision?: number) => string;
}

export function PlanetDetailModal({
  planet,
  open,
  onClose,
  formatValue = (v: number | null, u: string, p?: number) =>
    v === null ? "—" : `${v.toFixed(p ?? 2)} ${u}`,
}: PlanetDetailModalProps) {
  if (!planet) return null;

  const sections = [
    {
      title: "Discovery",
      icon: <ScienceIcon />,
      items: [
        { label: "Discovery Method", value: planet.discovery_method || "—" },
        { label: "Discovery Year", value: planet.discovery_year?.toString() || "—" },
        { label: "Discovery Facility", value: planet.discovery_facility || "—" },
      ],
    },
    {
      title: "Physical Properties",
      icon: <ScaleIcon />,
      items: [
        { label: "Planet Mass", value: formatValue(planet.planet_mass, "M⊕") },
        { label: "Insolation Flux", value: formatValue(planet.insolation_flux, "F⊕") },
        { label: "Equilibrium Temperature", value: formatValue(planet.equilibrium_temperature, "K") },
      ],
    },
    {
      title: "Orbital Properties",
      icon: <TimelineIcon />,
      items: [
        { label: "Orbital Period", value: formatValue(planet.orbital_period_days, "days") },
        { label: "Semi-Major Axis", value: formatValue(planet.orbit_semi_major_axis, "AU") },
        {
          label: "Eccentricity",
          value: planet.eccentricity !== null ? planet.eccentricity.toFixed(4) : "—",
        },
      ],
    },
    {
      title: "Stellar Properties",
      icon: <ThermostatIcon />,
      items: [
        { label: "Host Star", value: planet.planet_host },
        { label: "Spectral Type", value: planet.spectral_type || "—" },
        {
          label: "Stellar Temperature",
          value: formatValue(planet.stellar_temperature, "K", 0),
        },
        { label: "Stellar Radius", value: formatValue(planet.stellar_radius, "R☉") },
        { label: "Stellar Mass", value: formatValue(planet.stellar_mass, "M☉") },
        {
          label: "Metallicity",
          value: planet.stellar_metallicity !== null ? `[Fe/H]: ${planet.stellar_metallicity.toFixed(2)}` : "—",
        },
        {
          label: "Surface Gravity",
          value: planet.stellar_surface_gravity !== null
            ? `log(g): ${planet.stellar_surface_gravity.toFixed(2)}`
            : "—",
        },
        { label: "Distance", value: formatValue(planet.distance, "parsecs") },
        {
          label: "Gaia Magnitude",
          value: planet.gaia_magnitude !== null ? planet.gaia_magnitude.toFixed(2) : "—",
        },
      ],
    },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <ScienceIcon color="primary" />
          <Box>
            <Typography variant="h5" fontWeight={600}>
              {planet.planet_name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Host: {planet.planet_host}
            </Typography>
          </Box>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {/* Summary Chip */}
        <Box sx={{ mb: 2 }}>
          {planet.discovery_year && (
            <Chip
              label={`Discovered ${planet.discovery_year} via ${planet.discovery_method || "unknown"}`}
              color="primary"
              variant="outlined"
            />
          )}
        </Box>

        {/* Detail Sections */}
        <Grid container spacing={3}>
          {sections.map((section) => (
            <Grid item xs={12} md={6} key={section.title}>
              <Paper
                variant="outlined"
                sx={{ p: 2, bgcolor: "grey.50" }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                >
                  <Box sx={{ color: "primary.main" }}>{section.icon}</Box>
                  <Typography variant="h6" fontWeight={600}>
                    {section.title}
                  </Typography>
                </Box>

                <TableContainer>
                  <Table size="small">
                    <TableBody>
                      {section.items.map((item) => (
                        <TableRow key={item.label}>
                          <TableCell
                            component="th"
                            scope="row"
                            sx={{
                              fontWeight: 500,
                              bgcolor: "grey.100",
                              width: "40%",
                            }}
                          >
                            {item.label}
                          </TableCell>
                          <TableCell>{item.value}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
