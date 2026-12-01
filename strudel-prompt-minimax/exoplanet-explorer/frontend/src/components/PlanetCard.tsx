/**
 * Planet Card Component
 *
 * Displays a single planet in a card format with key properties.
 */

import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Checkbox,
} from "@mui/material";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import InfoIcon from "@mui/icons-material/Info";
import ScienceIcon from "@mui/icons-material/Science";
import { Exoplanet } from "../types";

interface PlanetCardProps {
  planet: Exoplanet;
  isSelected: boolean;
  onSelect: () => void;
  onViewDetails: () => void;
  maxSelection: number;
  formatValue?: (value: number | null, unit: string) => string;
}

export function PlanetCard({
  planet,
  isSelected,
  onSelect,
  onViewDetails,
  maxSelection,
  formatValue = (v: number | null, u: string) =>
    v === null ? "—" : v >= 1000 ? `${(v / 1000).toFixed(1)}k ${u}` : `${v.toFixed(2)} ${u}`,
}: PlanetCardProps) {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.2s ease",
        border: isSelected ? "2px solid" : "1px solid",
        borderColor: isSelected ? "primary.main" : "grey.200",
        bgcolor: isSelected ? "primary.50" : "background.paper",
        "&:hover": {
          boxShadow: 3,
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 1,
          }}
        >
          <Box>
            <Typography
              variant="h6"
              component="div"
              fontWeight={600}
              lineHeight={1.2}
            >
              {planet.planet_name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Host: {planet.planet_host}
            </Typography>
          </Box>
          <Tooltip
            title={isSelected ? "Remove from comparison" : "Add to comparison"}
          >
            <Checkbox
              icon={<CompareArrowsIcon />}
              checkedIcon={<CompareArrowsIcon />}
              checked={isSelected}
              onChange={onSelect}
              color="primary"
              disabled={!isSelected && maxSelection >= 4}
            />
          </Tooltip>
        </Box>

        {/* Chips */}
        <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap", mb: 2 }}>
          <Chip
            icon={<ScienceIcon sx={{ fontSize: 14 }} />}
            label={planet.discovery_method || "Unknown"}
            size="small"
            color="primary"
            variant="outlined"
          />
          {planet.discovery_year && (
            <Chip
              label={planet.discovery_year.toString()}
              size="small"
              variant="outlined"
            />
          )}
        </Box>

        {/* Properties Grid */}
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Mass (Earth)
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatValue(planet.planet_mass, "M⊕")}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Temp (K)
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatValue(planet.equilibrium_temperature, "K")}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Period (days)
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatValue(planet.orbital_period_days, "days")}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Star Temp (K)
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatValue(planet.stellar_temperature, "K")}
            </Typography>
          </Box>
        </Box>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ pt: 0 }}>
        <IconButton size="small" onClick={onViewDetails} sx={{ ml: "auto" }}>
          <InfoIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
}
