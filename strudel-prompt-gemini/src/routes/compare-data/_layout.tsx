import { Box } from '@mui/material';
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { CompareDataProvider } from './-context/ContextProvider';
import { useListQuery } from '../../hooks/useListQuery';

export const Route = createFileRoute('/compare-data/_layout')({
  component: () => <CompareLayout />,
});

function CompareLayout() {
  const { data } = useListQuery({
    dataSource: 'exoplanets.csv',
    queryMode: 'client',
  });

  const columns = [
    { field: 'Planet Name', headerName: 'Planet Name', width: 200 },
    { field: 'Planet Host', headerName: 'Host Star', width: 200 },
    { field: 'Discovery Method', headerName: 'Discovery Method', width: 200 },
    { field: 'Mass', headerName: 'Mass (Earth)', width: 120, isComparisonMetric: true },
    { field: 'Orbital Period Days', headerName: 'Period (Days)', width: 120, isComparisonMetric: true },
    { field: 'Equilibrium Temperature', headerName: 'Temp (K)', width: 120, isComparisonMetric: true },
    { field: 'Orbit Semi-Major Axis', headerName: 'Orbit Axis (au)', width: 120, isComparisonMetric: true },
  ];

  return (
    <CompareDataProvider data={data || []} columns={columns} dataIdField="Id">
      <Box>
        <Outlet />
      </Box>
    </CompareDataProvider>
  );
}
