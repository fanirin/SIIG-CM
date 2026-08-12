import { Box, Button, TextField } from '@mui/material';
import React from 'react';
import Header from '../../components/Header';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Formik } from 'formik';
import * as yup from "yup";

const SortieDossier = () => {
    const { numdos } = useParams();
    const headerTitle = `Dossier numéro : ${numdos}`;
    const navigate = useNavigate();

    const handleFormSubmit = async (values) => { 
        try {
          const dateData = {
            date_sortie: values.date_sortie,
          };
      
          // Utilisez axios pour envoyer les données au backend 
          await axios.put(`http://localhost:8800/sortiedossier/${numdos}`, dateData);
      
          // Naviguez après la mise à jour réussie
          navigate(`/voirdossier/${numdos}`);
        } catch (err) {
          console.log(err);
        }
      }

      const sortieSchema = yup.object().shape({ 
        date_sortie: yup
          .date()
          .required("required"),   
      });
    
    const initialValues = {
        numdos:numdos,
        date_sortie:""
      }

  return (
    <Box m="20px">
       <Box display="flex" justifyContent="space-between" alignItems="center">
            <Header title={headerTitle} subtitle="Marquer de la date de sortie de Dossier (Fin de traitement)" />
        </Box>
        <Formik
        onSubmit={handleFormSubmit} 
        initialValues={initialValues}
        validationSchema={sortieSchema}
        enableReinitialize>
            {({ values, errors, touched, handleBlur, handleChange, handleSubmit })=>(
            <form onSubmit={handleSubmit}>
            <Box>
                <TextField 
                fullWidth
                variant="filled"
                type="date"
                label="Date de sortie final du dossier" 
                onChange={handleChange}
                onBlur={handleBlur}
                name="date_sortie"
                value={values.date_sortie}
                InputLabelProps={{
                  shrink: true,
                }}
                error={!!touched.date_sortie && errors.date_sortie }
                helperText= {touched.date_sortie && errors.date_sortie}
                sx={{
                  gridColumn: "span 4"
                }}
                /> 
                <Box
                display="flex"
                justifyContent="end"
                mt="20px"
                >
                <Button type='submit' color='secondary' variant='contained' >  
                    Enregistrer la date de sortie Final du dossier
                </Button>
                </Box>
            </Box>
            </form>
            )}
            
        </Formik>  
    </Box>
  )
}

export default SortieDossier
