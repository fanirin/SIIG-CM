import express from "express";  
import mysql from "mysql2"
import cors from "cors"
import bcrypt from "bcryptjs"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"

dotenv.config({ path: new URL("./.env", import.meta.url) })

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET doit contenir au moins 32 caractères.");
}

const app = express()

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "matiere",
    waitForConnections: true,
    connectionLimit: 10

})

const sendDbError = (res, err) => {
    console.error("Erreur MySQL:", err);
    return res.status(500).json({
        error: "La base de données est indisponible ou la requête a échoué."
    });
};

app.use(express.json())

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000" }))

app.get("/",(req,res)=>{
    res.json("Hello this the backend !")
})

app.post("/auth/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Identifiant et mot de passe requis." });
    }

    db.query(
        "SELECT id, username, password_hash, role FROM users WHERE username = ? AND active = 1 LIMIT 1",
        [username],
        async (err, rows) => {
            if (err) return sendDbError(res, err);

            const user = rows[0];
            if (!user || !(await bcrypt.compare(password, user.password_hash))) {
                return res.status(401).json({ error: "Identifiants incorrects." });
            }

            const token = jwt.sign(
                { sub: user.id, username: user.username, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || "8h" }
            );

            return res.json({
                token,
                user: { id: user.id, username: user.username, role: user.role }
            });
        }
    );
});

const requireAuth = (req, res, next) => {
    const authorization = req.headers.authorization || "";
    const token = authorization.startsWith("Bearer ")
        ? authorization.slice(7)
        : null;

    if (!token) {
        return res.status(401).json({ error: "Authentification requise." });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        return next();
    } catch (error) {
        return res.status(401).json({ error: "Session invalide ou expirée." });
    }
};

app.get("/auth/me", requireAuth, (req, res) => res.json({ user: req.user }));
app.use(requireAuth);

//ETABLISSEMENT

app.get("/etablissement",(req,res)=>{
    const q = "SELECT * FROM etablissement order by id_etab asc"
    db.query(q,(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})

app.get("/etablissement/:idpos", (req, res) => {
    const posid = req.params.idpos;
    const q = "SELECT * FROM etablissement WHERE id_etab = ?";
  
    // Ajoutez des logs de débogage pour vérifier la valeur de posid
    console.log("posid:", posid);
  
    db.query(q, [posid], (err, data) => {
      if (err) {
        // Gérez l'erreur correctement ici, par exemple, en envoyant une réponse d'erreur au client
        console.error("Erreur lors de la requête SQL:", err);
        return res.status(500).json({ error: "Erreur lors de la requête SQL" });
      }
  
      // Envoyez les données récupérées au client
      return res.json(data);
    });
});

app.get("/etabloption", (req, res) => {
    const q = "SELECT id_etab, nom_etab FROM etablissement order by id_etab asc ";
    db.query(q, (err, data) => {
      if (err) {
        return res.status(500).json({ error: "Erreur lors de la récupération des données" });
      }
  
      // Créez un tableau pour stocker les objets contenant idpos et prenom
      const etablissement = [];
  
      // Parcourez les données et créez des objets avec idpos et prenom
      data.forEach((row) => {
        etablissement.push({ id_etab: row.id_etab, nom_etab: row.nom_etab});
      });
  
      // Renvoyez les objets créés en tant que réponse JSON
      res.json(etablissement);
    });
  });

app.post("/etablissement", (req,res)=>{
    const q = "INSERT INTO etablissement (`nom_etab`,`localisation`) VALUES (?)"
    const values = [ 
        req.body.nom_etab,
        req.body.localisation
    ]

    db.query(q,[values],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Etablissement enregistrer avec succès !")
    })
})

app.put("/etablissement/:id_etab", (req, res) => {
    const id_etab = req.params.id_etab;
    const q = "UPDATE etablissement SET `nom_etab`= ?,`localisation`=? WHERE id_etab = ?";

    const values = [
        req.body.nom_etab,
        req.body.localisation
    ];

    db.query(q, [...values, id_etab], (err, data) => {
        if (err) return sendDbError(res, err);
        return res.json("Etablissement modifié avec succès !");
    });
});

app.delete("/etablissement/:id_etab", (req,res)=>{
    const id_etab = req.params.id_etab;
    const q  = " DELETE FROM etablissement WHERE id_etab = ? "

    db.query(q, [id_etab],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Etablissement supprimer avec avec succès !")
    })
})

// Table DEPOSITAIRE 

