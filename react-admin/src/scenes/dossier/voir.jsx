import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import { useParams, useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { Box, Button, CardContent, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";

const Voirdossier = () => {
    const { numdos } = useParams();
    const headerTitle = `Dossier numéro : ${numdos}`;
 
    const theme = useTheme();
    const colors = tokens(theme.palette.mode); 
     
    const tableCellStyle = { 
      padding: "12px",
    }; 

    const tableCellStyles = { 
      padding: "10px",
    }; 

    const [data, setdata] = useState() 
    const [id, setId] = useState()
    const navigate = useNavigate() 
    const [depoData, setDepoData] = useState(null);
    const [bordereau, setbordereau] = useState(); 
    const [fcc, setfcc] = useState(); 
    const [app, setapp] = useState(); 
    const [date_arr, setDate_arr] = useState();
    const [observ, setObserv] = useState([0]);
    const [dates , setDates] = useState();
    const [datearcf , setDatearcf] = useState();
    const [datesortie , setDatesortie] = useState();
    const [scf, setscf] = useState();
    const [acf, setacf] = useState();
    const [far, setfar] = useState();
    const [bor, setbor] = useState();
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await axios.get(`http://localhost:8800/doss/`+numdos);

          const rep = await axios.get(`http://localhost:8800/date_ar/`+numdos); 
          const donne = rep.data; 
          const rq = await axios.get(`http://localhost:8800/dos/${numdos}`);
          const resp = await axios.get(`http://localhost:8800/datesortie/${numdos}`);
          const res = await axios.get(`http://localhost:8800/datearcf/${numdos}`);
          const ress = await axios.get(`http://localhost:8800/datefin/${numdos}`);
          if(Array.isArray(rq.data)&& rq.data.length>0){
            setObserv(rq.data[0])
          }
          if(donne && donne.length>0){
            setDate_arr(donne[0].date_arrive)
          }
          if(Array.isArray(resp.data) && resp.data.length>0){
            setDates(resp.data[0].sortie_cf)
          } 
          if(Array.isArray(res.data) && res.data.length>0){
            setDatearcf(res.data[0].arrive_cf)
          }
          if(Array.isArray(ress.data) && ress.data.length>0){
            setDatesortie(ress.data[0].date_sortie)
          }
          if (Array.isArray(response.data) && response.data.length > 0) {
            const dossierdata = (response.data[0]);   
            setdata(dossierdata)
  
            const idposValue = dossierdata.idpos;
            setId(idposValue) 
          } else {
            console.error("Aucune donnée trouvée pour le numéro de dossier spécifié.");
          }
          
        } catch (error) {
          console.error('Erreur de récupération des données:', error);
        }
      };
      fetchData();
    }, [numdos]);  
    useEffect(()=>{
      const fetchbor = async ()=>{
        try{
          const res = await axios.get(`http://localhost:8800/bordereau/${numdos}`);
          const rep = await axios.get(`http://localhost:8800/fcc/${numdos}`);
          const req = await axios.get("http://localhost:8800/appreciation/"+numdos); 
          const q = await axios.get("http://localhost:8800/date_scf/"+numdos); 
          const qr = await axios.get("http://localhost:8800/date_acf/"+numdos); 
          const rq = await axios.get("http://localhost:8800/date_far/"+numdos); 
          const rqr = await axios.get("http://localhost:8800/date_bordo/"+numdos); 
          if(Array.isArray(res.data)&& res.data.length>0){
            setbordereau(res.data[0])
          }
          if(Array.isArray(rep.data)&& rep.data.length>0){
            setfcc(rep.data[0])
          }
          if(Array.isArray(req.data)&& req.data.length>0){
            setapp(req.data[0])
          }
          if(Array.isArray(q.data)&& q.data.length>0){
            setscf(q.data[0])
          }
          if(Array.isArray(qr.data)&& qr.data.length>0){
            setacf(qr.data[0])
          }
          if(Array.isArray(rq.data)&& rq.data.length>0){
            setfar(rq.data[0])
          }
          if(Array.isArray(rqr.data)&& rqr.data.length>0){
            setbor(rqr.data[0])
          }
          else{
            console.error("Aucune donnée trouvée ");
          }
        }catch(err){
          console.log(err)
        }
      }
      fetchbor()
    },[numdos])
    
    useEffect(()=>{
      const fetchId = async () =>{
        try{
          const response = await axios.get(`http://localhost:8800/depositaire/${id}`);
          if (Array.isArray(response.data) ) {
            const depoData = response.data[0];
            setDepoData(depoData);
          } else {
            console.error("Aucune donnée trouvée pour l'ID Dépositaire spécifié.");
          }
        }catch(err){
          console.log(err)
        }
      };
      fetchId();
    },[id]);

    const handleButtonClick = async() =>{
      navigate(`/traite/${numdos}`);
      try{
        
      const req = await axios.get(`http://localhost:8800/fcc/${numdos}`)
      const rep = await axios.get(`http://localhost:8800/appreciatif/${numdos}`)
      const rq = await axios.get(`http://localhost:8800/dos/${numdos}`) 
      if(Array.isArray(req.data)&& req.data.length > 0 ){
        if(Array.isArray(rep.data)&& rep.data.length>0){ 
          if(Array.isArray(rq.data)&& rq.data.length>0){
            alert("Le traitement a été déjà terminer !")
          }else{
            navigate(`/final/${numdos}`)
          }
          }else{
            navigate(`/app/${numdos}`)
          }
        }
        else{
          navigate(`/traite/${numdos}`)
        } 

    }catch(err){
      console.log(err)
    }
    } 
    const handleClick = () =>{
      navigate(`/mod/${numdos}`);
    }
    const handleClickM = () =>{
      navigate(`/arrivecf/${numdos}`);
    }
    const handleClickC = () =>{
      navigate(`/sortiecf/${numdos}`);
    } 
    const handleButtonClickS = () =>{
      navigate(`/sortieFinalcf/${numdos}`);
    } 
    const handleButtonClickI = () =>{
      navigate(`/formule/${numdos}`);
    } 
  return (
    <Box m="20px" >
      <Box display="flex" justifyContent="space-between" alignItems="center"  >
        <Header title={headerTitle} subtitle="Voir les informations concernant un dossier" ></Header>   
      </Box> 
      <Box display="flex"  alignItems="baseline">
        <React.Fragment> 
        {data && (
        <CardContent
          sx={{
            backgroundColor: colors.primary[400],
            width:"400px",
            height:"420px",
            margin:'2px'
          }}
          >
            <Typography variant='h5' gutterBottom>
              Dossier numero : {data.numdos}
            </Typography>  
            <table>
              <tbody>
                <tr>
                  <td style={tableCellStyle}>Objet :</td>
                  <td style={tableCellStyle}>{data.objet}</td>
                </tr> 
                <tr>
                  <td style={tableCellStyle}>Exercice :</td>
                  <td style={tableCellStyle}>{data.exercice}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>Observation:</td>
                  <td style={tableCellStyle}>{data.observation}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>Motif:</td>
                  <td style={tableCellStyle}>{data.motif}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>Date d'arrivée:</td>
                  <td style={tableCellStyle}>{date_arr}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>Date sortie au CF:</td>
                  <td style={tableCellStyle}>{scf ? scf.sortie_cf : ""}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>Date d'arrivé après CF:</td>
                  <td style={tableCellStyle}>{acf ? acf.arrive_cf : ""}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>Date de sortie :</td>
                  <td style={tableCellStyle}>{far ? far.date_sortie : ""}</td>
                </tr>
              </tbody>
            </table>
   
        </CardContent>
        )}
          <Box>
          {depoData && (
            <CardContent
            sx={{
              backgroundColor: colors.primary[400],
              width:"300px",
              height:"200px",
              margin:'20px'
            }}
            >
              <Typography variant='h5' gutterBottom>
                Dépositaire numero : {depoData.idpos}
              </Typography> 
              <table>
                <tbody>
                  <tr>
                    <td style={tableCellStyles}>Nom :</td>
                    <td style={tableCellStyles}>{depoData.nom}</td>
                  </tr>
                  <tr>
                    <td style={tableCellStyles}>Prenom : </td>
                    <td style={tableCellStyles}>{depoData.prenom}</td>
                  </tr>
                  <tr>
                    <td style={tableCellStyles}>Téléphone :</td>
                    <td style={tableCellStyles}>{depoData.telephone}</td>
                  </tr>
                </tbody>
              </table> 
            </CardContent>
          )}

          {bordereau && (
            <CardContent
            sx={{
              backgroundColor: colors.primary[400],
              width:"300px",
              height:"200px",
              margin:'20px'
            }}
            >
              <Typography variant='h5' gutterBottom>
                Information du bordereau d'envoie: 
              </Typography> 
              <table>
                <tbody>
                  <tr>
                    <td style={tableCellStyles}>Sigle : </td>
                    <td style={tableCellStyles}>{bordereau.sigle}         </td>
                  </tr>
                  <tr>
                    <td style={tableCellStyles}>Date du bordereau :</td>
                    <td style={tableCellStyles}>{bor ? bor.date_bor : ""}</td>
                  </tr>
                </tbody>
              </table> 
            </CardContent>
          )}
          </Box>
          <Box>
          {app && (
          <CardContent
            sx={{
              backgroundColor: colors.primary[400],
              width:"300px",
              height:"200px",
              margin:'20px'
            }}
            >
              <Typography variant='h5' gutterBottom>
                État Appréciatif : 
              </Typography> 
              <table>
                <tbody>
                  <tr>
                    <td style={tableCellStyles}>Nomenclature 3: </td>
                    <td style={tableCellStyles}>{app.nomenclature[0].montant}</td>
                  </tr>
                  <tr>
                    <td style={tableCellStyles}>Nomenclature 5 :   </td>
                    <td style={tableCellStyles}>{app.nomenclature[1].montant}</td>
                  </tr>
                  <tr>
                    <td style={tableCellStyles}>{app.nomenclature[2].nom_nomenclature}:</td>
                    <td style={tableCellStyles}>{app.nomenclature[2].montant}</td>
                  </tr>
                </tbody>
              </table> 
            </CardContent>
          )}
            {fcc && (
            <CardContent
            sx={{
              backgroundColor: colors.primary[400],
              width:"300px",
              height:"200px",
              margin:'20px'
            }}
            >
              <Typography variant='h5' gutterBottom>
                Fiche de Centralisation Complète : 
              </Typography> 
              <table>
                <tbody>
                  <tr>
                    <td style={tableCellStyles}>Code SOA :</td>
                    <td style={tableCellStyles}>{fcc.codeSOA}</td>
                  </tr>
                  <tr>
                    <td style={tableCellStyles}>Budget :</td>
                    <td style={tableCellStyles}>{fcc.budget}</td>
                  </tr>
                </tbody>
              </table> 
            </CardContent>
            )}
          </Box>
        </React.Fragment>
      </Box>
      
      <Box>
      {observ ? (
    <>
        <Button type='submit' color='warning' variant='contained' onClick={handleClick} >
            Modifier les informations
        </Button>
        {observ !== 'Rejeter' ? (
            dates !== '0000-00-00' ? (
              datearcf !== '0000-00-00' ?( 
                datesortie !=='0000-00-00' ?(
                <Button type='submit' color='secondary' variant='contained' onClick={handleButtonClickI} sx={{ marginLeft: "10px", background: colors.blueAccent[400] }}>
                  Imprimer le Quitus
                </Button>
                ):(
              <> 
                <Button type='submit' color='secondary' variant='contained' onClick={handleButtonClickS} sx={{ marginLeft: "10px", background: colors.greenAccent[400] }}>
                  Marquer la sortie de dossier
                </Button>
                <Button type='submit' color='secondary' variant='contained' onClick={handleButtonClickI} sx={{ marginLeft: "10px", background: colors.blueAccent[400] }}>
                Imprimer le Quitus
                </Button>
              </>
                ) 
                ):(
                <Button type='submit' variant='contained' onClick={handleClickM} sx={{ marginLeft: "10px", background: colors.greenAccent[400] }}>
                Marquer la date d'arrivée Après CF
                </Button>) 
            ) : (
                <Button type='submit' variant='contained' onClick={handleClickC} sx={{ marginLeft: "10px", background: colors.greenAccent[400] }}>
                Marquer la date de sortie CF
                </Button>
                )
        ) : (
          <Button type='submit' color='secondary' variant='contained' onClick={handleButtonClickS} sx={{ marginLeft: "10px", background: colors.greenAccent[400] }}>
          Marquer la sortie de dossier
          </Button>
            )}
    </>
) : (
        <Button type='submit' color='secondary' variant='contained' onClick={handleButtonClick}>
          Traiter le dossier
        </Button>
      )}
      </Box>
    </Box>
        
  )
}

export default Voirdossier
