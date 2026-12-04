import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Typography,
  Avatar,
  Chip,
  Button,
  Stack,
} from '@mui/material';

import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export default function DataCard({ item, onDetail }) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
      }}
    >
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            <TrendingUpIcon />
          </Avatar>
        }
        title={item.name}
        subheader={item.id.toUpperCase()}
        titleTypographyProps={{
          fontWeight: 600,
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h4"
          color="primary.main"
          fontWeight={700}
          sx={{ overflowWrap: 'anywhere' }}
        >
          {item.formattedValue}
        </Typography>

        <Stack
          direction="row"
          flexWrap="wrap"
          gap={1}
          sx={{ my: 2 }}
        >
          <Chip
            label={item.category}
            color="primary"
            size="small"
            variant="outlined"
          />

          <Chip
            label={item.unit}
            size="small"
          />
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Fecha del indicador: {item.formattedDate}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          startIcon={<InfoOutlinedIcon />}
          onClick={() => onDetail(item)}
        >
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  );
}
