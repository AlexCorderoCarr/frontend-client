import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Chip,
  Stack,
  Divider,
} from '@mui/material';

export default function DetailDialog({ item, onClose }) {
  return (
    <Dialog
      open={Boolean(item)}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="indicator-dialog-title"
    >
      {item && (
        <>
          <DialogTitle id="indicator-dialog-title">
            {item.name}
          </DialogTitle>

          <DialogContent dividers>
            <Stack spacing={2}>
              <Typography
                variant="h3"
                color="primary.main"
                fontWeight={700}
              >
                {item.formattedValue}
              </Typography>

              <Chip
                label={item.category}
                color="primary"
                sx={{ alignSelf: 'flex-start' }}
              />

              <Divider />

              <Typography>
                <strong>Código:</strong> {item.id}
              </Typography>

              <Typography>
                <strong>Valor numérico:</strong> {item.value}
              </Typography>

              <Typography>
                <strong>Unidad:</strong> {item.unit}
              </Typography>

              <Typography>
                <strong>Fecha del indicador:</strong>{' '}
                {item.formattedDate}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Información procesada por el BFF NestJS.
              </Typography>
            </Stack>
          </DialogContent>

          <DialogActions>
            <Button onClick={onClose} variant="contained">
              Cerrar
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}