app.get("/depositaire",(req,res)=>{
    const q = "SELECT * FROM depositaire order by idpos asc"
    db.query(q,(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})

app.get("/options", (req, res) => {
    const q = "SELECT idpos, nom ,prenom FROM depositaire order by idpos asc ";
    db.query(q, (err, data) => {
      if (err) {
        return res.status(500).json({ error: "Erreur lors de la récupération des données" });
      }
  
      // Créez un tableau pour stocker les objets contenant idpos et prenom
      const depositaires = [];
  
      // Parcourez les données et créez des objets avec idpos et prenom
      data.forEach((row) => {
        depositaires.push({ idpos: row.idpos, nom: row.nom, prenom: row.prenom });
      });
  
      // Renvoyez les objets créés en tant que réponse JSON
      res.json(depositaires);
    });
  });
  
app.get("/depositNombre", (req, res) => {
    const q = "SELECT COUNT(*) AS nombreDep FROM depositaire";
    db.query(q, (err, data) => {
        if (err) {
            return sendDbError(res, err);
        }
        // Extrayez le nombre total à partir des données et retournez-le
        const nombreTotal = data[0].nombreDep;
        return res.json(nombreTotal);
    });
});

app.get("/depositaire/:idpos", (req, res) => {
    const posid = req.params.idpos;
    const q = "SELECT * FROM depositaire WHERE idpos = ?";
  
    // Ajoutez des logs de débogage pour vérifier la valeur de posid
    console.log("posid:", posid);
  
    db.query(q, [posid], (err, data) => {
      if (err) {
        // Gérez l'erreur correctement ici, par exemple, en envoyant une réponse d'erreur au client
        console.error("Erreur lors de la requête SQL:", err);
        return res.status(500).json({ error: "Erreur lors de la requête SQL" });
      }
  
      // Envoyez les données récupérées au client
      return res.json(data);
    });
});
  

app.post("/depositaire", (req,res)=>{
    const q = "INSERT INTO depositaire (`idpos`,`nom`,`prenom`,`id_etab`,`telephone`) VALUES (?)"
    const values = [
        req.body.idpos,
        req.body.nom,
        req.body.prenom,
        req.body.id_etab,
        req.body.telephone
    ]

    db.query(q,[values],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Depositaire enregistrer avec succès !")
    })
})

app.delete("/depositaire/:idpos", (req,res)=>{
    const posid  = req.params.idpos;
    const q  = " DELETE FROM depositaire WHERE idpos = ? "

    db.query(q, [posid],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Depositaire supprimer avec avec succès !")
    })
})

app.put("/depositaire/:idpos", (req, res) => {
    const posid = req.params.idpos;
    const q = "UPDATE depositaire SET `idpos`= ?, `nom`= ?,`prenom`=?, `id_etab`= ?, `telephone`=? WHERE idpos = ?";

    const values = [
        req.body.idpos,
        req.body.nom,
        req.body.prenom,
        req.body.id_etab,
        req.body.telephone
    ];

    db.query(q, [...values, posid], (err, data) => {
        if (err) return sendDbError(res, err);
        return res.json("Dépositaire modifié avec succès !");
    });
});

app.get('/newidpos', (req, res) => {
    const q = 'SELECT MAX(idpos) AS maxID FROM depositaire';
  
    db.query(q, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur lors de la requête SQL' });
      }
  
      const lastID = result[0].maxID || 0;
      const newID = lastID + 1;
  
      return res.json({ idpos: newID });
    });
  });

app.get("/dossierBar", (req, res) => {
  const currentYear = new Date().getFullYear();
  const q = `
  SELECT MONTH(date_arrive) AS month,COUNT(*) AS numberOfDossiers FROM dossier WHERE numdos IN (SELECT numdos FROM dossier) 
  AND YEAR(date_arrive) = ${currentYear} GROUP BY month ORDER BY month ASC`;
    
  db.query(q, (err, data) => {
    if (err) return res.status(500).json({ error: "Erreur lors de la récupération des données" });
    return res.json(data);
  });
});




//TABLE DOSSIER 

app.get("/localisation/:numdos", (req, res) => {
  const numdos = req.params.numdos;
  console.log("Numéro de dossier :", numdos);

  const q = `
  SELECT e.localisation
  FROM dossier d
  JOIN depositaire dp ON d.idpos = dp.idpos
  JOIN etablissement e ON dp.id_etab = e.id_etab
  WHERE d.numdos = ?`;

  console.log("Requête SQL :", q);

  db.query(q, [numdos], (err, data) => {
      if (err) {
          console.error("Erreur de requête :", err);
          return sendDbError(res, err);
      }

      console.log("Résultat de la requête :", data);
      return res.json(data);
  });
});


