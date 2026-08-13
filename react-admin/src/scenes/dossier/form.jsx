import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, useMediaQuery } from '@mui/material'
import React from 'react'
import Header from '../../components/Header'
import { useParams ,  useNavigate} from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from "yup";

const Traitement = () => {
    const { numdos } = useParams(); 
    const isNonMobile = useMediaQuery("(min-width:600px)");
    const navigate = useNavigate();

    const traiteSchema = yup.object().shape({ 
        chef_service: yup
          .string()
          .required("required"), 
        titre_recepteur: yup
          .string() 
          .required("required"),    
        genre_recepteur: yup
          .string()
          .required("required"),
        lieu_recepteur: yup
          .string()
          .required("required"),
    }); 

    const handleFormSubmit = async (values) =>{
       
        const chef = values.chef_service;
        const  genre = values.genre_recepteur;
        const titre = values.titre_recepteur;
        const lieu = values.lieu_recepteur;
        
        navigate(`/pdf/${numdos}?chef=${chef}&genre=${genre}&titre=${titre}&lieu=${lieu}`);
    }

    const initialValues = { 
    chef_service:"",
    genre_recepteur:"",
    titre_recepteur:"",
    lieu_recepteur:"",
    }
 

  return (
    <Box m="20px">
        <Box display="flex" justifyContent="space-between" alignItems="center"  >
            <Header title="Information supplémentaire" subtitle="Derniers informations pour finaliser le quitus" ></Header>   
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
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Nom du Chef de Service"
                onBlur={handleBlur}
                name='chef_service'
                value={values.chef_service}
                error={!!touched.chef_service && errors.chef_service }
                helperText= {touched.chef_service && errors.chef_service}
                sx={{
                  gridColumn: "span 4"
                }}
              />  
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Titre du Recepteur"
                onBlur={handleBlur}
                name='titre_recepteur'
                value={values.titre_recepteur}
                error={!!touched.titre_recepteur && errors.titre_recepteur }
                helperText= {touched.titre_recepteur && errors.titre_recepteur}
                sx={{
                  gridColumn: "span 4"
                }}
              /> 
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Localisation du Recepteur"
                onBlur={handleBlur}
                name='lieu_recepteur'
                value={values.lieu_recepteur}
                error={!!touched.lieu_recepteur && errors.lieu_recepteur}
                helperText= {touched.lieu_recepteur && errors.lieu_recepteur}
                sx={{
                  gridColumn: "span 4"
                }}
              /> 
              <FormControl variant="filled" sx={{
                    gridColumn: "span 4"
                  }} 
                  >
                <InputLabel> Selectionner l'appelation du recepteur</InputLabel>
                <Select 
                  onChange={handleChange} 
                  fullWidth
                  variant='filled' 
                  label="genre_recepteur"
                  onBlur={handleBlur}
                  name='genre_recepteur'
                  value={values.genre_recepteur}
                  error={!!touched.genre_recepteur && !!errors.genre_recepteur}  
                  helperText= {touched.genre_recepteur && errors.genre_recepteur} 
                >   
                  <MenuItem key="1" value="Monsieur" > Monsieur </MenuItem> 
                  <MenuItem key="2" value="Madame" > Madame </MenuItem>  
                </Select>
              </FormControl>  
            </Box>
            <Box
              display="flex"
              justifyContent="end"
              mt="20px"
            >
              <Button type='submit' color='secondary' variant='contained'>  
                Passer au Quitus
              </Button>
            </Box>
          </form>
        )}
      </Formik> 
    </Box>
  )
}

export default Traitement
