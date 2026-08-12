import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import axios from "axios";
import {  Box, colors, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";  
import { Link } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit"; 
import AddIcon from "@mui/icons-material/Add"; 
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

  const ItemDel = ({ to, icon, selected, setSelected, idpos }) => (
    <button
      className="btn "
      onClick={() => {
        handleDelete(idpos);
      }}
      data-idpos={idpos}
    >
      {icon}
    </button>
  );
  
  const handleDelete = async (idpos) => {
    const confirmed = window.confirm("Êtes-vous sûr de vouloir supprimer ce depositaire ?");
  
    if (confirmed) {
      try {
        await axios.delete("http://localhost:8800/depositaire/" + idpos); 
        window.location.reload();
      } catch (err) {
        console.error(err);
      }
    }
  };
  

const Depositaire = () => {
    const [selected, setSelected] = useState('Dashboard');
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const colomns = [ 
      {
        field:"idpos",
        headerName:"ID Dépositaire",
        flex: 1,  
      },
      {
        field : "nom", 
        headerName:"Nom ",
        flex: 1,
        cellClassName: "Localisation-colomn--cell"
      },
      {
            field:"prenom", 
            headerName:"Prénom ", 
            flex: 1,
        },
        {
            field:"id_etab", 
            headerName:"Identifiant de l'Etablissement",
            flex:1, 
        },
        {
            field:"telephone", 
            headerName:"Numéro Téléphone",
            flex:1,
        },    
        {
            field:"action", 
            headerName:"Action",
            flex:1, 
            align: "left",
            renderCell:(params)=>(
                <Box
                    width="60%"
                    m = "0 10 auto"
                    p="5px"
                    display="flex"
                    justifyContent="left"
                >
                    <Item 
                        to={`/updepositaire/${params.row.idpos}`}
                        icon={<EditIcon style={{ color: colors.grey[500]}} className="custom-icon"  />}
                        selected={selected}
                        setSelected={setSelected}
                    />
                    <ItemDel 
                        icon={<DeleteIcon style={{ color: colors.redAccent[500]}} className="custom-icon"  />} 
                        idpos={params.row.idpos}
                    /> 
                </Box>
            )
        },
    ]


    const [dossierData, setDossierData] = useState([]);
    useEffect(() => {
        const fetchAlldossier = async () => {
          try {
            const response = await axios.get("http://localhost:8800/depositaire");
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
            <Header title="Dépositaire" subtitle="Gestion des dépositaires" ></Header>
            <Box>
              <Item1 
                to={`/addepositaire`}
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
                getRowId={(row) => row.idpos}
                components={{Toolbar: GridToolbar}}
                />
            </Box>
        </Box>
    );
};

export default Depositaire;