app.get("/dossier",(req,res)=>{ 
    const q = "SELECT * FROM dossier order by numdos asc"
    db.query(q,(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})

app.get("/recherche/:nom", (req, res) => {
    const nom = req.params.nom;
    const q = "SELECT * FROM dossier JOIN depositaire ON dossier.idpos = depositaire.idpos WHERE depositaire.nom LIKE ?;";

    db.query(q, [`%${nom}%`], (err, data) => {
        if (err) {
            console.error(err);
            return sendDbError(res, err);
        }
        console.log("Données renvoyées depuis la base de données :", data);
        return res.json(data);
    });
});

 
app.get("/dossierRec",(req,res)=>{ 
    const q = "SELECT * FROM dossier order by numdos desc limit 3"
    db.query(q,(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})

app.get("/dossierNombre", (req, res) => {
    const q = "SELECT COUNT(*) AS nombreDossiers FROM dossier";
    db.query(q, (err, data) => {
        if (err) {
            return sendDbError(res, err);
        }
        // Extrayez le nombre total à partir des données et retournez-le
        const nombreTotal = data[0].nombreDossiers;
        return res.json(nombreTotal);
    });
});

app.get('/nbDossiersSansCaracteres', (req, res) => {
    const q = "SELECT COUNT(*) AS count FROM dossier WHERE observation NOT REGEXP '[[:alpha:]]'";
    db.query(q, (err, result) => {
      if (err) return sendDbError(res, err);
      const nbDossiersSansCaracteres = result[0].count;
      return res.json(nbDossiersSansCaracteres);
    });
  });

app.get('/rejeter', (req, res) => {
    const q = "SELECT COUNT(*) AS count FROM dossier WHERE observation = 'Rejeter'";
    db.query(q, (err, result) => {
      if (err) return sendDbError(res, err);
      const nbDossiersRejetes = result[0].count;
      return res.json(nbDossiersRejetes);
    });
  });

app.get("/doss/:numdos",(req,res)=>{ 
    const numdos = req.params.numdos;
    const q = "SELECT * FROM dossier WHERE numdos = ?"
    db.query(q,[numdos],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})

app.get("/exercice/:numdos",(req,res)=>{ 
  const numdos = req.params.numdos;
  const q = "SELECT exercice FROM dossier WHERE numdos = ?"
  db.query(q,[numdos],(err,data)=>{
      if(err) return sendDbError(res, err)
      return res.json(data)
  })
})

app.delete("/dossier/:numdos", (req,res)=>{
    const num  = req.params.numdos;
    const q  = " DELETE FROM dossier WHERE numdos = ? ";
    
    db.query(q, [num],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Dossier supprimer avec avec succès !")
    })
})

app.delete("/dossierBor/:numdos", (req,res)=>{
  const num  = req.params.numdos; 
  const q  = " DELETE FROM bordereau WHERE numdos = ? "; 

  db.query(q, [num],(err, data)=>{
      if(err) return sendDbError(res, err)
      return res.json("Dossier supprimer avec avec succès !")
  })
})

app.delete("/dossierNom/:numdos", (req,res)=>{
  const num  = req.params.numdos;
  const q = "DELETE nomenclature, appreciatif FROM nomenclature JOIN appreciatif ON appreciatif.numAp = nomenclature.numAp WHERE appreciatif.numdos =  ?";

  db.query(q, [num],(err, data)=>{
      if(err) return sendDbError(res, err)
      return res.json("Dossier supprimer avec avec succès !")
  })
})

app.delete("/dossierApp/:numdos", (req,res)=>{
  const num  = req.params.numdos; 
  const q  = " DELETE FROM appreciatif WHERE numdos = ? ";
  
  db.query(q, [num],(err, data)=>{
      if(err) return sendDbError(res, err)
      return res.json("Dossier supprimer avec avec succès !")
  })
})

app.delete("/dossierFcc/:numdos", (req,res)=>{
  const num  = req.params.numdos; 
  const q  = " DELETE FROM fcc WHERE numdos = ? "; 

  db.query(q, [num],(err, data)=>{
      if(err) return sendDbError(res, err)
      return res.json("Dossier supprimer avec avec succès !")
  })
})

app.post("/dossier", (req,res)=>{
    const q = "INSERT INTO dossier (`numdos`,`idpos`,`objet`,`exercice`,`date_arrive`) VALUES (?)"
    const values = [
        req.body.numdos,
        req.body.idpos,
        req.body.objet, 
        req.body.exercice,
        req.body.date_arrive
    ]

    db.query(q,[values],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Dossier enregistrer avec succès !")
    })
})

app.put("/dossier/:numdos", (req,res)=>{
    const num  = req.params.numdos;
    const q = "UPDATE dossier SET `numdos`= ?,`idpos`= ?,`objet` = ?,`exercice`=?,`date_arrive`= ? WHERE numdos= ?"
    const values = [
        req.body.numdos,
        req.body.idpos,
        req.body.objet,
        req.body.exercice,
        req.body.date_arrive 
    ]

    db.query(q, [...values, num],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Dossier modifier avec avec succès !")
    })
})

app.put("/dos/:numdos", (req,res)=>{
    const num  = req.params.numdos;
    const q = "UPDATE dossier SET `observation`= ?,`motif`= ? WHERE numdos= ?"
    const values = [
        req.body.observation,
        req.body.motif 
    ]

    db.query(q, [...values, num],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Dossier modifier avec avec succès !")
    })
})

app.get("/dos/:numdos",(req,res)=>{ 
    const numdos = req.params.numdos;
    const q = "SELECT observation FROM dossier WHERE numdos = ?"
    db.query(q,[numdos],(err,data)=>{
        if(err) return sendDbError(res, err)
        const observation = data.map(item => item.observation);
        return res.json(observation);
    })
})

app.get('/newid', (req, res) => {
    const q = 'SELECT MAX(numdos) AS maxID FROM dossier';
  
    db.query(q, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur lors de la requête SQL' });
      }
  
      const lastID = result[0].maxID || 0;
      const newID = lastID + 1;
  
      return res.json({ numdos: newID });
    });
  });
  

