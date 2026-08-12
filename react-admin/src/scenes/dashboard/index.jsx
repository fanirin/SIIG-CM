import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import Header from "../../components/Header"; 
import FolderIcon from '@mui/icons-material/Folder';
import StopIcon from '@mui/icons-material/Stop';
import PersonOutlinedIcon  from "@mui/icons-material/PersonOutlined";
import DeleteIcon from '@mui/icons-material/Delete';
import BarChart from "../../components/BarChart";
import StatBox from "../../components/StatBox"; 
import { DataGrid} from "@mui/x-data-grid"; 
import { useEffect, useState } from "react";
import axios from "axios"; 

const Dashboard = () =>{
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);

    const colomns = [
        {
            field : "numdos",
            headerName :"Numdos",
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
    ]
    const [dossierData, setDossierData] = useState([]);
    const [nombreTotal, setNombreTotal] = useState(0);
    const [nombreTot, setNombreTot] = useState(0);
    const [nbDossiersSansCaracteres, setNbDossiersSansCaracteres] = useState();
    const [nbRejeter, setNbRejeter] = useState();

    useEffect(() => {
        const fetchAlldossier = async () => {
          try {
            const response = await axios.get("http://localhost:8800/dossierRec");

            const res = await axios.get("http://localhost:8800/dossierNombre"); 
            setNombreTotal(res.data); 
            const req = await axios.get("http://localhost:8800/depositNombre"); 
            setNombreTot(req.data); 
            const rep = await axios.get('http://localhost:8800/nbDossiersSansCaracteres');
            setNbDossiersSansCaracteres(rep.data);
            const resp = await axios.get('http://localhost:8800/rejeter');
            setNbRejeter(resp.data);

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
    var pNt =(nbDossiersSansCaracteres / nombreTotal )  ; 
    var pNtp =(nbDossiersSansCaracteres / nombreTotal ) * 100 ; 
    var ptp =100 - (nbDossiersSansCaracteres / nombreTotal ) * 100 ; 
    var pt =1 - (nbDossiersSansCaracteres / nombreTotal )  ; 
    var rj = (nbRejeter / nombreTotal) * 100; 
    var rjt = 1 - (nbRejeter / nombreTotal); 
    rj = rj.toFixed(2);
    rj = parseFloat(rj);
    pNtp = pNtp.toFixed(2);
    pNtp = parseFloat(pNtp);
    ptp = ptp.toFixed(2);
    ptp = parseFloat(ptp);
    return(
        <Box m="20px" > 
            <Box display="flex" justifyContent="space-between" alignItems="center" >
                <Header title="Tableau de Bord" subtitle="Bienvenu sur le tableau de bord" />
            </Box> 

            {/* Grid AND Chart */}
            <Box
            display="grid"
            gridTemplateColumns="repeat(12, 1fr)"
            gridAutoRows="140px"
            gap="20px"
            >
                {/* ROW 1 */}
                <Box
                gridColumn="span 3"
                backgroundColor={colors.primary[400]}
                display="flex"
                alignItems="center"
                justifyContent="center"
                >
                    <StatBox 
                        title={nombreTotal}
                        subtitle="Dossier(s)"
                        progress={pt}
                        increase={`+${ptp}%`}
                        icon={<FolderIcon
                            sx={{
                                color: colors.greenAccent[600],
                                fontSize:'26px'
                            }}
                        />}
                    />
                </Box>
                <Box
                gridColumn="span 3"
                backgroundColor={colors.primary[400]}
                display="flex"
                alignItems="center"
                justifyContent="center"
                >
                    <StatBox 
                        title={nbDossiersSansCaracteres}
                        subtitle="Dossier(s) non traiter"
                        progress={pNt}
                        increase={`+${pNtp}%`}
                        icon={<StopIcon
                            sx={{
                                color: colors.greenAccent[600],
                                fontSize:'26px'
                            }}
                        />}
                    />
                </Box>
                <Box
                gridColumn="span 3"
                backgroundColor={colors.primary[400]}
                display="flex"
                alignItems="center"
                justifyContent="center"
                >
                    <StatBox 
                        title={nbRejeter}
                        subtitle="Dossier(s) Rejeter"
                        progress={rjt}
                        increase={`+${rj}%`}
                        icon={<DeleteIcon
                            sx={{
                                color: colors.greenAccent[600],
                                fontSize:'26px'
                            }}
                        />}
                    />
                </Box>
                <Box
                gridColumn="span 3"
                backgroundColor={colors.primary[400]}
                display="flex"
                alignItems="center"
                justifyContent="center"
                >
                    <StatBox 
                        title={nombreTot}
                        subtitle="Dépositaire(s)"
                        progress="1"
                        increase="100%"
                        icon={<PersonOutlinedIcon
                            sx={{
                                color: colors.greenAccent[600],
                                fontSize:'26px'
                            }}
                        />}
                    />
                </Box>
                {/* ROW 2 */}
                <Box
                gridColumn="span 8"
                gridRow="span 2"
                backgroundColor={colors.primary[400]}
                >
                    <BarChart/>
                </Box>
                <Box
                gridColumn="span 4"
                gridRow="span 2"
                backgroundColor={colors.primary[400]}
                >
                    <Typography 
                    variant="h6"
                    sx={{
                        textAlign:"center"
                    }}
                    >
                        Dossiers Récents
                    </Typography>
                    <Box
                    margin="5px"
                    > 
                        <DataGrid
                        rows={dossierData}
                        columns={colomns}
                        getRowId={(row) => row.numdos}  
                        />
                    </Box>
                </Box>
            </Box>

        </Box>
        )
}

export default Dashboard;