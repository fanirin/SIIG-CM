import { Box, Button, FormControl, MenuItem,InputLabel, Select, TextField, useMediaQuery, Typography } from '@mui/material'
import React from 'react'
import Header from '../../components/Header'
import { useParams } from 'react-router-dom';
import * as yup from "yup"; 
import { Formik } from 'formik';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';

const Modification = () => {
    const { numdos } = useParams();
    const headerTitle = `Dossier numéro : ${numdos}`;

    const isNonMobile = useMediaQuery("(min-width:600px)");
    const navigate = useNavigate();

    const [bor, setBor] = useState([]);
    const [fcc, setFcc] = useState([]);
    const [date, setDate] = useState([]);

    useEffect(() => {
        const fetchAllDepot = async () => {
          try { 
            const res = await axios.get("http://localhost:8800/bordereau/"+numdos);
            const rep = await axios.get("http://localhost:8800/fcc/"+numdos)
            const resp = await axios.get("http://localhost:8800/dateBor/"+numdos)
            if (Array.isArray(res.data) && res.data.length > 0) {
              setBor(res.data[0]); // Mettez à jour l'état 'dos' avec les données du premier dossier
            } 
            if(Array.isArray(rep.data)&& rep.data.length>0){
                setFcc(rep.data[0])
            }
            if(Array.isArray(resp.data)&& resp.data.length>0){
                setDate(resp.data[0].date_bor) 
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

      const sigleReg = /^[A-Z0-9/]{1,30}$/;
      const codeReg = /^\d{2}-\d{2}-\d{1}-\d{3}-\d{5}$/;

    const traiteSchema = yup.object().shape({ 
        sigle: yup
          .string()
          .required("required")
          .matches(sigleReg,"Sigle inséré invalide"),  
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

    const [initialValues, setInitialValues] = useState({
        numdos:"",
        sigle:"",
        date_bor:"",
        codeSOA:"",
        budget:"" 
          });
        
        useEffect(() => {
        // Mettez à jour les valeurs initiales lorsque dos change
        setInitialValues({
            numdos: numdos,
            sigle: bor ? bor.sigle || "" : "",
            date_bor: date ? date || "" : "",
            codeSOA: fcc ? fcc.codeSOA || "" : "",
            budget: fcc ? fcc.budget || "" : ""
            });
          }, [bor, fcc, date, numdos]);
    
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
       
       
        try{
            await axios.put("http://localhost:8800/bordereau/"+numdos, bordeData) 
            await axios.put("http://localhost:8800/fcc/"+numdos, fccData) 
            navigate(`/modapp/${numdos}`)      
        }catch(err){
            console.log(err)
        }
    }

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
                FCC :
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
                </Select>
              </FormControl>  
            </Box>
            <Box
              display="flex"
              justifyContent="end"
              mt="20px"
            >
              <Button type='submit' color='secondary' variant='contained'>  
                Enregistré et Continué la modification des informations sur le dossier
              </Button>
            </Box>
          </form>
        )}
      </Formik> 
    </Box>
  )
}

export default Modification