//DDDDDAAAAATTTTTTTEEEEE

app.get("/date_ar/:numdos", (req, res) => {
  const numdos = req.params.numdos;
  const q = "SELECT date_arrive FROM dossier WHERE numdos = ?";
  db.query(q, [numdos], (err, data) => {
    if (err) {
      return sendDbError(res, err);
    }

    // Formatage de la date
    const formattedData = data.map((entry) => {
      // Suppose que date_arrive est une chaîne au format "YYYY-MM-DDTHH:MM:SS.000Z"
      const originalDate = new Date(entry.date_arrive);

      // Vérifier si la date est valide
      if (!isNaN(originalDate.getTime())) {
        const day = originalDate.getDate().toString().padStart(2, '0');
        const month = originalDate.toLocaleString('fr-FR', { month: 'long' }).replace(/^\w/, c => c.toUpperCase());
        const year = originalDate.getFullYear();

        const formattedDate = `${day} ${month} ${year}`;

        return { date_arrive: formattedDate };
      } else {
        // La date n'est pas valide, retournez undefined (ou toute autre valeur que vous préférez)
        return undefined;
      }
    });

    // Filtrer les entrées qui ne sont pas valides
    const validData = formattedData.filter((entry) => entry !== undefined);

    return res.json(validData);
  });
});


  app.get("/date_scf/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT sortie_cf FROM dossier WHERE numdos = ?";
    db.query(q, [numdos], (err, data) => {
      if (err) {
        return sendDbError(res, err);
      }
  
      // Formatage de la date
      const formattedData = data.map((entry) => {
        const originalDate = new Date(entry.sortie_cf);
  
        // Vérifier si la date est valide
        if (!isNaN(originalDate.getTime())) {
          const day = originalDate.getDate().toString().padStart(2, '0');
          const month = originalDate.toLocaleString('fr-FR', { month: 'long' }).replace(/^\w/, c => c.toUpperCase());
          const year = originalDate.getFullYear();
  
          const formattedDate = `${day} ${month} ${year}`;
  
          return { sortie_cf: formattedDate };
        } else {
          // La date n'est pas valide, retournez undefined (ou toute autre valeur que vous préférez)
          return undefined;
        }
      });
  
      // Filtrer les entrées qui ne sont pas valides
      const validData = formattedData.filter((entry) => entry !== undefined);
  
      return res.json(validData);
    });
  });
  
  

  app.get("/date_acf/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT arrive_cf FROM dossier WHERE numdos = ?";
    db.query(q, [numdos], (err, data) => {
      if (err) {
        return sendDbError(res, err);
      }
  
      // Formatage de la date
      const formattedData = data.map((entry) => {
        const originalDate = new Date(entry.arrive_cf);
  
        // Vérifier si la date est valide
        if (!isNaN(originalDate.getTime())) {
          const day = originalDate.getDate().toString().padStart(2, '0');
          const month = originalDate.toLocaleString('fr-FR', { month: 'long' }).replace(/^\w/, c => c.toUpperCase());
          const year = originalDate.getFullYear();
          const formattedDate = `${day} ${month} ${year}`;
  
          return { arrive_cf: formattedDate };
        } else {
          // La date n'est pas valide, retournez undefined (ou toute autre valeur que vous préférez)
          return undefined;
        }
      });
  
      // Filtrer les entrées qui ne sont pas valides
      const validData = formattedData.filter((entry) => entry !== undefined);
  
      return res.json(validData);
    });
  });
  

  app.get("/date_far/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT date_sortie FROM dossier WHERE numdos = ?";
    db.query(q, [numdos], (err, data) => {
      if (err) {
        return sendDbError(res, err);
      }
  
      // Formatage de la date
      const formattedData = data.map((entry) => {
        const originalDate = new Date(entry.date_sortie);
  
        // Vérifier si la date est valide
        if (!isNaN(originalDate.getTime())) {
          const day = originalDate.getDate();
          const month = originalDate.toLocaleString('fr-FR', { month: 'long' }).replace(/^\w/, c => c.toUpperCase());
          const year = originalDate.getFullYear();
  
          const formattedDate = `${day} ${month} ${year}`;
  
          return { date_sortie: formattedDate };
        } else {
          // La date n'est pas valide, retournez undefined (ou toute autre valeur que vous préférez)
          return undefined;
        }
      });
  
      // Filtrer les entrées qui ne sont pas valides
      const validData = formattedData.filter((entry) => entry !== undefined);
  
      return res.json(validData);
    });
  });

  app.get("/date_bordo/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT date_bor FROM bordereau WHERE numdos = ?";
    db.query(q, [numdos], (err, data) => {
      if (err) {
        return sendDbError(res, err);
      }
  
      // Formatage de la date
      const formattedData = data.map((entry) => {
        const originalDate = new Date(entry.date_bor);
  
        // Vérifier si la date est valide
        if (!isNaN(originalDate.getTime())) {
          const day = originalDate.getDate();
          const month = originalDate.toLocaleString('fr-FR', { month: 'long' }).replace(/^\w/, c => c.toUpperCase());
          const year = originalDate.getFullYear();
  
          const formattedDate = `${day} ${month} ${year}`;
  
          return { date_bor: formattedDate };
        } else {
          // La date n'est pas valide, retournez undefined (ou toute autre valeur que vous préférez)
          return undefined;
        }
      });
  
      // Filtrer les entrées qui ne sont pas valides
      const validData = formattedData.filter((entry) => entry !== undefined);
  
      return res.json(validData);
    });
  });

  app.get("/datesortie/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT sortie_cf FROM dossier WHERE numdos = ?";
    
    db.query(q, [numdos], (err, data) => {
        if (err) return sendDbError(res, err);

        return res.json(data);
    });
});

