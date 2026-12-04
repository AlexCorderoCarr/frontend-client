import { useState, useMemo } from 'react';

import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Snackbar,
  Chip,
  Stack,
  TextField,
  MenuItem,
  Skeleton,
  Paper,
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import dayjs from 'dayjs';
import 'dayjs/locale/es';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { useData } from '../context/DataContext';
import DataCard from '../components/DataCard';
import DataTable from '../components/DataTable';
import DetailDialog from '../components/DetailDialog';

export default function ImplementationContainer() {
  const {
    items,
    loading,
    error,
    isFallback,
    lastUpdated,
    message,
    refreshData,
  } = useData();

  const [selectedItem, setSelectedItem] = useState(null);
  const [category, setCategory] = useState('Todas');
  const [search, setSearch] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [order, setOrder] = useState('asc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const categories = useMemo(
    () => [
      'Todas',
      ...new Set(items.map((item) => item.category)),
    ],
    [items],
  );

  const filteredItems = useMemo(() => {
    const normalizedSearch = search
      .trim()
      .toLocaleLowerCase('es-CL');

    return items
      .filter((item) => {
        const matchesCategory =
          category === 'Todas' ||
          item.category === category;

        const matchesSearch =
          item.name
            .toLocaleLowerCase('es-CL')
            .includes(normalizedSearch) ||
          item.id
            .toLocaleLowerCase('es-CL')
            .includes(normalizedSearch);

        const matchesDate =
          !selectedDate ||
          selectedDate.format('DD-MM-YYYY') ===
            item.formattedDate;

        return (
          matchesCategory &&
          matchesSearch &&
          matchesDate
        );
      })
      .sort((a, b) => {
        const result = a.name.localeCompare(
          b.name,
          'es',
        );

        return order === 'asc' ? result : -result;
      });
  }, [items, category, search, selectedDate, order]);

  const safePage = Math.min(
    page,
    Math.max(
      0,
      Math.ceil(filteredItems.length / rowsPerPage) - 1,
    ),
  );

  async function handleRefresh() {
    const result = await refreshData();

    setSnackbar({
      open: true,
      message: result.message,
      severity: !result.success
        ? 'error'
        : result.isFallback
          ? 'warning'
          : 'success',
    });
  }

  function handleCloseSnackbar() {
    setSnackbar((previous) => ({
      ...previous,
      open: false,
    }));
  }

  function clearFilters() {
    setCategory('Todas');
    setSearch('');
    setSelectedDate(null);
    setPage(0);
  }

  return (
    <Box className="container py-4">
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography
            variant="h4"
            component="h1"
            fontWeight={700}
          >
            Indicadores económicos
          </Typography>

          <Typography color="text.secondary">
            Datos procesados por el Backend for Frontend
          </Typography>
        </Box>

        <Button
          variant="contained"
          disabled={loading}
          onClick={handleRefresh}
          startIcon={
            loading ? (
              <CircularProgress size={18} />
            ) : (
              <RefreshIcon />
            )
          }
        >
          {loading ? 'Actualizando...' : 'Actualizar datos'}
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
          {items.length > 0 &&
            ' Se conservan los datos obtenidos anteriormente.'}
        </Alert>
      )}

      {isFallback && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {message}
        </Alert>
      )}

      {!loading && !error && !isFallback && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Conexión correcta con el BFF y la API externa.
        </Alert>
      )}

      <Stack
        direction="row"
        flexWrap="wrap"
        gap={1}
        sx={{ mb: 3 }}
      >
        <Chip
          label={`${items.length} indicadores`}
          color="primary"
        />

        <Chip
          label={
            loading
              ? 'Consultando'
              : error
                ? 'BFF desconectado'
                : isFallback
                  ? 'Modo degradado'
                  : 'Fuente disponible'
          }
          color={
            loading
              ? 'default'
              : error
                ? 'error'
                : isFallback
                  ? 'warning'
                  : 'success'
          }
          variant="outlined"
        />

        <Chip
          label={
            lastUpdated
              ? `Última consulta válida: ${dayjs(
                  lastUpdated,
                ).format('DD/MM/YYYY HH:mm:ss')}`
              : 'Sin actualización disponible'
          }
          variant="outlined"
        />
      </Stack>

      <Paper
        variant="outlined"
        sx={{ p: 2, mb: 3, borderRadius: 3 }}
      >
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-4">
            <TextField
              fullWidth
              size="small"
              label="Buscar indicador"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(0);
              }}
            />
          </div>

          <div className="col-12 col-md-3">
            <TextField
              select
              fullWidth
              size="small"
              label="Categoría"
              value={
                categories.includes(category)
                  ? category
                  : 'Todas'
              }
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(0);
              }}
            >
              {categories.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <div className="col-12 col-md-3">
            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              adapterLocale="es"
            >
              <DatePicker
                label="Fecha del indicador"
                value={selectedDate}
                format="DD/MM/YYYY"
                onChange={(value) => {
                  setSelectedDate(value);
                  setPage(0);
                }}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: 'small',
                  },
                }}
              />
            </LocalizationProvider>
          </div>

          <div className="col-12 col-md-2">
            <Button
              fullWidth
              variant="outlined"
              onClick={clearFilters}
            >
              Limpiar
            </Button>
          </div>
        </div>
      </Paper>

      <Typography
        variant="h5"
        fontWeight={600}
        sx={{ mb: 2 }}
      >
        Vista de indicadores
      </Typography>

      {loading && items.length === 0 ? (
        <div className="row g-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="col-12 col-md-6 col-lg-4"
            >
              <Skeleton
                variant="rounded"
                height={230}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="row g-3">
          {filteredItems.map((item) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={item.id}
            >
              <DataCard
                item={item}
                onDetail={setSelectedItem}
              />
            </div>
          ))}
        </div>
      )}

      {!loading && filteredItems.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No existen indicadores que coincidan con los
          filtros seleccionados o no hay datos disponibles.
        </Alert>
      )}

      <Typography
        variant="h5"
        fontWeight={600}
        sx={{ mt: 5, mb: 2 }}
      >
        Tabla comparativa
      </Typography>

      <DataTable
        items={filteredItems}
        onDetail={setSelectedItem}
        page={safePage}
        rowsPerPage={rowsPerPage}
        onPageChange={(_, newPage) => setPage(newPage)}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(Number(event.target.value));
          setPage(0);
        }}
        order={order}
        onSort={() => {
          setOrder((previous) =>
            previous === 'asc' ? 'desc' : 'asc',
          );
          setPage(0);
        }}
      />

      <DetailDialog
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={handleCloseSnackbar}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
