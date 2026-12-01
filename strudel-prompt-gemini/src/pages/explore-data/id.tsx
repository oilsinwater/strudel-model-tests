import { createFileRoute } from '@tanstack/react-router';
import { Box, Container, Paper, Stack, Typography } from '@mui/material';
import { PageHeader } from '../../components/PageHeader';
import { useDetailQuery } from '../../hooks/useDetailQuery';
import { LabelValueTable } from '@strudel-science/components';

export const Route = createFileRoute('/explore-data/$id')({
  component: DataDetailPage,
});

/**
 * Detail view for a selected row from the` <DataExplorer>` in the explore-data Task Flow.
 */
function DataDetailPage() {
  const { id } = Route.useParams();

  // Define query for this page and fetch data item
  const { data } = useDetailQuery({
    // CUSTOMIZE: detail data source
    dataSource: 'exoplanets.csv',
    // CUSTOMIZE: detail data unique ID field
    dataIdField: 'Id',
    paramId: id,
    // CUSTOMIZE: query mode, 'client' or 'server'
    queryMode: 'client',
    staticParams: null,
  });

  return (
    <Box>
      <PageHeader
        // CUSTOMIZE: page header field
        pageTitle={data ? data['Planet Name'] : 'Planet Details'}
        // CUSTOMIZE: breadcrumb title text
        breadcrumbTitle="Exoplanet Detail"
        sx={{
          marginBottom: 1,
          padding: 2,
        }}
      />
      <Container maxWidth="xl">
        <Stack spacing={3}>
          {/* CUSTOMIZE: detail page content */}
          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6" gutterBottom>Planetary Properties</Typography>
            <LabelValueTable
              rows={[
                { label: 'Planet Name', value: data?.['Planet Name'] },
                { label: 'Host Star', value: data?.['Planet Host'] },
                { label: 'Discovery Method', value: data?.['Discovery Method'] },
                { label: 'Discovery Year', value: data?.['Discovery Year'] },
                { label: 'Discovery Facility', value: data?.['Discovery Facility'] },
                { label: 'Mass (Earth Mass)', value: data?.['Mass'] },
                { label: 'Orbital Period (Days)', value: data?.['Orbital Period Days'] },
                { label: 'Orbit Semi-Major Axis (au)', value: data?.['Orbit Semi-Major Axis'] },
                { label: 'Eccentricity', value: data?.['Eccentricity'] },
                { label: 'Equilibrium Temperature (K)', value: data?.['Equilibrium Temperature'] },
              ]}
            />
          </Paper>

          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6" gutterBottom>Stellar Properties</Typography>
            <LabelValueTable
              rows={[
                { label: 'Spectral Type', value: data?.['Spectral Type'] },
                { label: 'Stellar Effective Temperature (K)', value: data?.['Stellar Effective Temperature'] },
                { label: 'Stellar Radius (Solar Radius)', value: data?.['Stellar Radius'] },
                { label: 'Stellar Mass (Solar Mass)', value: data?.['Stellar Mass'] },
                { label: 'Stellar Metallicity', value: data?.['Stellar Metallicity'] },
                { label: 'Stellar Surface Gravity', value: data?.['Stellar Surface Gravity'] },
                { label: 'Distance (pc)', value: data?.['Distance'] },
                { label: 'Gaia Magnitude', value: data?.['Gaia Magnitude'] },
              ]}
            />
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}
