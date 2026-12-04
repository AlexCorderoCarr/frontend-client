import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from '@mui/material';

import { NavLink } from 'react-router-dom';
import ShowChartIcon from '@mui/icons-material/ShowChart';

export default function NavigationBar() {
  const linkStyles = {
    color: 'inherit',
    '&.active': {
      backgroundColor: 'rgba(255,255,255,0.18)',
    },
  };

  return (
    <AppBar position="static" elevation={0}>
      <Toolbar sx={{ flexWrap: 'wrap', gap: 1, py: 1 }}>
        <ShowChartIcon />

        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontWeight: 700 }}
        >
          Indicadores Chile
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            component={NavLink}
            to="/"
            end
            sx={linkStyles}
          >
            Inicio
          </Button>

          <Button
            component={NavLink}
            to="/implementacion"
            sx={linkStyles}
          >
            Implementación
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
