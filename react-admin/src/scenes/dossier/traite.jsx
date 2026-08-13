import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography, useMediaQuery } from '@mui/material'
import React from 'react'
import Header from '../../components/Header'
import { useParams ,  useNavigate} from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from "yup";
import axios from 'axios';

const Traitement = () => {
    const { numdos } = useParams();
    const headerTitle = `Traiter le dossier numéro : ${numdos}`;
    const isNonMobile = useMediaQuery("(min-width:600px)");
    const navigate = useNavigate();
    const sigleReg = /^[A-Z0-9/]{1,30}$/;
    const codeReg = /^\d{2}-\d{2}-\d{1}-\d{3}-\d{5}$/;

    const traiteSchema = yup.object().shape({ 
        sigle: yup
          .string()
          .required("required")
          .matches(sigleReg,"Sigle inséré invalide") ,  
        date_bor: yup
          .date()
          .required("required"),  
        codeSOA: yup
          .string() 
          .required("required")
          .matches(codeReg,"le code SOA doit avoir la forme suivante : 00-00-0-000-00000 (13 chiffres)") ,    
        budget: yup
          .string()
          .required("required"),
    }); 

    const handleFormSubmit = async (values) =>{
      const bordeData = {
        numdos : numdos,
        sigle : values.sigle,
        date_bor : values.date_bor
      }

      const fccData = {
        numdos : numdos,
        codeSOA : values.codeSOA,
        budget : values.budget
      }

      console.log(bordeData)
 
      try{
        await axios.post("http://localhost:8800/bordereau/"+numdos, bordeData) 
        await axios.post("http://localhost:8800/fcc/"+numdos, fccData) 
        navigate(`/app/${numdos}`)
        
      }catch(err){
        console.log(err)
      }
    }

    const initialValues = {
    numdos: numdos,
    sigle:"",
    date_bor:"",
    codeSOA:"",
    budget:"" 
    }
 

  return (
    <Box m="20px">
        <Box display="flex" justifyContent="space-between" alignItems="center"  >
            <Header title={headerTitle} subtitle="Ici, on traite les dossiers" ></Header>   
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
              <Typography sx={{gridColumn:"span 4"}} >
                Bordereau d'envoie :
              </Typography>
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="SIGLE"
                onBlur={handleBlur}
                name='sigle'
                value={values.sigle}
                error={!!touched.sigle && errors.sigle }
                helperText= {touched.sigle && errors.sigle}
                sx={{
                  gridColumn: "span 4"
                }}
              /> 
              <TextField 
                fullWidth
                variant="filled"
                type="date"
                label="Date du bordereau" 
                onChange={handleChange}
                onBlur={handleBlur}
                name="date_bor"
                value={values.date_bor}
                InputLabelProps={{
                  shrink: true,
                }}
                error={!!touched.date_bor && errors.date_bor }
                helperText= {touched.date_bor && errors.date_bor}
                sx={{
                  gridColumn: "span 4"
                }}
              />
              <Typography sx={{gridColumn:"span 4"}} >
                Fiche de Centralisation Complète :
              </Typography>
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Code SOA"
                onBlur={handleBlur}
                name='codeSOA'
                value={values.codeSOA}
                error={!!touched.codeSOA && errors.codeSOA }
                helperText= {touched.codeSOA && errors.codeSOA}
                sx={{
                  gridColumn: "span 4"
                }}
              /> 
              <FormControl variant="filled" sx={{
                    gridColumn: "span 4"
                  }} 
                  >
                <InputLabel> Selectionner le type de budget</InputLabel>
                <Select 
                  onChange={handleChange} 
                  fullWidth
                  variant='filled' 
                  label="budget"
                  onBlur={handleBlur}
                  name='budget'
                  value={values.budget}
                  error={!!touched.budget && !!errors.budget}  
                  helperText= {touched.budget && errors.budget} 
                >   
                  <MenuItem key="1" value="Génerale" > Génerale </MenuItem> 
                  <MenuItem key="2" value="Autonome" > Autonome </MenuItem> 
                  <MenuItem key="3" value="Annexe" > Annexe </MenuItem> 
                </Select>
              </FormControl>  
            </Box>
            <Box
              display="flex"
              justifyContent="end"
              mt="20px"
            >
              <Button type='submit' color='secondary' variant='contained'>  
                Continuer l'enregistrement des informations sur le dossier
              </Button>
            </Box>
          </form>
        )}
      </Formik> 
    </Box>
  )
}

export default Traitement
