import { Box, Button, TextField, useMediaQuery } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from "yup";
import axios from 'axios';

const UpEtab = () => {
    const { id_etab } = useParams();
    const headerTitle = `Établissement : ${id_etab}`;
    const navigate = useNavigate();
    const isNonMobile = useMediaQuery("(min-width:600px)");
    const NameregEx = /^[A-ZÀ-ÖØ-Ý][A-Za-zà-öø-ý\s]{0,39}$/; 
    const LocalregEx = /^[A-Za-zÀ-ÿ][A-Za-z'’\sÀ-ÿ]*$/;

    const etabSchema = yup.object().shape({  
        nom_etab: yup
          .string() 
          .required("required")
          .matches(NameregEx,"Nom d'établissement inséré invalide"),
        localisation: yup
          .string() 
          .required("required")
          .matches(LocalregEx,"Localisation inséré invalide") 
      }); 

    const [etab, setetab] = useState({});
  const [initialValues, setInitialValues] = useState({
    nom_etab: "",
    localisation: "" 
  });


  useEffect(() => {  
    const fetchNewId = async () => {
      try {
        const response = await axios.get("http://localhost:8800/etablissement/"+id_etab);
        if (Array.isArray(response.data) && response.data.length > 0) {
          setetab(response.data[0]);
        }else {
          console.error("La réponse n'est pas un tableau ou est vide :", response.data);
        }
        
      } catch (error) {
        console.error('Erreur lors de la récupération du nouvel ID :', error);
      }
    };
   
    fetchNewId(); 
  }, [id_etab]); 

  useEffect(() => {
    
    setInitialValues({
      nom_etab: etab.nom_etab || "",
      localisation: etab.localisation|| "" 
    });
  }, [etab]);

  const handleFormSubmit = async (values) =>{ 
    try {
      const etabData = { 
        nom_etab: values.nom_etab,
        localisation: values.localisation 
      }; 

      await axios.put("http://localhost:8800/etablissement/"+id_etab, etabData);
      navigate("/etab");  
    } catch (err) {
      console.log(err);
    } 
  }

  return (
    <Box m="20px" >
      <Box display="flex" justifyContent="space-between" alignItems="center"  >
        <Header title={headerTitle} subtitle="Mettre à jour l'Établissement" ></Header>   
      </Box>

      <Formik
          enableReinitialize
          onSubmit={handleFormSubmit} 
          initialValues={initialValues}
          validationSchema={etabSchema} 
      >
        {({ values, errors, touched, handleBlur, handleChange, handleSubmit, setValues })=>(
          <form onSubmit={handleSubmit}>
            <Box 
              display="grid" 
              gap="30px" 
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
                helperText= {touched.nom_etab && errors.nom_etab}
                sx={{
                  gridColumn: "span 4"
                }}
              />  
               <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Localisation"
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
                Mettre à jour les données de l'Établissement
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  )
}

export default UpEtab
