import { Link as RouterLink } from "react-router-dom";
import { Button, Chip, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import useFetch from "../lib/useFetch";
import { listProducts } from "./api-product";
import { Async } from "../core/Loading";
import PageHeader from "../core/PageHeader";
import DeleteProduct from "./DeleteProduct";
import { money } from "../lib/format";

export default function ManageProducts() {
  const { data, loading, error, reload } = useFetch(() => listProducts(), []);

  return (
    <>
      <PageHeader
        title="Products"
        subtitle={data ? `${data.length} products` : ""}
        action={<Button component={RouterLink} to="/admin/products/new" variant="contained" startIcon={<AddIcon />}>New product</Button>}
      />
      <Async loading={loading} error={error}>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow><TableCell>Name</TableCell><TableCell>Category</TableCell><TableCell>Sizes</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow>
            </TableHead>
            <TableBody>
              {(data || []).map((p) => (
                <TableRow key={p._id} hover>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.categoryId?.name || "-"}</TableCell>
                  <TableCell>{p.sizes.map((s) => `${s.label} ${money(s.price)}`).join(" · ")}</TableCell>
                  <TableCell><Chip size="small" label={p.isActive ? "Visible" : "Hidden"} color={p.isActive ? "success" : "default"} /></TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit"><IconButton component={RouterLink} to={`/admin/products/${p._id}/edit`} aria-label={`Edit ${p.name}`}><EditIcon /></IconButton></Tooltip>
                    <DeleteProduct product={p} onDeleted={reload} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Async>
    </>
  );
}

