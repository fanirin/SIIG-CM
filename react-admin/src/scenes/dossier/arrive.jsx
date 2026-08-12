import { Box, Button, TextField } from '@mui/material';
import React from 'react';
import Header from '../../components/Header';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Formik } from 'formik';
import * as yup from "yup";

const Arrivecf = () => {
    const { numdos } = useParams();
    const headerTitle = `Dossier numéro : ${numdos}`;
    const navigate = useNavigate();

    const handleFormSubmit = async (values) => { 
        try {
          const dateData = {
            arrive_cf: values.arrive_cf,
          };
      
          // Utilisez axios pour envoyer les données au backend 
          await axios.put(`http://localhost:8800/arrivecfdate/${numdos}`, dateData);
      
          // Naviguez après la mise à jour réussie
          navigate(`/voirdossier/${numdos}`);
        } catch (err) {
          console.log(err);
        }
      }
    
    const arriveSchema = yup.object().shape({ 
        arrive_cf: yup
          .date()
          .required("required"),   
      });
    
    const initialValues = {
        numdos:numdos,
        arrive_cf:""
      }

  return (
    <Box m="20px" >
        <Box display="flex" justifyContent="space-between" alignItems="center">
            <Header title={headerTitle} subtitle="Marquer de la date d'arrivée depuis le Contrôle Financier" />
        </Box>
        
        <Formik
        onSubmit={handleFormSubmit} 
        initialValues={initialValues}
        validationSchema={arriveSchema}
        enableReinitialize>
            {({ values, errors, touched, handleBlur, handleChange, handleSubmit })=>(
            <form onSubmit={handleSubmit}>
            <Box>
                <TextField 
                fullWidth
                variant="filled"
                type="date"
                label="Date d'arrivée depuis Contrôle Financier" 
                onChange={handleChange}
                onBlur={handleBlur}
                name="arrive_cf"
                value={values.arrive_cf}
                InputLabelProps={{
                  shrink: true,
                }}
                error={!!touched.arrive_cf && errors.arrive_cf }
                helperText= {touched.arrive_cf && errors.arrive_cf}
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
                    Enregistrer la date d'arrivée depuis Contrôle Financier
                </Button>
                </Box>
            </Box>
            </form>
            )}
            
        </Formik> 
    </Box>
  )
}

export default Arrivecf
