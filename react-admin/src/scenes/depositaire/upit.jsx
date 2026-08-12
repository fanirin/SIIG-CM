import { Box, Button, FormControl, MenuItem,InputLabel, Select, TextField, useMediaQuery } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Header from '../../components/Header';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik } from 'formik';
import * as yup from "yup";
import axios from 'axios';

const Updepositaire = () => {
  const { idpos } = useParams();
  const headerTitle = `Dépositaire : ${idpos}`;
  const navigate = useNavigate();
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [depot, setDepot] = useState([]);
  const NameregEx = /^[A-Z][a-z'’\s]*$/;
  const PreRegExp = /^([A-Z][a-z'’\s]*)(\s[A-Z][a-z'’\s]*)?(\s[A-Z][a-z'’\s]*)?$/;
  const PhoneRegEx = /^\+261 \d{2} \d{2} \d{3} \d{2}$/;
  
  const depositSchema = yup.object().shape({  
    nom: yup
      .string()
      .matches(NameregEx, "Objet inséré invalide")
      .required("required"),
    prenom: yup
      .string()
      .matches(PreRegExp, "prenom inséré invalide")
      .required("required"),  
    id_etab: yup
      .string() 
      .required("required"),  
    telephone: yup
      .string()
      .matches(PhoneRegEx, "Le numéro doit commencer par +261 et contenir des espaces entre les nombres ex : +261 34 00 000 00 ")
      .required("required"),  
  }); 

  const [posit, setPosit] = useState({});
  const [initialValues, setInitialValues] = useState({
    idpos: "",
    nom: "",
    prenom: "",
    id_etab: "",
    telephone: "",
  });

  useEffect(() => {
    const fetchAllDepot = async () => {
      try {
        const response = await axios.get("http://localhost:8800/etabloption");
        if (Array.isArray(response.data)) {
          setDepot(response.data);
        } else {
          console.error("La réponse n'est pas un tableau :", response.data);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
  }; 

  fetchAllDepot(); 
  }, []);

  useEffect(() => {  
    const fetchNewId = async () => {
      try {
        const response = await axios.get("http://localhost:8800/depositaire/"+idpos);
        if (Array.isArray(response.data) && response.data.length > 0) {
          setPosit(response.data[0]);
        }else {
          console.error("La réponse n'est pas un tableau ou est vide :", response.data);
        }
        
      } catch (error) {
        console.error('Erreur lors de la récupération du nouvel ID :', error);
      }
    };
   
    fetchNewId(); 
  }, [idpos]); 

  useEffect(() => {
    // Mettez à jour les valeurs initiales lorsque posit change
    setInitialValues({
      idpos: posit.idpos || "",
      nom: posit.nom || "",
      prenom: posit.prenom || "",
      id_etab: posit.id_etab || "",
      telephone: posit.telephone || "",
    });
  }, [posit]); 

  const handleFormSubmit = async (values) =>{ 
    try {
      const depositData = { 
        idpos: idpos,
        nom: values.nom,
        prenom: values.prenom,
        id_etab: values.id_etab,
        telephone: values.telephone,
      }; 

      await axios.put("http://localhost:8800/depositaire/"+idpos, depositData);
      navigate("/depositaire");  
    } catch (err) {
      console.log(err);
    } 
  }

  return (
    <Box m="20px" >
      <Box display="flex" justifyContent="space-between" alignItems="center"  >
        <Header title={headerTitle} subtitle="Mettre à jour le dépositaire" ></Header>   
      </Box>
      <Formik
          enableReinitialize
          onSubmit={handleFormSubmit} 
          initialValues={initialValues}
          validationSchema={depositSchema} 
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
                label="Nom du dépositaire"
                onBlur={handleBlur}
                name='nom'
                value={values.nom}
                error={!!touched.nom && errors.nom }
                helperText= {touched.nom && errors.nom}
                sx={{
                  gridColumn: "span 4"
                }}
              /> 
              <TextField
                onChange={handleChange} 
                fullWidth
                variant='filled'
                type='text'
                label="Prénom du dépositaire"
                onBlur={handleBlur}
                name='prenom'
                value={values.prenom}
                error={!!touched.prenom && errors.prenom }
                helperText= {touched.prenom && errors.prenom}
                sx={{
                  gridColumn: "span 4"
                }}
              />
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
                label="Identifiant d'Établissement"
                name='id_etab'
                value={values.id_etab}
                error={!!touched.id_etab && !!errors.id_etab}  
              >  
                {depot.map((d) => (
                  <MenuItem key={d.id_etab} value={d.id_etab}>
                    {d.id_etab} ({d.nom_etab})
                  </MenuItem>
                ))} 
              </Select>
              </FormControl>  
              <TextField 
                fullWidth
                variant="filled"
                type="text"
                label="Numéro Téléphone" 
                onChange={handleChange}
                onBlur={handleBlur}
                name="telephone"
                value={values.telephone} 
                error={!!touched.telephone && errors.telephone }
                helperText= {touched.telephone && errors.telephone}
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
                Mettre à jour les données du dépositaire
              </Button>
            </Box>
          </form>
        )}
      </Formik> 
    </Box>
  )
}

export default Updepositaire;
