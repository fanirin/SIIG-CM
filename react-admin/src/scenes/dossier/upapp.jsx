import { Box, Button, TextField, useMediaQuery, Typography, MenuItem, Select, InputLabel, FormControl } from '@mui/material'
import React from 'react'
import Header from '../../components/Header'
import { useParams } from 'react-router-dom';
import * as yup from "yup"; 
import { Formik } from 'formik';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';

const ModifApp = () => {
    const { numdos } = useParams();
    const headerTitle = `Dossier numéro : ${numdos}`;

    const isNonMobile = useMediaQuery("(min-width:600px)");
    const navigate = useNavigate();
    const [app, setApp] = useState();
    const [numAp, setnumAp] = useState();

    useEffect(() => {
        const fetchAllDepot = async () => {
          try { 
            const res = await axios.get("http://localhost:8800/appreciation/"+numdos); 
            const rq = await axios.get("http://localhost:8800/numAp/"+numdos); 
            if (Array.isArray(res.data) && res.data.length > 0) {
              setApp(res.data[0]); // Mettez à jour l'état 'dos' avec les données du premier dossier
            }  
            if (Array.isArray(rq.data) && rq.data.length > 0) {
              setnumAp(rq.data[0]); // Mettez à jour l'état 'dos' avec les données du premier dossier
            } 
            else {
              console.error("La réponse n'est pas un tableau ou est vide :", res.data);
            } 
          } catch (error) {
            console.error("Erreur lors de la récupération des données :", error);
          }
      }; 
    
      fetchAllDepot(); 
      }, [numdos]);
      console.log(numAp)

      const Regnum = /^\d{1,10}$/;
      
      const traiteSchema = yup.object().shape({ 
        nom_3: yup
          .string()
          .required("required")
          .matches(Regnum,"Nomenclature invalide"), 
        nom_5: yup
          .string()
          .required("required")
          .matches(Regnum,"Nomenclature invalide"),
        nom_6: yup
          .string()
          .required("required"),
        nom_7: yup
          .string()
          .required("required") 
          .matches(Regnum,"Nomenclature invalide")
      }); 

    const [initialValues, setInitialValues] = useState({
      numdos: numdos,
      nom_3 : "", 
      nom_5 : "", 
      nom_6 : "", 
      nom_7 : "", 
      });
        
      useEffect(() => {
        // Mettez à jour les valeurs initiales lorsque app change
        setInitialValues({
          numdos: numdos,
          nom_3: app && app.nomenclature && app.nomenclature[0] ? app.nomenclature[0].montant || "" : "",
          nom_5: app && app.nomenclature && app.nomenclature[1] ? app.nomenclature[1].montant || "" : "",
          nom_6: app && app.nomenclature && app.nomenclature[2] ? app.nomenclature[2].nom_nomenclature || "" : "", 
          nom_7: app && app.nomenclature && app.nomenclature[2] ? app.nomenclature[2].montant || "" : "", 
        });
      }, [app, numdos]);

      const nomme = app && app.nomenclature && app.nomenclature[2] ? app.nomenclature[2].nom_nomenclature : null; 

      const handleFormSubmit = async (values) => {
        const appData = {  
          nom_3: values.nom_3, 
          nom_5: values.nom_5, 
          nom_6: values.nom_6,
          nom_7: values.nom_7,
          nomme : nomme
        };
      
        try {
          await axios.put(`http://localhost:8800/appreciatif/${numAp.numAp}`, appData);
          navigate(`/modfinal/${numdos}`);
        } catch (err) {
          console.error(err);
          // Faites quelque chose avec l'erreur, par exemple, affichez un message à l'utilisateur
        }
      };
 
  return (
    <Box m="20px" >
    <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title={headerTitle} subtitle="Mettre à jour les informations de traidement du dossier" ></Header>  
    </Box>

    <Formik
        onSubmit={handleFormSubmit} 
        initialValues={initialValues}
        validationSchema={traiteSchema}
        enableReinitialize
      >
        {({ values, errors, touched, handleBlur, handleChange, handleSubmit })=>(
          <form onSubmit={handleSubmit}>
            <Box 
              display="grid" 
              gap="30px" 
              gridTemplateColumns="repeat(4, minmax(0, 1fr))" 
              sx={{
                "& > div:": {gridColumn: isNonMobile ? undefined : "span 4"},
              }}
              >   
              <Typography variant='h4' sx={{gridColumn:"span 4"}} >
                Etat Apréciatif :
              </Typography> 
              <Typography variant='h6' sx={{gridColumn:"span 4"}} >
                Nomenclature 3 :
              </Typography> 
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Montant du nomenclature 3"
                onBlur={handleBlur}
                name='nom_3'
                value={values.nom_3}
                error={!!touched.nom_3 && errors.nom_3 }
                helperText= {touched.nom_3 && errors.nom_3}
                sx={{
                  gridColumn: "span 2"
                }}
              /> 
              <Typography variant='h6' sx={{gridColumn:"span 4"}} >
                Nomenclature 5 :
              </Typography> 
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Montant du nomenclature 5"
                onBlur={handleBlur}
                name='nom_5'
                value={values.nom_5}
                error={!!touched.nom_5 && errors.nom_5 }
                helperText= {touched.nom_5 && errors.nom_5}
                sx={{
                  gridColumn: "span 3"
                }}
              /> 
              <Typography variant='h6' sx={{gridColumn:"span 4"}} >
                Facultatif :
              </Typography> 
              <FormControl variant="filled" sx={{
                    gridColumn: "span 2"
                  }} 
                  >
                <InputLabel> Selectionner le nom du Nomenclature</InputLabel>
                <Select 
                  onChange={handleChange} 
                  fullWidth
                  variant='filled'  
                  onBlur={handleBlur}
                  name='nom_6'
                  value={values.nom_6}  
                  error={!!touched.nom_6 && !!errors.nom_6}  
                  helperText= {touched.nom_6 && errors.nom_6} 
                >   
                  <MenuItem key="1" value="Nomenclature 1" > Nomenclature 1 </MenuItem>  
                  <MenuItem key="2" value="Nomenclature 2" > Nomenclature 2 </MenuItem>  
                  <MenuItem key="4" value="Nomenclature 4" > Nomenclature 4 </MenuItem>  
                  <MenuItem key="6" value="Nomenclature 6" > Nomenclature 6 </MenuItem>  
                  <MenuItem key="7" value="Nomenclature 7" > Nomenclature 7 </MenuItem>  
                  <MenuItem key="8" value="Nomenclature 8" > Nomenclature 8 </MenuItem>  
                  <MenuItem key="9" value="Nomenclature 9" > Nomenclature 9 </MenuItem>  
                  <MenuItem key="10" value="Nomenclature 10" > Nomenclature 10 </MenuItem>  
                  <MenuItem key="11" value="Nomenclature 11" > Nomenclature 11 </MenuItem>  
                  <MenuItem key="12" value="Nomenclature 12" > Nomenclature 12 </MenuItem>  
                  <MenuItem key="13" value="Nomenclature 13" > Nomenclature 13 </MenuItem>  
                </Select>
              </FormControl>  
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Montant"
                onBlur={handleBlur}
                name='nom_7'
                value={values.nom_7}
                error={!!touched.nom_7 && errors.nom_7 }
                helperText= {touched.nom_7 && errors.nom_7}
                sx={{
                  gridColumn: "span 2"
                }}
              /> 
            </Box> 
            <Box
              display="flex"
              justifyContent="end"
              mt="20px"
            >
              <Button type='submit' color='secondary' variant='contained'>  
                Enregistrer et continuer les modifications sur les informations de traitements
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  )
}

export default ModifApp
