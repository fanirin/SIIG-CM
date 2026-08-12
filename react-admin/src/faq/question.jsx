import { Box, useTheme, Typography} from '@mui/material'
import React from 'react'
import Header from '../components/Header'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { tokens } from '../theme'

const FAQ = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box m="20px" >
        <Box display="flex" justifyContent="space-between" alignItems="center" >
            <Header title="Frequently Asked Questions" subtitle="Bienvenu sur le FAQ" />
        </Box>
        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
            <Typography color={colors.greenAccent[500]} variant='h5' >
              Qui a conçu et réalisé cette Application Web ?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Tous deux, des étudiants en 2e année à l'École National de l'Informatique (ENI) , ANDRIAMAOLINTSOA Tatiana et ANDRIATOMBONTSOA Fanirininony 
              ont conçu et réalisé cette application web dont vous avez la chance d'utiliser.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion defaultExpanded >
          <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
            <Typography color={colors.greenAccent[500]} variant='h5' >
              Qui contacter en cas de panne ou d'ajout de nouveau besoin sur l'application?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Chacun de nous est capable de vous aidez en cas de problèmes, de ce fait, vous pourriez nous appeler tous les deux où l'un de nous 
              seulement. <br /> Voici nos contact : <br />
              ANDRIAMAOLINTSOA Tatiana : 
              <br/> <span style={{margin:"20px"}}>Tel : +261 34 20 941 80 </span>  
              <br/> <span style={{margin:"20px"}}>Gmail : tatianaandriaa@gmail.com </span> 
              <br /> ANDRIAMATOMBONTSOA Faniry :
              <br/> <span style={{margin:"20px"}}>Tel : +261 34 20 941 80 </span>  
              <br/> <span style={{margin:"20px"}}>Gmail : faniryandriatombontsoa@gmail.com </span>  
            </Typography>
          </AccordionDetails>
        </Accordion> 
    </Box>
  )
}

export default FAQ
