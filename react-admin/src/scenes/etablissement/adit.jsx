import { Box, Button, TextField, useMediaQuery } from '@mui/material'
import React from 'react'
import Header from '../../components/Header' 
import { Formik } from 'formik'
import axios from 'axios'
import * as yup from "yup";
import { useNavigate } from 'react-router-dom'; 

const AddEtab = () => {
    const navigate = useNavigate(); 
    const isNonMobile = useMediaQuery("(min-width:600px)");
    const NameregEx = /^[A-ZÀ-ÖØ-Ý][A-Za-zà-öø-ý\s]{0,39}$/;
    const LocalregEx = /^[A-Za-zÀ-ÿ][A-Za-z'’\sÀ-ÿ]*$/;

    const etabSchema = yup.object().shape({  
        nom_etab: yup
          .string() 
          .required("required")
          .matches(NameregEx,"Nom d'Établissement inséré invalide"),
        localisation: yup
          .string() 
          .required("required")  
          .matches(LocalregEx,"Localisation inséré invalide")
    }); 

    const initialValues = {  
        nom_etab:"",
        localisation:"", 
      }

    const handleFormSubmit = async (values) =>{ 
      try {
     
      const etabData = {  
        nom_etab: values.nom_etab,
        localisation: values.localisation
      };         
      await axios.post("http://localhost:8800/etablissement", etabData)   
      navigate("/etab");  
      } catch (err) {
        console.log(err);
      } 
    }

    
  return (
    <Box m="20px" >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Nouvel Établissement" subtitle="Ajouter un nouvel Établissement" ></Header>  
      </Box>

      <Formik
        onSubmit={handleFormSubmit} 
        initialValues={initialValues}
        validationSchema={etabSchema} 
      >
        {({ values, errors, touched, handleBlur, handleChange, handleSubmit })=>(
          <form onSubmit={handleSubmit}>
            <Box 
              display="grid" 
              gap="35px" 
              gridTemplateColumns="repeat(4, minmax(0, 1fr))" 
              sx={{
                "& > div:": {gridColumn: isNonMobile ? undefined : "span 4"},
              }}
              >   
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Nom de l'Établissement"
                onBlur={handleBlur}
                name='nom_etab'
                value={values.nom_etab}
                error={!!touched.nom_etab && errors.nom_etab }
                helperText= {touched.nom_etab && errors.nom_etab }
                sx={{
                  gridColumn: "span 4"
                }}
              />  
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Localisation "
                onBlur={handleBlur}
                name='localisation'
                value={values.localisation}
                error={!!touched.localisation && errors.localisation }
                helperText= {touched.localisation && errors.localisation}
                sx={{
                  gridColumn: "span 4"
                }}
              /> 
            </Box>
            <Box
              display="flex"
              justifyContent="end"
              mt="20px"
            >
              <Button type='submit' color='secondary' variant='contained' >  
                Enregistrer le nouvel Éablissement
              </Button>
            </Box>
          </form>
        )}
      </Formik> 

    </Box>
  )
}

export default AddEtab
