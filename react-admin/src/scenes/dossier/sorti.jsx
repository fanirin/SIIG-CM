import { Box, Button, TextField } from '@mui/material';
import React from 'react';
import Header from '../../components/Header';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Formik } from 'formik';
import * as yup from "yup";

const Cfsortie = () => {
    const { numdos } = useParams();
    const headerTitle = `Dossier numéro : ${numdos}`;
    const navigate = useNavigate();


    const handleFormSubmit = async (values) => { 
        try {
          const dateData = {
            sortie_cf: values.sortie_cf,
          };
      
          // Utilisez axios pour envoyer les données au backend 
          await axios.put(`http://localhost:8800/sortiedate/${numdos}`, dateData);
      
          // Naviguez après la mise à jour réussie
          navigate(`/voirdossier/${numdos}`);
        } catch (err) {
          console.log(err);
        }
      }
      

      const sortieSchema = yup.object().shape({ 
        sortie_cf: yup
          .date()
          .required("required"),   
      });
      

    const initialValues = {
        numdos:numdos,
        sortie_cf:""
      }

  return (
    <Box m="20px" >
        <Box display="flex" justifyContent="space-between" alignItems="center">
            <Header title={headerTitle} subtitle="Marquer de la date de sortie en Contrôle Financier" />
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
                label="Date de sortie en CF" 
                onChange={handleChange}
                onBlur={handleBlur}
                name="sortie_cf"
                value={values.sortie_cf}
                InputLabelProps={{
                  shrink: true,
                }}
                error={!!touched.sortie_cf && errors.sortie_cf }
                helperText= {touched.sortie_cf && errors.sortie_cf}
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
                    Enregistrer la date de Sortie en CF
                </Button>
                </Box>
            </Box>
            </form>
            )}
            
        </Formik>

    </Box>
  )
}

export default Cfsortie
