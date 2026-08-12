import React from 'react';
import { Box, Typography } from "@mui/material"; 

class ComponentToPrint extends React.Component{
     render(){
         const {numdos} = this.props;
         const {exercice} = this.props;
         const {sigle} = this.props;
         const {dateBor}= this.props;
         const {budget}= this.props;
         const {code} = this.props;
         const {sum} = this.props;
         const {nom1} = this.props;
         const {nom2} = this.props;
         const {nom3} = this.props;
         const {total} = this.props;
         const {nom} = this.props;
         const {chef} = this.props;
         const {genre} = this.props;
         const {titre} = this.props;
         const {lieu} = this.props;
         const {localisation} = this.props;

         
        const currentYear = new Date().getFullYear(); 
        const startYear = 2023; // Année de départ
        const endYear = 2099; // Année de fin
        const myConstant =
            currentYear >= startYear && currentYear <= endYear
            ? currentYear - startYear + 23
            : 0; 
 
         const tableCellStyle = {
             border: "1px solid black",
             padding: "10px",
           }; 
         return(
             <Box m="20px" sx={{ backgroundColor : "white", color : "black", width:"816px", height:"1056px" }} >
         <Box display="flex" justifyContent="center" alignItems="center" >
             <img 
             alt="MEF-Logo"
             width="100px"
             height="50px"
             src={`../../assets/Repoblika.png`}
             style={{cursor:"pointer"}}
             />
         </Box>
         <Box m="20px" sx={{
             display : "flex",
             gap : "140px"
         }} >
             <Box
             marginLeft="50px"
             >
                 <Typography sx={{ fontSize : "11px"}} >
                     MINISTERE DE L'ECONOMIE ET DES FINANCES <br />
                     <span style={{ padding : "60px" }} > SECRETARIAT GENERAL </span> <br />
                     DIRECTION GÉNÉRAL DU BUDGET ET DES FINANCES <br/> 
                     <span style={{ padding : "60px" }} > DIRECTION DU BUDGET </span> <br />
                     SERVICE REGIONAL DU BUDGET HAUTE MATSIATRA <br />
                     <span style={{ padding : "70px" }}> FIANARANTSOA </span> <br />
                     <span style={{ padding : "90px" }}> ------- </span> <br /> <br />
                     <span style={{ textDecoration:"underline", whiteSpace:"pre-wrap"}}>N°   {numdos}   -{myConstant}</span>/MEF/SG/DGBF/DB/SRB/HM.F
                 </Typography>
             </Box>
             <Box>
                 <Typography sx={{ fontSize : "11px"}} >
                     Fianarantsoa, le <br /> <br /> <br />
                     LE MINISTRE DE L'ECONOMIE ET <br />
                     <span style={{ padding : "30px" }}> DES FINANCES </span> <br /> <br />
                     <span style={{ padding : "60px" }}> à </span> <br /> <br />
                      {genre} {titre} <br />
                     <span style={{ padding : "60px", textDecoration:"underline" }}>"{localisation}" </span> <br /> <br />
                 </Typography>
             </Box>
         </Box>
         <Box
         marginLeft="70px"
         marginRight="130px" 
         >
             <Typography sx={{ fontSize : "11px"}}>
                 <span style={{ textDecoration:"underline"}}> OBJET :  </span> Approbation du Compte Matières de l'exercice {exercice} <br />
                 <span style={{ textDecoration:"underline"}}> RÉFÉRENCE : </span> Votre N° <span style={{ textDecoration:"underline"}}> {sigle} </span> du {dateBor} <br /> <br />
                 <span style={{ padding : "40px" }}> J'ai l'honneur de vous faire connaître que le compte matière du <span style={{ fontWeight:"bold"}}> {lieu} </span> </span> <br /> <br />
             </Typography>
             <Box  sx={{
             display : "flex",
             gap : "350px"
         }} >
                 <Box 
                 >
                     <Typography sx={{ fontSize : "11px"}}>
                         <span style={{ textDecoration:"underline"}}> EXERCICE : </span > <span style={{ fontWeight:"bold"}}> {exercice} </span> <br />
                         <span style={{ textDecoration:"underline"}}> CHAPITRE : </span> <span style={{ fontWeight:"bold"}}> {code} </span> <br /> <br />
                     </Typography>
                 </Box>
                 <Box>
                     <Typography sx={{ fontSize : "11px"}}>
                         <span  style={{ textDecoration:"underline"}}> BUDGET : </span> <span style={{ fontWeight:"bold"}}> {budget} </span> <br />
                         <span  style={{ textDecoration:"underline"}}> ARTICLE : </span>  <br /> <br />
                     </Typography>
                 </Box>
             </Box>
         </Box>
         <Box
         marginLeft="70px"
         marginRight="130px">
             <Typography sx={{ fontSize : "11px"}} >
                 Relatif au matériel en service a été approuvé. <br />
                 <span style={{ padding : "40px" }}> Ce compte accuse au 31 Décembre {exercice} un éxistant de <span style={{ fontWeight:"bold"}}>{sum} ARIARY /-</span></span> <br />
                 Ainsi détaillé : <br /> <br />
             </Typography>
             
             <table style={{ borderCollapse: "collapse", width: "100%", }} >
                 <tbody>
                 <tr>
                     <td style={tableCellStyle} > <Typography sx={{ fontSize : "11px", fontWeight:"bold"}} > NOMENCLATURES </Typography>  </td>
                     <td style={tableCellStyle} > <Typography sx={{ fontSize : "11px", fontWeight:"bold"}} > MONTANT </Typography>  </td>
                     <td style={tableCellStyle} > <Typography sx={{ fontSize : "11px", fontWeight:"bold"}} > OBSERVATION </Typography>  </td>
                 </tr>
                 <tr>
                     <th style={tableCellStyle} > <br /> 
                         <span style={{ padding : "50px" }}> 03..............</span>   <br /> <br />
                         <span style={{ padding : "50px" }}> 05..............</span> <br /> <br />
                         {nom && (
                            <span style={{ padding: "50px" }}> {nom}............</span> 
                        )} <br /> <br />
                         <span style={{ padding : "50px" }}> TOTAL :.........</span>         <br /> <br />
                         
                         <br /> <br /> <br /> <br /> <br /> <br /> <br /> 
                         <br /> <br /> <br /> <br /> <br /> 
                     </th>  
                     <th style={tableCellStyle} >
                     <br /> 
                         <span> <Typography sx={{ fontSize : "11px", fontWeight:"bold"}} > {nom1} </Typography> </span> <br />
                         <span> <Typography sx={{ fontSize : "11px", fontWeight:"bold"}} > {nom2} </Typography> </span>  <br />
                         <span> <Typography sx={{ fontSize : "11px", fontWeight:"bold"}} > {nom3} </Typography> </span>  <hr />
                         <span> <Typography sx={{ fontSize : "11px", fontWeight:"bold"}} > {total} </Typography> </span>  <br />
                         
                         <br /> <br /> <br /> <br /> <br /> <br /> <br /> 
                         <br /> <br /> <br /> <br /> <br /> 
                     </th>
                     <th style={tableCellStyle}> 
                         <br /> <br /> <br /> <br /> <br /> <br /> <br />
                         <Typography sx={{ fontSize : "11px", margin:"20px"}} >  
                             P. LE MINISTRE DE L'ECONOMIE <br />
                             <span style={{ padding : "30px" }}> ET DES FINANCES </span> <br />
                             <span style={{ padding : "33px" }}> Et par Délégation </span> <br />
                             <span> LE CHEF DE SERVICE REGIONAL </span> <br />
                             <span style={{ padding : "50px" }}> DU BUDGET </span> <br /> <br /> <br /> 
                             <span> {chef} </span>
                         </Typography>
                         
                         <br /> <br /> <br /> <br /> <br /> 
                     </th>
                 </tr>
                 </tbody>
             </table>
         </Box>
     </Box>
         )
     }
 }

export default ComponentToPrint;
