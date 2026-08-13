import { ColorModeContext, useMode } from "./theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Routes ,Route, useLocation } from "react-router-dom";
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";
import Dashboard from "./scenes/dashboard";
import Dossier from "./scenes/dossier"; 
import AddDossier from "./scenes/dossier/adit";
import UpDossier from "./scenes/dossier/upit";
import Voirdossier from "./scenes/dossier/voir"; 
import Depositaire from "./scenes/depositaire";
import Addepositaire from "./scenes/depositaire/adit";
import Updepositaire from "./scenes/depositaire/upit"; 
import FAQ from "./faq/question"; 
import BarChart from "./components/BarChart";
import Bar from "./bar";
import Traitement from "./scenes/dossier/traite";   
import Conversion from "./scenes/dossier/letter";
import Appreciatif from "./scenes/dossier/apptraite";
import Finalisation from "./scenes/dossier/final";
import Modification from "./scenes/dossier/upmit";
import ModifApp from "./scenes/dossier/upapp";
import ModFinal from "./scenes/dossier/upfin";
import Cfsortie from "./scenes/dossier/sorti";
import Etablissement from "./scenes/etablissement";
import AddEtab from "./scenes/etablissement/adit";
import UpEtab from "./scenes/etablissement/upit";
import Arrivecf from "./scenes/dossier/arrive";
import SortieDossier from "./scenes/dossier/finsor";
import Quitus from "./scenes/dossier/pdf";
import Recherche from "./scenes/global/Recherche";
import Form from "./scenes/dossier/form"; 
import Login from "./scenes/global/Login"; 
import ProtectedRoute from "./components/ProtectedRoute";
import { getToken } from "./auth";

 
function App() {
  const [theme, colorMode] = useMode(); 
  const location = useLocation();

  // Liste des chemins pour lesquels la Sidebar doit être masquée
  const pathsWithoutSidebar = ["/"];

  // Vérifier si le chemin actuel nécessite la Sidebar
  const showSidebar = getToken() && !pathsWithoutSidebar.includes(location.pathname);  
   
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline/>
        <div className="app">  
        {showSidebar && <Sidebar />}
          <main className="content">
          {showSidebar && <Topbar/>}  
            <Routes>
              <Route path="/" element={<Login/>} />
              <Route element={<ProtectedRoute />}>
              <Route path="/home" element={<Dashboard/>} />
              <Route path="/etab" element={<Etablissement/>} /> 
              <Route path="/addetablissement" element={<AddEtab/>} />
              <Route path="/upetablissement/:id_etab" element={<UpEtab/>} />
              <Route path="/dossier" element={<Dossier/>} /> 
              <Route path="/addossier" element={<AddDossier/>} />
              <Route path="/updossier/:numdos" element={<UpDossier/>} />
              <Route path="/voirdossier/:numdos" element={<Voirdossier/>} />
              <Route path="/depositaire" element={<Depositaire/>} />
              <Route path="/addepositaire" element={<Addepositaire/>} />
              <Route path="/updepositaire/:idpos" element={<Updepositaire/>} /> 
              <Route path="/faq" element={<FAQ/>} />  
              <Route path="/histogramme" element={<BarChart/>} />
              <Route path="/bar" element={<Bar/>} /> 
              <Route path="/traite/:numdos" element={<Traitement/>} /> 
              <Route path="/con" element={<Conversion/>} /> 
              <Route path="/app/:numdos" element={<Appreciatif/>} /> 
              <Route path="/final/:numdos" element={<Finalisation/>} /> 
              <Route path="/mod/:numdos" element={<Modification/>} /> 
              <Route path="/modapp/:numdos" element={<ModifApp/>} /> 
              <Route path="/modfinal/:numdos" element={<ModFinal/>} /> 
              <Route path="/sortiecf/:numdos" element={<Cfsortie/>} /> 
              <Route path="/arrivecf/:numdos" element={<Arrivecf/>} /> 
              <Route path="/sortieFinalcf/:numdos" element={<SortieDossier/>} /> 
              <Route path="/recherche/:inputValue" element={<Recherche/>} /> 
              <Route path="/formule/:numdos" element={<Form/>} />   
              <Route path="/pdf/:numdos" element={<Quitus/>} /> 
              </Route>
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
