import { useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar"; 
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { clearSession } from "../../auth";
import { tokens } from "../../theme";
import  HomeOutlinedIcon  from "@mui/icons-material/HomeOutlined"; 
import  FolderIcon from '@mui/icons-material/Folder';
import  MenuOutlinedIcon  from "@mui/icons-material/MenuOutlined";
import  PersonOutlinedIcon  from "@mui/icons-material/PersonOutlined";
import  LogoutIcon from '@mui/icons-material/Logout'; 
import  BarChartOutlinedIcon  from "@mui/icons-material/BarChartOutlined"; 
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import  HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import "react-pro-sidebar/dist/css/styles.css";
import 'bootstrap/dist/css/bootstrap.min.css';


const Item = ({title, to, icon, selected, setSelected, onClick})=>{
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return(
    <MenuItem 
        active={selected===title} 
        style={{color: colors.grey[100]}} 
        onClick={()=>{
          setSelected(title);
          onClick?.();
        }} 
        icon={icon} 
    >
      <Typography>{title}</Typography>
      <Link to={to} />
    </MenuItem>
  )
}


const Sidebar = () =>{
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [selected, setSelected] = useState('Dashboard');
    const navigate = useNavigate();

    const handleLogout = () => {
      clearSession();
      navigate('/', { replace: true });
    };

    return (
    <Box
        sx={{
            "& .pro-sidebar-inner":{
                background :`${colors.primary[400]} !important `,
            },
            "& .pro-icon-wrapper":{
                backgroundColor : "transparent !important",
            },
            "& .pro-inner-item":{
                padding : "5px 35px 5px 20px !important",
            },
            "& .pro-inner-item:hover":{
                color: "#868dfb !important",
            },
            "& .pro-menu-item.active":{
                color: "#6870fa !important",
            }
        }}
    >
        <ProSidebar collapsed={isCollapsed}>
            <Menu iconShape="square">
                  {/* LOGO AND MENU ICON */}
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlinedIcon /> : undefined}
            style={{
              margin: "10px 0 20px 0",
              color: colors.grey[100],
            }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="15px"
              >
                <Typography variant="h3" color={colors.grey[100]}>
                  SIIG~CM
                </Typography>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlinedIcon />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          {/* USER  */}
          {!isCollapsed &&(
            <Box mb="25px" >
                <Box display="flex" justifyContent="center" alignItems="center" >
                    <img 
                        alt="MEF-Logo"
                        width="150px"
                        height="160px" 
                        style={{cursor:"pointer", borderRadius:"10px"}}
                    />
                </Box>
                <Box>
                    <Typography variant="h6" color={colors.grey[100]} fontWeight="bold" sx={{ m:"10px 0 0 10px"}} >Ministère de l'Economie et des Finances</Typography>
                    <Typography color={colors.greenAccent[500]} textAlign="center" >Service Régional du Budget </Typography>
                </Box>
            </Box>
          )}

            {/* MENU ITEMS */}
              <Box paddingLeft={isCollapsed ? undefined : "10%"} > 
                <Item
                  title="Accueil"
                  to="/home"
                  icon={<HomeOutlinedIcon/>}
                  selected={selected}
                  setSelected={setSelected}
                />
                <Item
                  title="Dossier"
                  to="/dossier"
                  icon={<FolderIcon/>}
                  selected={selected}
                  setSelected={setSelected}
                />
                <Item
                  title="Dépositaire"
                  to="/depositaire"
                  icon={<PersonOutlinedIcon/>}
                  selected={selected}
                  setSelected={setSelected}
                />
                <Item
                  title="Établissement"
                  to="/etab"
                  icon={<BusinessCenterOutlinedIcon/>}
                  selected={selected}
                  setSelected={setSelected}
                />
                <Item
                  title="Histogramme"
                  to="/bar"
                  icon={<BarChartOutlinedIcon/>}
                  selected={selected}
                  setSelected={setSelected}
                />
                <Item
                  title="FAQ"
                  to="/faq"
                  icon={<HelpOutlineIcon/>}
                  selected={selected}
                  setSelected={setSelected}
                />
                <Item
                  title="Deconnecter" 
                  icon={<LogoutIcon/>}
                  selected={selected}
                  setSelected={setSelected}
                  to="/"
                  onClick={handleLogout}
                />
              </Box>
            </Menu>
        </ProSidebar>

    </Box>
    )
}

export default Sidebar;