app.get("/datearcf/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT arrive_cf FROM dossier WHERE numdos = ?";
    
    db.query(q, [numdos], (err, data) => {
        if (err) return sendDbError(res, err);

        return res.json(data);
    });
});

app.get("/datefin/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT date_sortie FROM dossier WHERE numdos = ?";
    
    db.query(q, [numdos], (err, data) => {
        if (err) return sendDbError(res, err);

        return res.json(data);
    });
});
 
  app.get("/date/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT date_arrive FROM dossier WHERE numdos = ?";
  
    db.query(q, [numdos], (err, data) => {
      if (err) return sendDbError(res, err);
  
      // Formatage de la date
      const formattedData = data.map((entry) => {
        // Suppose que date_arrive est une chaîne au format "YYYY-MM-DDTHH:MM:SS.000Z"
        const originalDate = new Date(entry.date_arrive);
        const year = originalDate.getFullYear();
        const month = (originalDate.getMonth() + 1).toString().padStart(2, '0'); // Les mois commencent à 0
        const day = originalDate.getDate().toString().padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        return { date_arrive: formattedDate };
      });
  
      return res.json(formattedData);
    });
  });
  
app.put("/sortiedate/:numdos", (req, res) => {
    const { numdos } = req.params;
    const q = "UPDATE dossier SET `sortie_cf` = ? WHERE numdos = ?";
    const values = [req.body.sortie_cf, numdos];
  
    console.log("Numdos:", numdos);
    console.log("Sortie CF:", req.body.sortie_cf);
  
    db.query(q, values, (err, data) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Une erreur s'est produite lors de la mise à jour de la date de sortie en Contrôle Financier." });
      }
  
      console.log("Data:", data);
      return res.json({ message: "Date modifiée avec succès !" });
    });
  });

