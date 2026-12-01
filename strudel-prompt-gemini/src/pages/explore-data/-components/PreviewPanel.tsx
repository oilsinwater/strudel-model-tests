import React from 'react';
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { DataGrid } from '@mui/x-data-grid';
import { AppLink } from '../../../components/AppLink';
import { LabelValueTable } from '@strudel-science/components';

/**
 * Placeholder columns for related data table
 */
const relatedColumns = [
  {
    field: 'id',
    headerName: 'ID',
    width: 50,
  },
  {
    field: 'attr1',
    headerName: 'Attribute 1',
    width: 100,
  },
  {
    field: 'attr2',
    headerName: 'Attribute 2',
    width: 100,
  },
  {
    field: 'attr3',
    headerName: 'Attribute 3',
    width: 100,
  },
];

/**
 * Placeholder rows for related data table
 */
const emptyRows = Array(25).fill(0);
const relatedRows = emptyRows.map((d, i) => {
  return { id: i, attr1: 'value', attr2: 'value', attr3: 'value' };
});

interface PreviewPanelProps {
  /**
   * Data for the selected row from the main table
   */
  previewItem: any;
  /**
   * Function to handle hiding
   */
  onClose: () => void;
}

/**
 * Panel to show extra information about a row in a separate panel
 * next to the `<DataTablePanel>`.
 */
export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  previewItem,
  onClose,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        height: '100%',
        padding: 2,
      }}
    >
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Stack direction="row">
            <Typography variant="h6" component="h3" flex={1}>
              <AppLink to="/explore-data/$id" params={{ id: previewItem.Id }}>
                {previewItem['Planet Name']}
              </AppLink>
            </Typography>
            <IconButton size="small" onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Typography variant="body2">
            Row description, subtitle, or helper text.
          </Typography>
        </Stack>
        <Box>
          <Typography fontWeight="medium" mb={1}>
            Planet Quick Stats
          </Typography>
          <LabelValueTable
            rows={[
              { label: 'Host Star', value: previewItem['Planet Host'] },
              { label: 'Mass', value: previewItem['Mass'] },
              { label: 'Orbital Period', value: previewItem['Orbital Period Days'] },
              { label: 'Discovery Method', value: previewItem['Discovery Method'] },
            ]}
          />
        </Box>
        <Box>
          <Typography fontWeight="medium" mb={1}>
            Discovery Information
          </Typography>
          <LabelValueTable
            rows={[
              { label: 'Year', value: previewItem['Discovery Year'] },
              { label: 'Facility', value: previewItem['Discovery Facility'] },
            ]}
          />
        </Box>
        <Stack direction="row" spacing={1}>
          <AppLink to="/explore-data/$id" params={{ id: previewItem.Id }}>
            <Button variant="contained">View full details</Button>
          </AppLink>
        </Stack>
      </Stack>
    </Paper>
  );
};
