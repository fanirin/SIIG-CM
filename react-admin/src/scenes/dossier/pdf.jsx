import React, { useEffect, useRef, useState } from 'react'; 
import ReactToPrint from 'react-to-print';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ComponentToPrint from './print';
import { useLocation } from 'react-router-dom';
import { Box, Button } from '@mui/material';

function convertirEnLettres(nombre) {
    const unites = ['', 'UN', 'DEUX', 'TROIS', 'QUATRE', 'CINQ', 'SIX', 'SEPT', 'HUIT', 'NEUF'];
    const dizaines = ['', 'DIX', 'VINGT', 'TRENTE', 'QUARANTE', 'CINQUANTE', 'SOIXANTE', 'SOIXANTE-DIX', 'QUATRE-VINGT', 'QUATRE-VINGT-DIX'];
    const exceptions = {
      11: 'ONZE', 12: 'DOUZE', 13: 'TREIZE', 14: 'QUATORZE', 15: 'QUINZE', 16: 'SEIZE',
      70: 'SOIXANTE-DIX', 71: 'SOIXANTE ET ONZE', 72: 'SOIXANTE-DOUZE', 73: 'SOIXANTE-TREIZE', 74: 'SOIXANTE-QUATORZE', 75: 'SOIXANTE-QUINZE', 76: 'SOIXANTE-SEIZE',
      80: 'QUATRE-VINGTS', 81: 'QUATRE-VINGT-UN', 82: 'QUATRE-VINGT-DEUX', 83: 'QUATRE-VINGT-TROIS', 84: 'QUATRE-VINGT-QUATRE', 85: 'QUATRE-VINGT-CINQ', 86: 'QUATRE-VINGT-SIX', 87: 'QUATRE-VINGT-SEPT', 88: 'QUATRE-VINGT-HUIT', 89: 'QUATRE-VINGT-NEUF',
      90: 'QUATRE-VINGT-DIX'
    };

    function convertirGroupeDeTroisChiffres(groupe) {
      const centaines = Math.floor(groupe / 100);
      const reste = groupe % 100;

      let resultat = '';

      if (centaines > 0) {
        resultat += (centaines > 1 ? unites[centaines] + ' ' : '') + 'CENT';
        if (reste > 0) {
          resultat += ' ';
        }
      }

      if (exceptions[reste]) {
        resultat += exceptions[reste];
      } else {
        const dizaine = Math.floor(reste / 10);
        const unite = reste % 10;

        if (dizaine > 1) {
          resultat += dizaines[dizaine];
          if (unite > 0) {
            resultat += '-' + unites[unite];
          }
        } else if (reste > 0) {
          resultat += unites[unite];
        }
      }

      return resultat;
    }

    if (nombre === 0) {
      return 'ZÉRO';
    }

    let resultatFinal = '';
    const milliards = Math.floor(nombre / 1000000000);
    const millions = Math.floor((nombre % 1000000000) / 1000000);
    const milliers = Math.floor((nombre % 1000000) / 1000);
    const unite = nombre % 1000;

    if (milliards > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(milliards) + ' ' + (milliards > 1 ? 'MILLIARDS' : 'MILLIARD') + ' ';
    }

    if (millions > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(millions) + ' ' + (millions > 1 ? 'MILLIONS' : 'MILLION') + ' ';
    }

    if (milliers > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(milliers) + ' ' + (milliers > 1 ? 'MILLES' : 'MILLE') + ' ';
    }

    if (unite > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(unite);
    }

    return resultatFinal.trim();
  }

 
