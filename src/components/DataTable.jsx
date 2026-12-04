import {
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  TableSortLabel,
  Chip,
  Button,
} from '@mui/material';

export default function DataTable({
  items,
  onDetail,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  order,
  onSort,
}) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 3 }}>
      <TableContainer>
        <Table aria-label="Tabla de indicadores económicos">
          <TableHead>
            <TableRow>
              <TableCell sortDirection={order}>
                <TableSortLabel
                  active
                  direction={order}
                  onClick={onSort}
                >
                  Indicador
                </TableSortLabel>
              </TableCell>

              <TableCell>Categoría</TableCell>
              <TableCell>Unidad</TableCell>
              <TableCell align="right">Valor</TableCell>
              <TableCell>Fecha</TableCell>
              <TableCell>Acción</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items
              .slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage,
              )
              .map((item) => (
                <TableRow hover key={item.id}>
                  <TableCell>{item.name}</TableCell>

                  <TableCell>
                    <Chip
                      label={item.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell>{item.unit}</TableCell>

                  <TableCell align="right">
                    {item.formattedValue}
                  </TableCell>

                  <TableCell>
                    {item.formattedDate}
                  </TableCell>

                  <TableCell>
                    <Button
                      size="small"
                      onClick={() => onDetail(item)}
                    >
                      Detalle
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No hay indicadores disponibles.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={items.length}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 15]}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
        labelRowsPerPage="Filas por página"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} de ${count}`
        }
      />
    </Paper>
  );
}
