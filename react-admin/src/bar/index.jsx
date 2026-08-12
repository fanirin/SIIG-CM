import { Box } from '@mui/material'
import React from 'react'
import BarChart from '../components/BarChart'
import Header from '../components/Header'

const Bar = () => {
  return (
    <Box m="20px" >
        <Header title="Histogramme" subtitle="Diagramme représentant le nombre de dossier enregistré par mois" />
        <Box height="75vh" >
            <BarChart/>
        </Box>
    </Box>
  )
}

export default Bar