app.put("/arrivecfdate/:numdos", (req, res) => {
    const { numdos } = req.params;
    const q = "UPDATE dossier SET `arrive_cf` = ? WHERE numdos = ?";
    const values = [req.body.arrive_cf, numdos];
  
    console.log("Numdos:", numdos);
    console.log("Arrive CF:", req.body.arrive_cf);
  
    db.query(q, values, (err, data) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Une erreur s'est produite lors de la mise à jour de la date de sortie en Contrôle Financier." });
      }
  
      console.log("Data:", data);
      return res.json({ message: "Dossier modifiée avec succès !" });
    });
  });
  
app.put("/sortiedossier/:numdos", (req, res) => {
    const { numdos } = req.params;
    const q = "UPDATE dossier SET `date_sortie` = ? WHERE numdos = ?";
    const values = [req.body.date_sortie, numdos];
  
    console.log("Numdos:", numdos);
    console.log("Sortie:", req.body.date_sortie);
  
    db.query(q, values, (err, data) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Une erreur s'est produite lors de la mise à jour de la date de sortie ." });
      }
  
      console.log("Data:", data);
      return res.json({ message: "Dossier modifiée avec succès !" });
    });
  });
  
//BORDEREAUUUUUUUUUUUUUUUUUUUUUUUUUU

app.post("/bordereau/:numdos", (req,res)=>{
    const num  = req.params.numdos;
    const q = "INSERT INTO bordereau (`numdos`,`sigle`,`date_bor`) VALUES (?)"
    const values = [ 
        num, 
        req.body.sigle,
        req.body.date_bor 
    ]

    db.query(q, [values],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("Bordereau enregistrer avec avec succès !")
    })
})

app.put("/bordereau/:numdos", (req, res) => {
    const num = req.params.numdos;
    const q = "UPDATE bordereau SET `sigle` = ?, `date_bor` = ? WHERE numdos = ?";
    const values = [
        req.body.sigle,
        req.body.date_bor
    ];

    db.query(q, [...values, num], (err, data) => {
        if (err) return sendDbError(res, err);
        return res.json("Bordereau modifié avec succès !");
    });
});


