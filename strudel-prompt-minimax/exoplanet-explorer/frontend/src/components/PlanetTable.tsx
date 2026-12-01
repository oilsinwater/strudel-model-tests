/**
 * Planet Table Component
 *
 * Displays planets in a Material UI DataGrid with sorting and filtering.
 */

import {
  DataGrid,
  GridColDef,
  GridRenderCellParams,
  GridToolbar,
} from "@mui/x-data-grid";
import {
  Box,
  Checkbox,
  Chip,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import { Exoplanet } from "../types";

interface PlanetTableProps {
  planets: Exoplanet[];
  selectedIds: Set<number>;
  onSelect: (id: number) => void;
  onViewDetails: (planet: Exoplanet) => void;
  formatValue?: (value: number | null, unit: string) => string;
}

export function PlanetTable({
  planets,
  selectedIds,
  onSelect,
  onViewDetails,
  formatValue = (v: number | null, u: string) =>
    v === null ? "—" : v >= 1000 ? `${(v / 1000).toFixed(2)}k${u ? ` ${u}` : ""}` : `${v.toFixed(2)}${u ? ` ${u}` : ""}`,
}: PlanetTableProps) {
  const columns: GridColDef[] = [
    {
      field: "select",
      headerName: "",
      width: 50,
      renderCell: (params: GridRenderCellParams) => (
        <Tooltip
          title={
            selectedIds.has(params.row.id)
              ? "Remove from comparison"
              : "Add to comparison"
          }
        >
          <Checkbox
            checked={selectedIds.has(params.row.id)}
            onChange={() => onSelect(params.row.id)}
            disabled={!selectedIds.has(params.row.id) && selectedIds.size >= 4}
          />
        </Tooltip>
      ),
    },
    {
      field: "planet_name",
      headerName: "Planet Name",
      width: 180,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          <Typography variant="body2" fontWeight={600}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.planet_host}
          </Typography>
        </Box>
      ),
    },
    {
      field: "discovery_method",
      headerName: "Discovery Method",
      width: 140,
      renderCell: (params: GridRenderCellParams) => (
        <Chip
          label={params.value || "Unknown"}
          size="small"
          variant="outlined"
        />
      ),
    },
    {
      field: "discovery_year",
      headerName: "Year",
      width: 80,
      type: "number",
      valueFormatter: (params) => params.value || "—",
    },
    {
      field: "planet_mass",
      headerName: "Mass (M⊕)",
      width: 100,
      type: "number",
      valueFormatter: (params) => formatValue(params.value, "M⊕"),
    },
    {
      field: "equilibrium_temperature",
      headerName: "Eq. Temp (K)",
      width: 110,
      type: "number",
      valueFormatter: (params) => formatValue(params.value, "K"),
    },
    {
      field: "orbital_period_days",
      headerName: "Period (days)",
      width: 110,
      type: "number",
      valueFormatter: (params) => formatValue(params.value, "days"),
    },
    {
      field: "eccentricity",
      headerName: "Eccentricity",
      width: 100,
      type: "number",
      valueFormatter: (params) =>
        params.value !== null ? params.value.toFixed(3) : "—",
    },
    {
      field: "stellar_temperature",
      headerName: "Star Temp (K)",
      width: 110,
      type: "number",
      valueFormatter: (params) => formatValue(params.value, "K"),
    },
    {
      field: "actions",
      headerName: "",
      width: 60,
      renderCell: (params: GridRenderCellParams) => (
        <Tooltip title="View details">
          <IconButton size="small" onClick={() => onViewDetails(params.row)}>
            <InfoIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  return (
    <DataGrid
      rows={planets}
      columns={columns}
      pageSizeOptions={[10, 25, 50, 100]}
      initialState={{
        pagination: { paginationModel: { pageSize: 25 } },
      }}
      disableRowSelectionOnClick
      slots={{ toolbar: GridToolbar }}
      slotProps={{
        toolbar: {
          showQuickFilter: true,
          quickFilterProps: { debounceMs: 300 },
        },
      }}
      sx={{
        border: "none",
        "& .MuiDataGrid-cell": {
          borderColor: "grey.100",
        },
        "& .MuiDataGrid-columnHeaders": {
          bgcolor: "grey.50",
          borderColor: "grey.200",
        },
      }}
    />
  );
}
