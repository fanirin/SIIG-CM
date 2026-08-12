import { Box, Button, TextField } from '@mui/material';
import React, { useRef, useState } from 'react';
import Header from '../../components/Header';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
// ... autres imports

const Finalisation = () => {
    const { numdos } = useParams();
    const headerTitle = `Finaliser le dossier numéro : ${numdos}`;
    const navigate = useNavigate();
    const textareaRef = useRef(null);
    const [motif, setmotif] = useState("");
    const [motifRequired, setMotifRequired] = useState(false);

    const handleRejeterClick = () => {
        // Rend le textarea "motif" requis lorsque l'utilisateur appuie sur "Rejeter"
        setMotifRequired(true);
    };

    const handleMotifChange = (e) => {
        const newValue = e.target.value;
        setmotif(newValue);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const action = e.nativeEvent.submitter.name;
        if(action === 'valider'){
            const observation = 'Valider' 
            const dataToSend = {
                observation,
                motif
            }
            try{
                await axios.put("http://localhost:8800/dos/"+numdos, dataToSend)
                navigate(`/voirdossier/${numdos}`)
            }catch(err){
                console.log(err)
            }
        }else{
            const observation = 'Rejeter'
            const dataToSend = {
                observation,
                motif
            }
            try{
                await axios.put("http://localhost:8800/dos/"+numdos, dataToSend)
                navigate(`/voirdossier/${numdos}`)
            }catch(err){
                console.log(err)
            }
        }
    };

    return (
        <Box m="20px">
            <Box display="flex" justifyContent="space-between" alignItems="center">
                <Header title={headerTitle} subtitle="Dernier traitement du dossier" />
            </Box>
            <form onSubmit={handleFormSubmit} >
                <Box className="mb-3">
                    <TextField
                        fullWidth
                        variant='filled'
                        name="motif"
                        id="motif"
                        rows="3"
                        ref={textareaRef}
                        onChange={handleMotifChange}
                        type='text'
                        label="Motif"
                        multiline
                        required={motifRequired}
                    />
                </Box>
                <Box className="d-flex gap-1">
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        onClick={() => setMotifRequired(false)}
                        name='valider'
                    >
                        Valider
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        onClick={handleRejeterClick}
                        name="rejeter"
                    >
                        Rejeter
                    </Button>
                </Box>
            </form>
        </Box>
    );
};

export default Finalisation;
