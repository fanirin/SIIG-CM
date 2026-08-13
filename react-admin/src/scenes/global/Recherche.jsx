import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import axios from "axios";
import { Box, CircularProgress, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { Link, useParams } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";

const Item = ({ to, icon, selected, setSelected }) => (
  <Link to={to} className="text-white text-decoration-none">
    <button
      className="btn "
      onClick={() => {
        setSelected(to);
      }}
    >
      {icon}
    </button>
  </Link>
);

const ItemDel = ({ to, icon, selected, setSelected, numdos }) => (
  <button
    className="btn "
    onClick={() => {
      handleDelete(numdos);
    }}
    data-numdos={numdos}
  >
    {icon}
  </button>
);

const handleDelete = async (numdos) => {
  const confirmed = window.confirm(
    "Êtes-vous sûr de vouloir supprimer ce dossier ?"
  );

  if (confirmed) {
    try {
      await axios.delete("http://localhost:8800/dossier/" + numdos);
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  }
};

const Recherche = () => {
  const [selected, setSelected] = useState("Dashboard");
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { inputValue } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const columns = [
    {
      field: "numdos",
      headerName: "Numéro Dossier",
    },
    {
      field: "idpos",
      headerName: "ID Dépositaire",
      flex: 1,
    },
    {
      field: "objet",
      headerName: "Objet",
      flex: 1,
    },
    {
      field: "exercice",
      headerName: "Exercice",
      flex: 1,
    },
    {
      field: "observation",
      headerName: "Observation",
      flex: 1,
    },
    {
      field: "motif",
      headerName: "Motif",
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      flex: 1,
      align: "center",
      renderCell: (params) => (
        <Box
          width="60%"
          m="0 10 auto"
          p="5px"
          display="flex"
          justifyContent="center"
        >
          <Item
            to={`/updossier/${params.row.numdos}`}
            icon={<EditIcon style={{ color: colors.grey[500] }} className="custom-icon" />}
            selected={selected}
            setSelected={setSelected}
          />
          <ItemDel
            icon={<DeleteIcon style={{ color: colors.redAccent[500] }} className="custom-icon" />}
            numdos={params.row.numdos}
          />
          <Item
            to={`/voirdossier/${params.row.numdos}`}
            icon={<VisibilityIcon style={{ color: colors.blueAccent[300] }} className="custom-icon" />}
            selected={selected}
            setSelected={setSelected}
          />
        </Box>
      ),
    },
  ];

  useEffect(() => {
    const fetchAlldossier = async () => {
      try {
        const response = await axios.get(`http://localhost:8800/recherche/${inputValue}`);
        setData(response.data);
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAlldossier();
  }, [inputValue]);

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Recherche de dossier(s)" subtitle="Voir le Résultat de recherche de dossier par le nom du dépositaire" />
      </Box>
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
          <CircularProgress />
        </Box>
      ) : (
        <Box
          m="40px 0 0 0"
          height="60vh"
          sx={{
            "& .MuiDataGrid-root": {
              border: "none",
            },
            "& .MuiDataGrid-cell": {
              borderBottom: "none",
            },
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: colors.greenAccent[800],
              borderBottom: "none",
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: colors.primary[400],
            },
            "& .MuiDataGrid-footerContainer": {
              borderTop: "none",
              backgroundColor: colors.greenAccent[800],
            },
            "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
              color: `${colors.grey[100]} !important `,
            },
          }}
        >
          <DataGrid rows={data} columns={columns} getRowId={(row) => row.numdos} components={{ Toolbar: GridToolbar }} />
        </Box>
      )}
    </Box>
  );
};

export default Recherche;