app.get("/bordereau/:numdos",(req,res)=>{ 
    const numdos = req.params.numdos;
    const q = "SELECT * FROM bordereau WHERE numdos = ?"
    db.query(q,[numdos],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})


app.get("/dateBor/:numdos", (req, res) => {
    const numdos = req.params.numdos;
    const q = "SELECT date_bor FROM bordereau WHERE numdos = ?";
  
    db.query(q, [numdos], (err, data) => {
      if (err) return sendDbError(res, err);
  
      // Formatage de la date
      const formattedData = data.map((entry) => {
        // Suppose que date_arrive est une chaîne au format "YYYY-MM-DDTHH:MM:SS.000Z"
        const originalDate = new Date(entry.date_bor);
        const year = originalDate.getFullYear();
        const month = (originalDate.getMonth() + 1).toString().padStart(2, '0'); // Les mois commencent à 0
        const day = originalDate.getDate().toString().padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        return { date_bor: formattedDate };
      });
  
      return res.json(formattedData);
    });
  });

app.get("/sigle/:numdos",(req,res)=>{ 
  const numdos = req.params.numdos;
  const q = "SELECT sigle FROM bordereau WHERE numdos = ?"
    db.query(q,[numdos],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
  })

//FFFFFFCCCCCC CCCCC
app.post("/fcc/:numdos", (req,res)=>{
    const num  = req.params.numdos;
    const q = "INSERT INTO fcc (`codeSOA`,`numdos`,`budget`) VALUES (?)"
    const values = [ 
        req.body.codeSOA,
        num,
        req.body.budget
    ]

    db.query(q, [values],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("FCC enregistrer avec avec succès !")
    })
})

app.put("/fcc/:numdos", (req, res) => {
    const num = req.params.numdos;
    const q = "UPDATE fcc SET `codeSOA` = ?, `budget` = ? WHERE numdos = ?";
    const values = [
        req.body.codeSOA,
        req.body.budget
    ];

    db.query(q, [...values, num], (err, data) => {
        if (err) return sendDbError(res, err);
        return res.json("fcc modifié avec succès !");
    });
});

app.get("/fcc/:numdos",(req,res)=>{ 
    const numdos = req.params.numdos;
    const q = "SELECT * FROM fcc WHERE numdos = ?"
    db.query(q,[numdos],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})

app.get("/budget/:numdos",(req,res)=>{ 
  const numdos = req.params.numdos;
  const q = "SELECT budget FROM fcc WHERE numdos = ?"
    db.query(q,[numdos],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
  })

app.get("/code/:numdos",(req,res)=>{ 
    const numdos = req.params.numdos;
    const q = "SELECT codeSOA FROM fcc WHERE numdos = ?"
      db.query(q,[numdos],(err,data)=>{
          if(err) return sendDbError(res, err)
          return res.json(data)
      })
    })
//APPRECIATIF

app.get('/newidap', (req, res) => {
    const q = 'SELECT MAX(numAp) AS maxID FROM appreciatif';
  
    db.query(q, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur lors de la requête SQL' });
      }
  
      const lastID = result[0].maxID || 0;
      const newID = lastID + 1;
  
      return res.json({ numAp: newID });
    });
  });

app.get('/numAp/:numdos', (req, res) => {
    const numdos = req.params.numdos;
    const q = 'SELECT numAp FROM appreciatif where numdos = ?';
    
    db.query(q, [numdos], (err, data) => {
        if (err) return sendDbError(res, err);

        return res.json(data);
    }); 
  });

app.post("/appreciation", (req,res)=>{ 

    const r = "INSERT INTO nomenclature (`numAp`,`nom_nomenclature`,`montant`) VALUES (?)"
 
    const valeur = [ 
        req.body.numAp,
        req.body.nom_6, 
        req.body.nom_7
    ]

    db.query(r, [valeur],(err, data)=>{
        if(err) return sendDbError(res, err)
        return res.json("FCC enregistrer avec avec succès !")
    }) 
})

app.post("/appreciatif/:numdos", async (req, res) => {
    const num = req.params.numdos;
    const nom3 = "Nomenclature 3";
    const nom5 = "Nomenclature 5";

    const q = "INSERT INTO appreciatif (`numAp`,`numdos`) VALUES (?)";
    const rq = "INSERT INTO nomenclature (`numAp`,`nom_nomenclature`,`montant`) VALUES (?)";
    const qr = "INSERT INTO nomenclature (`numAp`,`nom_nomenclature`,`montant`) VALUES (?)";
    const values = [req.body.numAp, num];
    const value = [req.body.numAp, nom3, req.body.nom_3];
    const val = [req.body.numAp, nom5, req.body.nom_5];

    let connection;
    try {
        connection = await db.promise().getConnection();
        await connection.beginTransaction();
        await connection.query(q, [values]);
        await connection.query(rq, [value]);
        await connection.query(qr, [val]);
        await connection.commit();
        return res.json("FCC enregistrer avec succès !");
    } catch (error) {
        if (connection) await connection.rollback();
        return sendDbError(res, error);
    } finally {
        if (connection) connection.release();
    }
});

app.put("/appreciatif/:numAp", async (req, res) => {
    const numAp = req.params.numAp;
    
    const updateQueryNom3 = "UPDATE nomenclature SET `montant` = ? WHERE numAp = ? AND nom_nomenclature = 'Nomenclature 3'";
    const updateQueryNom5 = "UPDATE nomenclature SET `montant` = ? WHERE numAp = ? AND nom_nomenclature = 'Nomenclature 5'";
    const updateQueryNom6 = "UPDATE nomenclature SET `nom_nomenclature` = ?, `montant` = ? WHERE numAp = ? AND nom_nomenclature = ? ";

    const valuesNom3 = [req.body.nom_3, numAp];
    const valuesNom5 = [req.body.nom_5, numAp];
    const valuesNom6 = [req.body.nom_6, req.body.nom_7, numAp,req.body.nomme];

    let connection;
    try {
        connection = await db.promise().getConnection();
        await connection.beginTransaction();
        await connection.query(updateQueryNom3, valuesNom3);
        await connection.query(updateQueryNom5, valuesNom5);
        await connection.query(updateQueryNom6, valuesNom6);
        await connection.commit();
        return res.json("FCC enregistrer avec succès !");
    } catch (error) {
        if (connection) await connection.rollback();
        return sendDbError(res, error);
    } finally {
        if (connection) connection.release();
    }
});


app.get("/appreciatif/:numdos",(req,res)=>{ 
    const numdos = req.params.numdos;
    const q = "SELECT * FROM appreciatif WHERE numdos = ?"
    db.query(q,[numdos],(err,data)=>{
        if(err) return sendDbError(res, err)
        return res.json(data)
    })
})

app.get("/somme/:numdos",(req,res)=>{ 
  const numdos = req.params.numdos;
  const q = `
  SELECT SUM(montant) as somme
  FROM nomenclature
  JOIN appreciatif ON appreciatif.numAp = nomenclature.numAp
  WHERE appreciatif.numdos = ?;
`;
  db.query(q,[numdos],(err,data)=>{
      if(err) return sendDbError(res, err)
      return res.json(data)
  })
})

app.get("/nom/:numdos", (req, res) => {
  const numdos = req.params.numdos;
  const q = `
      SELECT nom_nomenclature
      FROM nomenclature
      JOIN appreciatif ON appreciatif.numAp = nomenclature.numAp
      WHERE appreciatif.numdos = ?;
  `;
  db.query(q, [numdos], (err, data) => {
      if (err) return sendDbError(res, err);

      // Récupérer le dernier élément du tableau
      const lastItem = data[data.length - 1];

      // Obtenir le code numérique pour le dernier élément
      const codeNumerique = getCodeNumerique(lastItem.nom_nomenclature);

      return res.json({ codeNumerique });
  });
});

// Fonction pour obtenir le code numérique
function getCodeNumerique(nom_nomenclature) {
  const numero = parseInt(nom_nomenclature.match(/\d+/)[0]);
  return numero < 10 ? `0${numero}` : numero.toString();
}

 
app.get("/total/:numdos", (req, res) => {
  const numdos = req.params.numdos;
  const q = `
      SELECT SUM(montant) as somme
      FROM nomenclature
      JOIN appreciatif ON appreciatif.numAp = nomenclature.numAp
      WHERE appreciatif.numdos = ?;
  `;
  db.query(q, [numdos], (err, data) => {
      if (err) return sendDbError(res, err);

      // Formater la somme avec des espaces et deux chiffres après la virgule
      const formattedData = data.map(item => {
          return {
              somme: formatSomme(item.somme)
          };
      });

      return res.json(formattedData);
  });
});

// Fonction pour formater la somme avec des espaces et une virgule comme séparateur décimal
function formatSomme(somme) {
  const numericValue = Number(somme ?? 0);
  if (!Number.isFinite(numericValue)) return "0,00";
  const formattedSomme = numericValue.toFixed(2).replace(".", ",");
  return formattedSomme.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}


app.get("/montant/:numdos", (req, res) => {
  const numdos = req.params.numdos;
  const q = `
      SELECT montant
      FROM nomenclature
      JOIN appreciatif ON appreciatif.numAp = nomenclature.numAp
      WHERE appreciatif.numdos = ?;
  `;
  db.query(q, [numdos], (err, data) => {
      if (err) return sendDbError(res, err);

      // Formater les montants avec des espaces et deux chiffres après la virgule
      const formattedData = data.map(item => {
          return {
              montant: formatMontant(item.montant)
          };
      });

      return res.json(formattedData);
  });
});

// Fonction pour formater le montant avec des espaces et une virgule comme séparateur décimal
function formatMontant(montant) {
  const numericValue = Number(montant ?? 0);
  if (!Number.isFinite(numericValue)) return "0,00";
  const formattedMontant = numericValue.toFixed(2).replace(".", ",");
  return formattedMontant.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}



app.get("/appreciation/:numdos", (req, res) => {
    const numdos = req.params.numdos;
  
    const query = `
      SELECT *
      FROM appreciatif
      JOIN nomenclature ON appreciatif.numAp = nomenclature.numAp
      WHERE appreciatif.numdos = ?;
    `;
  
    db.query({ sql: query, nestTables: true }, [numdos], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json("Erreur interne du serveur");
      }
  
      // Créer un objet qui utilise le numAp comme clé et stocke tous les enregistrements correspondants
      const formattedResults = results.reduce((acc, result) => {
        const numAp = result.nomenclature.numAp;
  
        if (!acc[numAp]) {
          acc[numAp] = {
            appreciatif: result.appreciatif,
            nomenclature: [],
          };
        }
  
        acc[numAp].nomenclature.push(result.nomenclature);
  
        return acc;
      }, {});
  
      console.log(formattedResults); // Vérifiez les résultats dans la console
  
      // Convertir l'objet en tableau
      const finalResults = Object.values(formattedResults);
  
      return res.json(finalResults);
    });
  });
  
  

// OUUUUUUCCCCCCHHHHH
const port = Number(process.env.PORT || 8800);
app.listen(port, ()=>{
    console.log(`Connected to backend on port ${port} !`)
})