const Quitus = () => {
    const componentRef = useRef(null);
    const {numdos} = useParams();
    const [exercice, setExercice] = useState();
    const [sigle, setSigle] = useState();
    const [dateBor, setdatebor] = useState();
    const [budget, setbudget] = useState();
    const [code, setcode] = useState();
    const [somme, setsomme] = useState();
    const [total, settotal] = useState();
    const [nom1, setnom1] = useState();
    const [nom2, setnom2] = useState();
    const [nom3, setnom3] = useState();
    const [nom, setNom] = useState();
    const [localisation, setlocalisation] = useState();


    const location = useLocation();

    const params = new URLSearchParams(location.search);
    const chef = params.get('chef');
    const genre = params.get('genre');
    const titre = params.get('titre');
    const lieu = params.get('lieu');

    useEffect(() => {
        const fetchAlldossier = async () => {
          try {
            const response = await axios.get(`http://localhost:8800/exercice/${numdos}`);
            const res = await axios.get(`http://localhost:8800/sigle/${numdos}`);
            const resp = await axios.get("http://localhost:8800/date_bordo/"+numdos);
            const rep = await axios.get("http://localhost:8800/budget/"+numdos);
            const rp = await axios.get("http://localhost:8800/code/"+numdos);
            const rps = await axios.get("http://localhost:8800/somme/"+numdos); 
            const tot = await axios.get("http://localhost:8800/total/"+numdos);
            const val = await axios.get(`http://localhost:8800/montant/${numdos}`); 
            if (Array.isArray(response.data)) { 
                setExercice(response.data[0].exercice)
            }
            if (Array.isArray(res.data)) { 
                setSigle(res.data[0].sigle)
            }
            if (Array.isArray(rep.data)) { 
              setbudget(rep.data[0].budget)
            }
            if (Array.isArray(rp.data)) { 
              setcode(rp.data[0].codeSOA)
            }
            if (Array.isArray(resp.data)) { 
                setdatebor(resp.data[0].date_bor)
            }
            if (Array.isArray(rps.data)) { 
              setsomme(rps.data[0].somme)
            } 
            if (Array.isArray(tot.data)) { 
              settotal(tot.data[0].somme)
            }
            if (Array.isArray(val.data)) { 
              setnom1(val.data[0].montant)
              setnom2(val.data[1].montant)
              setnom3(val.data[2].montant)
            }
            else {
              console.error("La réponse n'est pas un tableau :", response.data);
            }
          } catch (error) {
            console.error("Erreur lors de la récupération des données :", error);
          }
        };
        fetchAlldossier();
      }, [numdos]);  
    
      useEffect(() => {
        const fetchAlldossier = async () => {
            try {
                const rpn = await axios.get("http://localhost:8800/nom/" + numdos);
                const val = await axios.get(`http://localhost:8800/localisation/${numdos}`); 
                if (rpn.data && rpn.data.codeNumerique) {
                    setNom(rpn.data.codeNumerique);
                }
                if (Array.isArray(val.data)) { 
                  setlocalisation(val.data[0].localisation) 
                }
                else {
                    console.error("La réponse ne contient pas la propriété attendue :", rpn.data);
                }
            } catch (error) {
                console.error("Erreur lors de la récupération des données :", error);
            }
        };
        fetchAlldossier();
    }, [numdos]);

    const letter = somme;
    const sum =  convertirEnLettres(letter)  
    
    
    return (
        <Box>
            <ReactToPrint
              trigger={() => {
                return (
                  <Box m="20px" >
                    <Button variant="contained" color="success">
                      Imprimer en PDF !
                    </Button>
                  </Box>
                );
              }}
              content={() => componentRef.current}
            />
            <ComponentToPrint 
            ref={componentRef} 
            numdos={numdos}
            exercice = {exercice}
            sigle = {sigle} 
            dateBor = {dateBor}
            budget = {budget}
            code = {code} 
            sum = {sum}
            nom1 = {nom1}
            nom2 = {nom2}
            nom3 = {nom3}
            total = {total}
            nom = {nom}
            chef = {chef}
            genre = {genre}
            titre = {titre}
            lieu = {lieu}
            localisation = {localisation}
            /> 
        </Box>
    );
};

export default Quitus;
