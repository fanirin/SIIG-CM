import { Box, IconButton, useTheme } from "@mui/material";
import { useContext } from "react";
import { ColorModeContext, tokens } from "../../theme";
import InputBase from '@mui/material/InputBase';
import  LightModeOutlinedIcon  from "@mui/icons-material/LightModeOutlined";
import  DarkModeOutlinedIcon  from "@mui/icons-material/DarkModeOutlined";
import  NotificationsOutlinedIcon  from "@mui/icons-material/NotificationsOutlined";
import  SettingsOutlinedIcon  from "@mui/icons-material/SettingsOutlined";
import  PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import  SearchIcon  from "@mui/icons-material/Search";
import { useNavigate } from 'react-router-dom'; 
import { clearSession, getUser } from '../../auth';

const Topbar = () =>{
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const colorMode = useContext(ColorModeContext);
    const navigate = useNavigate() 
    const user = getUser();

    const handleSub = (event) => {
        event.preventDefault(); // Prevents the default form submission behavior
    
        // Access the input value and perform your desired action
        const inputValue = event.target.querySelector('input').value;
    
        if (inputValue.trim() !== '') {
          // Call your function or perform actions here
          console.log('Submit with input:', inputValue);
          navigate(`/recherche/${inputValue}`)

        } else {
          console.log('Input is empty. Nothing to submit.');
        }
      };

    return (
    <Box display="flex" justifyContent="space-between" p={2}>
        {/*  Search Bar */}
        <Box display="flex" backgroundColor={colors.primary[400]} borderRadius="3px" >
        <form onSubmit={handleSub}>
        <InputBase sx={{ ml: 2, flex: 1 }} placeholder="Search" />
        <IconButton type="submit" sx={{ p: 1 }}>
          <SearchIcon />
        </IconButton>
      </form>
        </Box>
        {/* ICONS */}
        <Box display="flex">
            <IconButton onClick={colorMode.toggleColorMode} >
                {theme.palette.mode==='dark'? (
                    <DarkModeOutlinedIcon/>
                ):(
                    <LightModeOutlinedIcon/>    
                )}
            </IconButton>
            <IconButton>
                <NotificationsOutlinedIcon/>
            </IconButton>
            <IconButton>
                <SettingsOutlinedIcon/>
            </IconButton>
            <IconButton>
                <PersonOutlinedIcon/>
            </IconButton>
            <Box display="flex" alignItems="center" px={1}>{user?.username}</Box>
            <IconButton title="Déconnexion" onClick={() => {
                clearSession();
                navigate('/');
            }}>
                <LogoutOutlinedIcon/>
            </IconButton>
        </Box>
    </Box>
    )
}

export default Topbar;
