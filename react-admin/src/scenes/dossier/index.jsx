import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import axios from "axios";
import {  Box, colors, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";  
import { Link } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit"; 
import AddIcon from "@mui/icons-material/Add";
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
  
  const Item1 = ({ to, icon, text, setSelected }) => (
    <Link to={to} className="text-white text-decoration-none">
      <button
        className="btn"
        onClick={() => {
          setSelected(to);
        }}
      >
        {icon} <span style={{color: colors.grey[500]}} > {text} </span> 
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
    const confirmed = window.confirm("Êtes-vous sûr de vouloir supprimer ce dossier ?");
  
    if (confirmed) {
      try {
        await axios.delete("http://localhost:8800/dossier/" + numdos); 
        await axios.delete("http://localhost:8800/dossierFcc/" + numdos);  
        await axios.delete("http://localhost:8800/dossierNom/" + numdos); 
        await axios.delete("http://localhost:8800/dossierBor/" + numdos);  
        await axios.delete("http://localhost:8800/dossierApp/" + numdos); 
        window.location.reload();
      } catch (err) {
        console.error(err);
      }
    }
  };
  

const Dossier = () => {
    const [selected, setSelected] = useState('Dashboard');
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const colomns = [
        {
            field : "numdos",
            headerName :"Numéro Dossier", 
            flex: 1,  
        }, 
        {
            field:"idpos",
            headerName:"ID Dépositaire",
            flex: 1,  
        },
        {
          field:"objet",
          headerName:"Objet",
          flex: 1,  
        }, 
        {
            field:"exercice", 
            headerName:"Execice", 
            flex: 1,
        },
        {
            field:"observation", 
            headerName:"Observation",
            flex:1,
        }, 
        {
            field:"motif", 
            headerName:"Motif",
            flex:1,
        },
        {
            field:"action", 
            headerName:"Action",
            flex:1, 
            align: "center",
            renderCell:(params)=>(
                <Box
                    width="60%"
                    m = "0 10 auto"
                    p="5px"
                    display="flex"
                    justifyContent="center"
                >
                    <Item 
                        to={`/updossier/${params.row.numdos}`}
                        icon={<EditIcon style={{ color: colors.grey[500]}} className="custom-icon"  />}
                        selected={selected}
                        setSelected={setSelected}
                    />
                    <ItemDel 
                        icon={<DeleteIcon style={{ color: colors.redAccent[500]}} className="custom-icon"  />} 
                        numdos={params.row.numdos}
                    />
                    <Item 
                        to={`/voirdossier/${params.row.numdos}`}
                        icon={<VisibilityIcon style={{ color: colors.blueAccent[300]}} className="custom-icon"  />}
                        selected={selected}
                        setSelected={setSelected}
                    />
                </Box>
            )
        },
    ]


    const [dossierData, setDossierData] = useState([]);
    useEffect(() => {
        const fetchAlldossier = async () => {
          try {
            const response = await axios.get("http://localhost:8800/dossier");

            if (Array.isArray(response.data)) {
              setDossierData(response.data);
              
            } else {
              console.error("La réponse n'est pas un tableau :", response.data);
            }
          } catch (error) {
            console.error("Erreur lors de la récupération des données :", error);
          }
        };
        fetchAlldossier();
      }, []);

    return (
        <Box m="20px" >
            <Header title="Dossier" subtitle="Gestion des dossiers" ></Header>
            <Box>
              <Item1 
                to={`/addossier`}
                text="Ajouter"
                icon={<AddIcon style={{ color: colors.grey[500]}} className="custom-icon"  />}
                selected={selected}
                setSelected={setSelected}
              />
              
            </Box>
            <Box
                m="40px 0 0 0"
                height="60vh"
                sx={{
                    "& .MuiDataGrid-root" : {
                        border: "none"
                    },
                    "& .MuiDataGrid-cell":{
                        borderBottom: "none"
                    },  
                    "& .MuiDataGrid-columnHeaders":{ 
                      backgroundColor: colors.greenAccent[800], 
                      borderBottom: "none"
                  },   
                  "& .MuiDataGrid-virtualScroller":{
                      backgroundColor: colors.primary[400]
                  },
                  "& .MuiDataGrid-footerContainer":{
                      borderTop: "none",
                      backgroundColor: colors.greenAccent[800]
                  },
                  "& .MuiDataGrid-toolbarContainer .MuiButton-text":{
                      color: `${colors.grey[100]} !important `
                  }
                    
                }}
            >
                
                <DataGrid
                rows={dossierData}
                columns={colomns}
                getRowId={(row) => row.numdos}
                components={{Toolbar: GridToolbar}}
                />
            </Box>
        </Box>
    );
};

export default Dossier;
