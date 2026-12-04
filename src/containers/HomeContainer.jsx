import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  Stack,
  Paper,
} from '@mui/material';

import { Link } from 'react-router-dom';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StorageIcon from '@mui/icons-material/Storage';
import LanguageIcon from '@mui/icons-material/Language';
import DevicesIcon from '@mui/icons-material/Devices';

const members = [
  {
    name: '[Alex Patricio Cordero Carreño]',
    role: '[21571542-6]',
    email: '[acordero@usm.cl]',
    initials: 'AC',
  },
];

const layers = [
  {
    title: 'Frontend',
    description:
      'React 19, Material UI, Context API y React Router.',
    Icon: DevicesIcon,
  },
  {
    title: 'Backend for Frontend',
    description:
      'NestJS, Axios, DTOs, Mapper y mecanismos de resiliencia.',s
    Icon: StorageIcon,
  },
  {
    title: 'API pública',
    description:
      'Indicadores económicos de Chile proporcionados por mindicador.cl.',
    Icon: LanguageIcon,
  },
];

export default function HomeContainer() {
  return (
    <Box className="container py-5">
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 6 },
          bgcolor: 'primary.main',
          color: 'white',
          borderRadius: 4,
        }}
      >
        <Chip
          label="Taller Frontend & BFF · USM"
          sx={{
            color: 'white',
            bgcolor: 'rgba(255,255,255,0.15)',
            mb: 2,
          }}
        />

        <Typography
          variant="h3"
          component="h1"
          fontWeight={700}
          gutterBottom
        >
          Indicadores Económicos de Chile
        </Typography>

        <Typography variant="h6" fontWeight={400}>
          Plataforma de consulta de indicadores económicos
          mediante una arquitectura desacoplada y resiliente.
        </Typography>

        <Typography sx={{ my: 3 }}>
          El BFF consulta la API pública, normaliza sus datos
          y entrega una respuesta adaptada al frontend.
          Si la fuente externa falla, el sistema utiliza una
          respuesta degradada sin interrumpir la aplicación.
        </Typography>

        <Button
          component={Link}
          to="/implementacion"
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          sx={{
            bgcolor: 'white',
            color: 'primary.main',
            '&:hover': { bgcolor: '#e8eef7' },
          }}
        >
          Explorar indicadores
        </Button>
      </Paper>

      <Typography
        variant="h5"
        fontWeight={700}
        sx={{ mt: 5, mb: 3 }}
      >
        Arquitectura del proyecto
      </Typography>

      <div className="row g-3">
        {layers.map(({ title, description, Icon }) => (
          <div
            key={title}
            className="col-12 col-md-4"
          >
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardContent>
                <Icon color="primary" fontSize="large" />

                <Typography
                  variant="h6"
                  fontWeight={600}
                  sx={{ my: 1 }}
                >
                  {title}
                </Typography>

                <Typography color="text.secondary">
                  {description}
                </Typography>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <Typography
        variant="h5"
        fontWeight={700}
        sx={{ mt: 5, mb: 3 }}
      >
        Integrantes del equipo
      </Typography>

      <div className="row g-3">
        {members.map((member) => (
          <div
            className="col-12 col-md-6"
            key={member.email}
          >
            <Card variant="outlined">
              <CardContent>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      bgcolor: 'primary.main',
                    }}
                  >
                    {member.initials}
                  </Avatar>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="h6"
                      fontWeight={600}
                    >
                      {member.name}
                    </Typography>

                    <Chip
                      label={`Rol USM: ${member.role}`}
                      size="small"
                      sx={{ my: 1 }}
                    />

                    <Typography
                      variant="body2"
                      sx={{ overflowWrap: 'anywhere' }}
                    >
                      {member.email}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </Box>
  );
}
