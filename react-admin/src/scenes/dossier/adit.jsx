import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ExoregEx = /^(?:19|20)\d{2}$/;
const ObjetRegExp =
  /^([A-Z][a-z'’\s]*)(\s[A-Z][a-z'’\s]*)?(\s[A-Z][a-z'’\s]*)?$/;

const dossierSchema = yup.object().shape({
  idpos: yup.string().required("required"),
  objet: yup
    .string()
    .matches(ObjetRegExp, "Objet inséré invalide")
    .required("required"),
  exercice: yup
    .string()
    .matches(ExoregEx, "L'année insérer est invalide")
    .required("required"),
  date_arrive: yup.date().required("required"),
});

const AddDossier = () => {
  const navigate = useNavigate();

  const [depot, setDepot] = useState([]);
  const [initialNumdos, setInitialNumdos] = useState("");

  const initialValues = {
    numdos: initialNumdos,
    idpos: "",
    objet: "",
    exercice: "",
    date_arrive: "",
  };

  useEffect(() => {
    const fetchAllDepot = async () => {
      try {
        const response = await axios.get("http://localhost:8800/options");
        if (Array.isArray(response.data)) {
          setDepot(response.data);
        } else {
          console.error("La réponse n'est pas un tableau :", response.data);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    };

    const fetchNewId = async () => {
      try {
        const response = await axios.get("http://localhost:8800/newid");
        setInitialNumdos(response.data.numdos);
      } catch (error) {
        console.error("Erreur lors de la récupération du nouvel ID :", error);
      }
    };

    fetchAllDepot();
    fetchNewId();
  }, []);

  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = async (values) => {
    try {
      // Utilisez values (contenant les valeurs du formulaire) et initialNumdos pour construire l'objet à envoyer
      const dossierData = {
        numdos: initialNumdos,
        idpos: values.idpos,
        objet: values.objet,
        exercice: values.exercice,
        date_arrive: values.date_arrive,
      };

      // Utilisez axios pour envoyer les données au backend
      await axios.post("http://localhost:8800/dossier", dossierData);
      // Naviguez vers la page souhaitée après l'enregistrement
      navigate("/dossier");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Nouveau dossier"
          subtitle="Ajouter un nouveau dossier"
        ></Header>
      </Box>
      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={dossierSchema}
      >
        {({
          values,
          errors,
          touched,
          handleBlur,
          handleChange,
          handleSubmit,
        }) => (
          <form onSubmit={handleSubmit}>
            <Box
              display="grid"
              gap="30px"
              gridTemplateColumns="repeat(4, minmax(0, 1fr))"
              sx={{
                "& > div:": { gridColumn: isNonMobile ? undefined : "span 4" },
              }}
            >
              <FormControl
                variant="filled"
                sx={{
                  gridColumn: "span 4",
                }}
              >
                <InputLabel> Selectionner un dépositaire</InputLabel>
                <Select
                  onChange={handleChange}
                  fullWidth
                  variant="filled"
                  label="idpos"
                  onBlur={handleBlur}
                  name="idpos"
                  value={values.idpos}
                  error={!!touched.idpos && !!errors.idpos}
                  helperText={touched.idpos && errors.idpos}
                >
                  {depot.map((d) => (
                    <MenuItem key={d.idpos} value={d.idpos}>
                      {" "}
                      {d.idpos} ( {d.nom} {d.prenom} ){" "}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                onChange={handleChange}
                fullWidth
                variant="filled"
                type="text"
                label="Objet"
                onBlur={handleBlur}
                name="objet"
                value={values.objet}
                error={!!touched.objet && errors.objet}
                helperText={touched.objet && errors.objet}
                sx={{
                  gridColumn: "span 4",
                }}
              />
              <TextField
                onChange={handleChange}
                fullWidth
                variant="filled"
                type="text"
                label="Exercice"
                onBlur={handleBlur}
                name="exercice"
                value={values.exercice}
                error={!!touched.exercice && errors.exercice}
                helperText={touched.exercice && errors.exercice}
                sx={{
                  gridColumn: "span 4",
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
                error={!!touched.date_arrive && errors.date_arrive}
                helperText={touched.date_arrive && errors.date_arrive}
                sx={{
                  gridColumn: "span 4",
                }}
              />
            </Box>
            <Box display="flex" justifyContent="end" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Enregistrer le nouveau dossier
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default AddDossier;
