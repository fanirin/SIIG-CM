import { Box, Button, FormControl, MenuItem,InputLabel, Select, TextField, useMediaQuery } from '@mui/material'
import React from 'react'
import Header from '../../components/Header'
import { useParams } from 'react-router-dom';
import * as yup from "yup"; 
import { Formik } from 'formik';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';

const UpDossier = () => {
    const { numdos } = useParams();
    const headerTitle = `Dossier numero : ${numdos}`;
    const navigate = useNavigate();
    const [depot, setDepot] = useState([]);

    const [date, setDate] = useState({
      numdos: numdos,
      date_arrive: "",
    });
    const [dos, setDos] = useState();  

    const ExoregEx = /^(?:19|20)\d{2}$/;
    const ObjetRegExp = /^([A-Z][a-z'’\s]*)(\s[A-Z][a-z'’\s]*)?(\s[A-Z][a-z'’\s]*)?$/; 

    const dossierSchema = yup.object().shape({ 
      idpos: yup
        .string()
        .required("required"),  
      objet: yup
        .string()
        .matches(ObjetRegExp, "Objet inséré invalide")
        .required("required"), 
      exercice: yup
        .string()
        .matches(ExoregEx, "L'année insérer est invalide")
        .required("required"),  
      date_arrive: yup
        .date()
        .required("required"),  
  }); 
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = async (values) =>{ 
    try {
      // Utilisez values (contenant les valeurs du formulaire) et s pour construire l'objet à envoyer
      const dossierData = {
        numdos: numdos,
        idpos: values.idpos,
        objet: values.objet, 
        exercice: values.exercice,
        date_arrive: values.date_arrive,
      };
 
      // Utilisez axios pour envoyer les données au backend 
      await axios.put("http://localhost:8800/dossier/" + numdos, dossierData) 
      // Naviguez vers la page souhaitée après l'enregistrement
      navigate("/dossier");
    } catch (err) {
      console.log(err);
    }
  } 

  useEffect(() => {
    const fetchAllDepot = async () => {
      try {
        const response = await axios.get("http://localhost:8800/options");
        if (Array.isArray(response.data)) {
          setDepot(response.data);
        } else {
          console.error("La réponse n'est pas un tableau :", response.data);
        }
        const res = await axios.get("http://localhost:8800/doss/"+numdos);
        const rep = await axios.get("http://localhost:8800/date/"+numdos)
        if (Array.isArray(res.data) && res.data.length > 0) {
          setDos(res.data[0]); // Mettez à jour l'état 'dos' avec les données du premier dossier
        } else {
          console.error("La réponse n'est pas un tableau ou est vide :", response.data);
        }
        if(Array.isArray(rep.data)&& rep.data.length>0){
          setDate({
            numdos:numdos,
            date_arrive:rep.data[0].date_arrive
          })
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
  }; 

  fetchAllDepot(); 
  }, [numdos]);
 
  const [initialValues, setInitialValues] = useState({
    numdos:"",
    idpos: "",
    objet: "", 
    exercice: "",
    date_arrive: "",
  });

  useEffect(() => {
    // Mettez à jour les valeurs initiales lorsque dos change
    setInitialValues({
      numdos: numdos,
      idpos: dos ? dos.idpos || "" : "",
      objet: dos ? dos.objet || "" : "", 
      exercice: dos ? dos.exercice || "" : "",
      date_arrive: date ? date.date_arrive || "" : "",
    });
  }, [dos, date, numdos]);
  
  
  
  return (
    <Box m="20px" >
      <Box display="flex" justifyContent="space-between" alignItems="center">
            <Header title={headerTitle} subtitle="Mettre à jour le dossier" ></Header>  
    </Box>
    <Formik
        enableReinitialize
        onSubmit={handleFormSubmit} 
        initialValues={initialValues}
        validationSchema={dossierSchema}
        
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
              <FormControl variant="filled" 
                sx={{
                  gridColumn: "span 4"
                }}>
                <InputLabel> Selectionner un id</InputLabel>
                <Select 
                onChange={(e) => {
                  handleChange(e);
                }}
                fullWidth
                variant='filled' 
                label="idpos"
                name='idpos'
                value={values.idpos}
                error={!!touched.idpos && !!errors.idpos}  
              >  
                {depot.map((d) => (
                  <MenuItem key={d.idpos} value={d.idpos}>
                    {d.idpos} ({d.nom} {d.prenom})
                  </MenuItem>
                ))} 
              </Select>
              </FormControl>  
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Objet"
                onBlur={handleBlur}
                name='objet'
                value={values.objet}
                error={!!touched.objet && errors.objet }
                helperText= {touched.objet && errors.objet}
                sx={{
                  gridColumn: "span 4"
                }}
              />  
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Exercice"
                onBlur={handleBlur}
                name='exercice'
                value={values.exercice}
                error={!!touched.exercice && errors.exercice }
                helperText= {touched.exercice && errors.exercice}
                sx={{
                  gridColumn: "span 4"
                }}
              />
              <TextField 
                fullWidth
                variant="filled"
                type="date"
                label="Date d'arrivée" 
                onChange={handleChange}
                onBlur={handleBlur}
                name="date_arrive"
                value={values.date_arrive}
                InputLabelProps={{
                  shrink: true,
                }}
                error={!!touched.date_arrive && errors.date_arrive }
                helperText= {touched.date_arrive && errors.date_arrive}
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
                Mettre à jour les données du dossier
              </Button>
            </Box>
          </form>
        )}
      </Formik> 

    </Box>
  )
}

export default UpDossier
