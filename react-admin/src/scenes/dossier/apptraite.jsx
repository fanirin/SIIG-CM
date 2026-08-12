import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography, useMediaQuery } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import { useNavigate, useParams } from 'react-router-dom';
import * as yup from "yup";
import axios from 'axios';
import { Formik } from 'formik';

const Appreciatif = () => {
    const { numdos } = useParams();
    const headerTitle = `Traiter le dossier numéro : ${numdos}`;
    const isNonMobile = useMediaQuery("(min-width:600px)");
    const navigate = useNavigate();
    const [numAp, setNum] = useState();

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

    useEffect(() => {  
    const fetchNewId = async () => {
      try {
        const response = await axios.get('http://localhost:8800/newidap');
        setNum(response.data.numAp);
      } catch (error) {
        console.error('Erreur lors de la récupération du nouvel ID :', error);
      }
    };
   
    fetchNewId();
    }, []);

    const handleFormSubmit = async (values) =>{
        const appData = {
          numdos : numdos,
          numAp : numAp,
          nom_3 : values.nom_3, 
          nom_5 : values.nom_5,  
        }    
        const facData = { 
          numAp : numAp,
          nom_6 : values.nom_6,
          nom_7 : values.nom_7
        }
        console.log(facData)
        try{ 
          await axios.post("http://localhost:8800/appreciatif/"+numdos, appData) ;
          await axios.post("http://localhost:8800/appreciation/", facData) ;
          navigate(`/final/${numdos}`)
          
        }catch(err){
          console.log(err)
        } 
      }

      const initialValues = {
        numdos: numdos,
        nom_3 : "", 
        nom_5 : "", 
        nom_6 : "", 
        nom_7 : "", 
        }

  return (
    <Box m="20px">
        <Box display="flex" justifyContent="space-between" alignItems="center"  >
            <Header title={headerTitle} subtitle="Suite des traitements de dossiers" ></Header>   
        </Box>  
        <Formik
        onSubmit={handleFormSubmit} 
        initialValues={initialValues}
        validationSchema={traiteSchema}
        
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
                Finaliser le traitement
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  )
}

export default Appreciatif
