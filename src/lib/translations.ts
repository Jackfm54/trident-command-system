/**
 * CATÁLOGO DE PRESENTACIÓN ES / EN / FR
 * Cada clave es el texto fuente español (o un identificador de sistema); en y fr contienen
 * su traducción. i18n.ts consulta este objeto y mantiene el español si falta una entrada.
 * Los marcadores {0}, {1}, etc. deben conservarse en ambas versiones para interpolar valores.
 * Las claves no cambian nombres personalizados, roles, plataformas ni datos almacenados.
 * Este archivo contiene datos, no funciones de traducción ni llamadas de red.
 */

export const translations: Record<string, { en: string; fr: string }> = {
  "Consola del instructor · visión del ejercicio": { en: "Instructor console · exercise picture", fr: "Console instructeur · vue de l'exercice" },
  "Teatro completo": { en: "Full theatre", fr: "Théâtre complet" },
  "CENTRO DEL EJERCICIO": { en: "EXERCISE CENTRE", fr: "CENTRE DE L'EXERCICE" },
  "Todas": { en: "All", fr: "Toutes" },
  "buques": { en: "ships", fr: "navires" },
  "hostiles": { en: "hostiles", fr: "hostiles" },
  "Patrulla Caribe": {
    en: "Caribbean Patrol",
    fr: "Patrouille des Caraïbes",
  },
  "Ataque Saturado AAW": {
    en: "AAW Saturation Attack",
    fr: "Attaque de saturation AAW",
  },
  "Caza Submarina ASW": {
    en: "ASW Submarine Hunt",
    fr: "Chasse sous-marine ASW",
  },
  "Guerra Electrónica EW": {
    en: "Electronic Warfare EW",
    fr: "Guerre électronique EW",
  },
  "Enfrentamiento Superficie": {
    en: "Surface Engagement",
    fr: "Engagement de surface",
  },
  "Enjambre de Drones": {
    en: "Drone Swarm",
    fr: "Essaim de drones",
  },
  "Patrulla rutinaria en el Caribe colombiano, baja amenaza, contactos comerciales mixtos.": {
    en: "Routine patrol in the Colombian Caribbean, low threat, mixed commercial contacts.",
    fr: "Patrouille de routine dans les Caraïbes colombiennes, menace faible, contacts commerciaux mixtes.",
  },
  "Múltiples vampiros entrantes, misiles antibuque a baja altura desde diferentes ejes.": {
    en: "Multiple inbound vampires, low-altitude anti-ship missiles from different axes.",
    fr: "Multiples vampires en approche, missiles antinavires à basse altitude depuis différents axes.",
  },
  "Contacto submarino sospechoso a 8nm, requiere clasificación sonar y helicóptero embarcado.": {
    en: "Suspicious submarine contact at 8 NM, requiring sonar classification and an embarked helicopter.",
    fr: "Contact sous-marin suspect à 8 NM, nécessitant une classification sonar et un hélicoptère embarqué.",
  },
  "Ambiente denso con jamming, emisores hostiles y deception en banda X y S.": {
    en: "Dense environment with jamming, hostile emitters and deception in X and S bands.",
    fr: "Environnement dense avec brouillage, émetteurs hostiles et déception dans les bandes X et S.",
  },
  "Grupo de superficie hostil a 25nm, intercambio de fuego anti-superficie inminente.": {
    en: "Hostile surface group at 25 NM, imminent exchange of anti-surface fire.",
    fr: "Groupe de surface hostile à 25 NM, échange de tirs antisurface imminent.",
  },
  "Ataque coordinado multi-dominio: UAV kamikaze, USV suicidas y UUV de reconocimiento aproximándose simultáneamente.": {
    en: "Coordinated multi-domain attack: kamikaze UAVs, suicide USVs and reconnaissance UUVs approaching simultaneously.",
    fr: "Attaque multidomaine coordonnée : UAV kamikazes, USV suicides et UUV de reconnaissance en approche simultanée.",
  },
  "Escenario de ejercicio": {
    en: "Exercise scenario",
    fr: "Scénario d’exercice",
  },
  "SISTEMA TCM POSEIDÓN · ACCESO": {
    en: "TCM POSEIDÓN SYSTEM · ACCESS",
    fr: "SYSTÈME TCM POSEIDÓN · ACCÈS",
  },
  "SISTEMA TCM POSEIDÓN · ARC ALM. PADILLA": {
    en: "TCM POSEIDÓN SYSTEM · ARC ALM. PADILLA",
    fr: "SYSTÈME TCM POSEIDÓN · ARC ALM. PADILLA",
  },
  "SISTEMA TCM POSEIDÓN": {
    en: "TCM POSEIDÓN SYSTEM",
    fr: "SYSTÈME TCM POSEIDÓN",
  },
  "Ingreso de operador / instructor": {
    en: "Operator / instructor sign-in",
    fr: "Connexion opérateur / instructeur",
  },
  "Registro de nuevo operador": {
    en: "New operator registration",
    fr: "Inscription d’un nouvel opérateur",
  },
  "Nombre / grado (ej. TF Pérez)": {
    en: "Name / rank (e.g. Lt. Pérez)",
    fr: "Nom / grade (ex. Lt Pérez)",
  },
  Correo: {
    en: "Email",
    fr: "Adresse e-mail",
  },
  Contraseña: {
    en: "Password",
    fr: "Mot de passe",
  },
  Ingresar: {
    en: "Sign in",
    fr: "Se connecter",
  },
  "Crear cuenta": {
    en: "Create account",
    fr: "Créer un compte",
  },
  "¿No tiene cuenta? Regístrese": {
    en: "No account? Register",
    fr: "Pas de compte ? Inscrivez-vous",
  },
  "¿Ya tiene cuenta? Ingrese": {
    en: "Already registered? Sign in",
    fr: "Déjà inscrit ? Connectez-vous",
  },
  "Cuenta creada. Revise su correo para confirmarla y luego ingrese.": {
    en: "Account created. Check your email to confirm it, then sign in.",
    fr: "Compte créé. Confirmez-le par e-mail, puis connectez-vous.",
  },
  "Error de autenticación": {
    en: "Authentication error",
    fr: "Erreur d’authentification",
  },
  "Logo Poseidón": {
    en: "Poseidón logo",
    fr: "Logo Poseidón",
  },
  "TCM Global": {
    en: "Global TCM",
    fr: "TCM global",
  },
  "AAW · Antiaérea": {
    en: "AAW · Air warfare",
    fr: "AAW · Lutte antiaérienne",
  },
  "ASuW · Superficie": {
    en: "ASuW · Surface warfare",
    fr: "ASuW · Lutte de surface",
  },
  "ASW · Submarina": {
    en: "ASW · Undersea warfare",
    fr: "ASW · Lutte sous-marine",
  },
  "EW · Electrónica": {
    en: "EW · Electronic warfare",
    fr: "EW · Guerre électronique",
  },
  "Tactical Combat Manager · AAW · ASuW · ASW · EW · IA Llama+YOLO": {
    en: "Tactical Combat Manager · AAW · ASuW · ASW · EW · Llama+YOLO AI",
    fr: "Gestion tactique de combat · AAW · ASuW · ASW · EW · IA Llama+YOLO",
  },
  "Puesto Maestro": {
    en: "Instructor station",
    fr: "Poste instructeur",
  },
  Salir: {
    en: "Sign out",
    fr: "Déconnexion",
  },
  "SYS NOMINAL": {
    en: "SYS NOMINAL",
    fr: "SYSTÈME NOMINAL",
  },
  "HUNDIDO · FUERA DEL EJERCICIO": {
    en: "SUNK · OUT OF EXERCISE",
    fr: "COULÉ · HORS EXERCICE",
  },
  "Puesto subordinado · la simulación la controla el puesto de Mando de": {
    en: "Subordinate station · simulation controlled by the command station of",
    fr: "Poste subordonné · simulation contrôlée par le poste de commandement de",
  },
  ". Sus órdenes de fuego se envían al Mando.": {
    en: ". Firing orders are sent to Command.",
    fr: ". Les ordres de tir sont envoyés au commandement.",
  },
  "Ejercicio INTEGRADO ·": {
    en: "INTEGRATED exercise ·",
    fr: "Exercice INTÉGRÉ ·",
  },
  "buques en el mismo mar · las amenazas las lanza el instructor. Puede defender a otros buques si la amenaza está a su alcance.":
    {
      en: "ships in the same sea · threats launched by the instructor. You may defend other ships against threats within range.",
      fr: "navires dans la même mer · menaces lancées par l’instructeur. Vous pouvez défendre les autres navires contre les menaces à portée.",
    },
  "Tracks sostenidos:": {
    en: "Held tracks:",
    fr: "Pistes suivies :",
  },
  "PPI · Radar Táctico": {
    en: "PPI · Tactical radar",
    fr: "PPI · Radar tactique",
  },
  "Carta Náutica Global": {
    en: "Global nautical chart",
    fr: "Carte nautique mondiale",
  },
  "ARMADA NACIONAL DE COLOMBIA · DEMOSTRADOR · NO APTO PARA OPERACIONES REALES":
    {
      en: "COLOMBIAN NAVY · DEMONSTRATOR · NOT FOR REAL OPERATIONS",
      fr: "MARINE COLOMBIENNE · DÉMONSTRATEUR · NON DESTINÉ AUX OPÉRATIONS RÉELLES",
    },
  "PUESTO MAESTRO · INSTRUCTOR": {
    en: "MASTER STATION · INSTRUCTOR",
    fr: "POSTE MAÎTRE · INSTRUCTEUR",
  },
  "Control de ejercicio multi-buque ·": {
    en: "Multi-ship exercise control ·",
    fr: "Contrôle d’exercice multi-navires ·",
  },
  Consola: {
    en: "Console",
    fr: "Console",
  },
  Ejercicios: {
    en: "Exercises",
    fr: "Exercices",
  },
  "EN CURSO": {
    en: "RUNNING",
    fr: "EN COURS",
  },
  FINALIZADO: {
    en: "ENDED",
    fr: "TERMINÉ",
  },
  PLANEACIÓN: {
    en: "PLANNING",
    fr: "PLANIFICATION",
  },
  "Nuevo ejercicio (ej. UNITAS 2026)": {
    en: "New exercise (e.g. UNITAS 2026)",
    fr: "Nouvel exercice (ex. UNITAS 2026)",
  },
  "Flota integrada (mismo mar)": {
    en: "Integrated fleet (shared sea)",
    fr: "Flotte intégrée (mer commune)",
  },
  "Buques independientes": {
    en: "Independent ships",
    fr: "Navires indépendants",
  },
  Crear: {
    en: "Create",
    fr: "Créer",
  },
  "Iniciar ejercicio": {
    en: "Start exercise",
    fr: "Démarrer l’exercice",
  },
  "Finalizar ejercicio": {
    en: "End exercise",
    fr: "Terminer l’exercice",
  },
  "Ver tablero": {
    en: "View overview",
    fr: "Voir la vue d’ensemble",
  },
  Informe: {
    en: "Report",
    fr: "Rapport",
  },
  Raid: {
    en: "Raid",
    fr: "Raid",
  },
  "A toda la flota": {
    en: "Entire fleet",
    fr: "Toute la flotte",
  },
  "INFORME FINAL ·": {
    en: "FINAL REPORT ·",
    fr: "RAPPORT FINAL ·",
  },
  Imprimir: {
    en: "Print",
    fr: "Imprimer",
  },
  "Inicio:": {
    en: "Start:",
    fr: "Début :",
  },
  "· Fin:": {
    en: "· End:",
    fr: "· Fin :",
  },
  "en curso": {
    en: "in progress",
    fr: "en cours",
  },
  Buque: {
    en: "Ship",
    fr: "Navire",
  },
  "Buques:": {
    en: "Ships:",
    fr: "Navires :",
  },
  Estado: {
    en: "Status",
    fr: "État",
  },
  Casco: {
    en: "Hull",
    fr: "Coque",
  },
  Derribos: {
    en: "Kills",
    fr: "Destructions",
  },
  Impactos: {
    en: "Impacts",
    fr: "Impacts",
  },
  Disparos: {
    en: "Shots",
    fr: "Tirs",
  },
  Efectividad: {
    en: "Effectiveness",
    fr: "Efficacité",
  },
  Munición: {
    en: "Ammunition",
    fr: "Munitions",
  },
  Puntaje: {
    en: "Score",
    fr: "Score",
  },
  "Puntaje = derribos×10 − impactos×15 + casco×0.5 − 50 si hundido.": {
    en: "Score = kills×10 − impacts×15 + hull×0.5 − 50 if sunk.",
    fr: "Score = destructions×10 − impacts×15 + coque×0,5 − 50 si coulé.",
  },
  "Añadir buque": {
    en: "Add ship",
    fr: "Ajouter un navire",
  },
  "Escenario: vacío": {
    en: "Scenario: empty",
    fr: "Scénario : vide",
  },
  Posición: {
    en: "Position",
    fr: "Position",
  },
  "Demora desde el centro (°)": {
    en: "Bearing from centre (°)",
    fr: "Relèvement depuis le centre (°)",
  },
  "Distancia desde el centro (NM)": {
    en: "Distance from centre (NM)",
    fr: "Distance depuis le centre (NM)",
  },
  Añadir: {
    en: "Add",
    fr: "Ajouter",
  },
  "Teatro común · flota integrada": {
    en: "Shared theatre · integrated fleet",
    fr: "Théâtre commun · flotte intégrée",
  },
  "Contactos aleatorios": {
    en: "Random contacts",
    fr: "Contacts aléatoires",
  },
  "Sembrar escenario": {
    en: "Populate scenario",
    fr: "Peupler le scénario",
  },
  Formación: {
    en: "Formation",
    fr: "Formation",
  },
  "Circular (pantalla AAW)": {
    en: "Circular (AAW screen)",
    fr: "Circulaire (écran AAW)",
  },
  "Columna / línea de fila": {
    en: "Column / line astern",
    fr: "Colonne / ligne de file",
  },
  "Línea de frente": {
    en: "Line abreast",
    fr: "Ligne de front",
  },
  "Cuña (V)": {
    en: "Wedge (V)",
    fr: "Chevron (V)",
  },
  Escalón: {
    en: "Echelon",
    fr: "Échelon",
  },
  Diamante: {
    en: "Diamond",
    fr: "Losange",
  },
  "Distancia entre buques (NM)": {
    en: "Ship spacing (NM)",
    fr: "Espacement des navires (NM)",
  },
  "Eje / rumbo de la formación (°)": {
    en: "Formation axis / heading (°)",
    fr: "Axe / cap de la formation (°)",
  },
  "° eje": {
    en: "° axis",
    fr: "° axe",
  },
  Aplicar: {
    en: "Apply",
    fr: "Appliquer",
  },
  "Inicie el ejercicio para que las amenazas se muevan. Mantenga esta pantalla abierta: es el simulador central.":
    {
      en: "Start the exercise to move threats. Keep this screen open: it is the central simulator.",
      fr: "Démarrez l’exercice pour déplacer les menaces. Gardez cet écran ouvert : il s’agit du simulateur central.",
    },
  "Añada buques al ejercicio. Cada operador se une desde su consola con su usuario.":
    {
      en: "Add ships to the exercise. Each operator joins from their console with their account.",
      fr: "Ajoutez des navires à l’exercice. Chaque opérateur rejoint sa console avec son compte.",
    },
  "En línea": {
    en: "Online",
    fr: "En ligne",
  },
  "Sin enlace": {
    en: "Disconnected",
    fr: "Sans liaison",
  },
  "EN COMBATE": {
    en: "IN COMBAT",
    fr: "EN COMBAT",
  },
  "FUERA DE COMBATE": {
    en: "OUT OF ACTION",
    fr: "HORS DE COMBAT",
  },
  HUNDIDO: {
    en: "SUNK",
    fr: "COULÉ",
  },
  Propulsión: {
    en: "Propulsion",
    fr: "Propulsion",
  },
  Hostiles: {
    en: "Hostiles",
    fr: "Hostiles",
  },
  "Puestos:": {
    en: "Stations:",
    fr: "Postes :",
  },
  "ninguno conectado": {
    en: "none connected",
    fr: "aucun connecté",
  },
  "Copiar enlace de invitación por puesto:": {
    en: "Copy station invitation link:",
    fr: "Copier le lien d’invitation par poste :",
  },
  Libre: {
    en: "Available",
    fr: "Libre",
  },
  Reparar: {
    en: "Repair",
    fr: "Réparer",
  },
  "Bitácora de toda la flota": {
    en: "Fleet-wide log",
    fr: "Journal de toute la flotte",
  },
  "Imprimir bitácora del ejercicio": {
    en: "Print exercise log",
    fr: "Imprimer le journal de l’exercice",
  },
  "Permita ventanas emergentes para imprimir": {
    en: "Allow pop-ups to print",
    fr: "Autorisez les fenêtres contextuelles pour imprimer",
  },
  "Sin eventos.": {
    en: "No events.",
    fr: "Aucun événement.",
  },
  "Sin eventos": {
    en: "No events",
    fr: "Aucun événement",
  },
  "Crear escenario": {
    en: "Create scenario",
    fr: "Créer un scénario",
  },
  "Nombre del escenario": {
    en: "Scenario name",
    fr: "Nom du scénario",
  },
  Mixto: {
    en: "Mixed",
    fr: "Mixte",
  },
  Aéreo: {
    en: "Air",
    fr: "Aérien",
  },
  Superficie: {
    en: "Surface",
    fr: "Surface",
  },
  Submarino: {
    en: "Undersea",
    fr: "Sous-marin",
  },
  Electrónico: {
    en: "Electronic",
    fr: "Électronique",
  },
  "Amenaza baja": {
    en: "Low threat",
    fr: "Menace faible",
  },
  Media: {
    en: "Medium",
    fr: "Moyenne",
  },
  Alta: {
    en: "High",
    fr: "Élevée",
  },
  Crítica: {
    en: "Critical",
    fr: "Critique",
  },
  Ataca: {
    en: "Attacks",
    fr: "Attaque",
  },
  " · ATACA": {
    en: " · ATTACKS",
    fr: " · ATTAQUE",
  },
  '"Ataca" solo aplica a misiles, drones kamikaze, lanchas kamikaze y torpedos; esos contactos irán directo contra el buque.':
    {
      en: "“Attacks” only applies to missiles, kamikaze drones, kamikaze boats and torpedoes; these contacts head straight for the ship.",
      fr: "« Attaque » s’applique uniquement aux missiles, drones et vedettes kamikazes et torpilles ; ces contacts se dirigent directement vers le navire.",
    },
  "Guardar escenario": {
    en: "Save scenario",
    fr: "Enregistrer le scénario",
  },
  "Escenarios creados": {
    en: "Created scenarios",
    fr: "Scénarios créés",
  },
  "Sin escenarios.": {
    en: "No scenarios.",
    fr: "Aucun scénario.",
  },
  "Cree un ejercicio para empezar.": {
    en: "Create an exercise to begin.",
    fr: "Créez un exercice pour commencer.",
  },
  "Eliminar buque": {
    en: "Delete ship",
    fr: "Supprimer le navire",
  },
  "¿Desea retirar el buque": {
    en: "Remove ship",
    fr: "Retirer le navire",
  },
  " del ejercicio? Sus puestos asignados también se eliminarán.": {
    en: " from the exercise? Its assigned stations will also be removed.",
    fr: " de l’exercice ? Ses postes attribués seront également supprimés.",
  },
  "del ejercicio? Sus puestos asignados también se eliminarán.": {
    en: "from the exercise? Its assigned stations will also be removed.",
    fr: "de l’exercice ? Ses postes attribués seront également supprimés.",
  },
  Cancelar: {
    en: "Cancel",
    fr: "Annuler",
  },
  Eliminar: {
    en: "Delete",
    fr: "Supprimer",
  },
  "Eliminar escenario": {
    en: "Delete scenario",
    fr: "Supprimer le scénario",
  },
  "¿Desea eliminar el escenario": {
    en: "Delete scenario",
    fr: "Supprimer le scénario",
  },
  "? Ya no podrá usarse para crear nuevos ejercicios.": {
    en: "? It will no longer be available for new exercises.",
    fr: "? Il ne sera plus disponible pour de nouveaux exercices.",
  },
  Mover: {
    en: "Move",
    fr: "Déplacer",
  },
  "N · radio": {
    en: "N · radius",
    fr: "N · rayon",
  },
  "Seleccione un track del PPI o de la lista": {
    en: "Select a track on the PPI or in the list",
    fr: "Sélectionnez une piste sur le PPI ou dans la liste",
  },
  "Track Detail": {
    en: "Track details",
    fr: "Détails de piste",
  },
  "STATUS ·": {
    en: "STATUS ·",
    fr: "ÉTAT ·",
  },
  "IA · LLAMA+YOLO": {
    en: "AI · LLAMA+YOLO",
    fr: "IA · LLAMA+YOLO",
  },
  "Clasificar con IA": {
    en: "Classify with AI",
    fr: "Classifier avec l’IA",
  },
  SHADOW: {
    en: "SHADOW",
    fr: "SUIVRE",
  },
  "EW jamming": {
    en: "EW jamming",
    fr: "Brouillage GE",
  },
  "Solo aire/electrónico": {
    en: "Air/electronic only",
    fr: "Aérien/électronique uniquement",
  },
  JAM: {
    en: "JAM",
    fr: "BROUILLER",
  },
  Disparar: {
    en: "Fire",
    fr: "Tirer",
  },
  "Solo hostiles": {
    en: "Hostiles only",
    fr: "Hostiles uniquement",
  },
  ENGAGE: {
    en: "ENGAGE",
    fr: "ENGAGER",
  },
  "Track Manager ·": {
    en: "Track manager ·",
    fr: "Gestion des pistes ·",
  },
  LIVE: {
    en: "LIVE",
    fr: "DIRECT",
  },
  "Sin contactos. Cargue un escenario para iniciar simulación.": {
    en: "No contacts. Load a scenario to start simulation.",
    fr: "Aucun contact. Chargez un scénario pour démarrer la simulation.",
  },
  "⚠ ALERT": {
    en: "⚠ ALERT",
    fr: "⚠ ALERTE",
  },
  hostil: {
    en: "hostile",
    fr: "hostile",
  },
  "TEWA · Asignación de Arma": {
    en: "TEWA · Weapon assignment",
    fr: "TEWA · Attribution d’arme",
  },
  "TEWA Recomienda": {
    en: "TEWA recommends",
    fr: "Recommandation TEWA",
  },
  "FUERA DE ALCANCE": {
    en: "OUT OF RANGE",
    fr: "HORS DE PORTÉE",
  },
  "SIN MUNICIÓN": {
    en: "NO AMMUNITION",
    fr: "SANS MUNITIONS",
  },
  "Bitácora Táctica": {
    en: "Tactical log",
    fr: "Journal tactique",
  },
  "Imprimir bitácora": {
    en: "Print log",
    fr: "Imprimer le journal",
  },
  "CIC LOG": {
    en: "CIC LOG",
    fr: "JOURNAL CIC",
  },
  "CARTA NÁUTICA · COBERTURAS DE ARMAS": {
    en: "NAUTICAL CHART · WEAPON COVERAGE",
    fr: "CARTE NAUTIQUE · PORTÉE DES ARMES",
  },
  Coberturas: {
    en: "Coverage",
    fr: "Portées",
  },
  "CARTA NÁUTICA · WGS-84": {
    en: "NAUTICAL CHART · WGS-84",
    fr: "CARTE NAUTIQUE · WGS-84",
  },
  "CONTACTS:": {
    en: "CONTACTS:",
    fr: "CONTACTS :",
  },
  Escenarios: {
    en: "Scenarios",
    fr: "Scénarios",
  },
  Contacto: {
    en: "Contact",
    fr: "Contact",
  },
  "IA Auto": {
    en: "Auto AI",
    fr: "IA auto",
  },
  Parar: {
    en: "Stop",
    fr: "Arrêter",
  },
  "Seleccione escenario": {
    en: "Select scenario",
    fr: "Sélectionnez un scénario",
  },
  "Sensores · Fusión Multi-Dominio": {
    en: "Sensors · Multi-domain fusion",
    fr: "Capteurs · Fusion multidomaine",
  },
  "ARC-FRAGATA · Estado": {
    en: "ARC-FRAGATA · Status",
    fr: "ARC-FRAGATA · État",
  },
  Energía: {
    en: "Power",
    fr: "Énergie",
  },
  "Battle Stations": {
    en: "Battle stations",
    fr: "Postes de combat",
  },
  RANGE: {
    en: "RANGE",
    fr: "PORTÉE",
  },
  "Zoom in / acercar": {
    en: "Zoom in",
    fr: "Zoom avant",
  },
  "Zoom out / alejar": {
    en: "Zoom out",
    fr: "Zoom arrière",
  },
  Estela: {
    en: "Trail",
    fr: "Sillage",
  },
  "MODE:": {
    en: "MODE:",
    fr: "MODE :",
  },
  "Modo Entrenamiento": {
    en: "Training mode",
    fr: "Mode entraînement",
  },
  "☠ BUQUE HUNDIDO · EJERCICIO DETENIDO": {
    en: "☠ SHIP SUNK · EXERCISE STOPPED",
    fr: "☠ NAVIRE COULÉ · EXERCICE ARRÊTÉ",
  },
  "Detener entrenamiento": {
    en: "Stop training",
    fr: "Arrêter l’entraînement",
  },
  "Repare para reiniciar": {
    en: "Repair to restart",
    fr: "Réparez pour redémarrer",
  },
  "Iniciar ataque": {
    en: "Start attack",
    fr: "Démarrer l’attaque",
  },
  "Active un escenario primero.": {
    en: "Activate a scenario first.",
    fr: "Activez d’abord un scénario.",
  },
  "Defensa auto": {
    en: "Auto defence",
    fr: "Défense auto",
  },
  "La defensa automática solo dispara en COND I (rojo).": {
    en: "Auto defence fires only in COND I (red).",
    fr: "La défense automatique tire uniquement en COND I (rouge).",
  },
  Intensidad: {
    en: "Intensity",
    fr: "Intensité",
  },
  Baja: {
    en: "Low",
    fr: "Faible",
  },
  Oleadas: {
    en: "Waves",
    fr: "Vagues",
  },
  "Reabastecer y reparar": {
    en: "Resupply and repair",
    fr: "Réapprovisionner et réparer",
  },
  Mando: {
    en: "Command",
    fr: "Commandement",
  },
  "Mando · controla el buque completo": {
    en: "Command · controls the entire ship",
    fr: "Commandement · contrôle tout le navire",
  },
  "Seleccione un buque": {
    en: "Select a ship",
    fr: "Sélectionnez un navire",
  },
  "Consola enlazada al ejercicio": {
    en: "Console linked to exercise",
    fr: "Console liée à l’exercice",
  },
  "Consola desenlazada · modo individual": {
    en: "Console unlinked · individual mode",
    fr: "Console déliée · mode individuel",
  },
  "Unirse a ejercicio": {
    en: "Join exercise",
    fr: "Rejoindre un exercice",
  },
  "No hay ejercicios abiertos. El instructor debe crearlos en el Puesto Maestro.":
    {
      en: "No open exercises. The instructor must create one at the instructor station.",
      fr: "Aucun exercice ouvert. L’instructeur doit en créer un au poste instructeur.",
    },
  "Sin buques": {
    en: "No ships",
    fr: "Aucun navire",
  },
  "Cada buque necesita un puesto de Mando: es el que mueve la simulación. Los demás puestos ven el mismo buque y disparan las armas de su guerra.":
    {
      en: "Each ship needs a Command station to run the simulation. Other stations share the same ship and fire weapons for their warfare area.",
      fr: "Chaque navire a besoin d’un poste de commandement pour la simulation. Les autres postes partagent le même navire et utilisent les armes de leur domaine.",
    },
  "Enlazar consola": {
    en: "Link console",
    fr: "Lier la console",
  },
  "EO/IR Bow": {
    en: "EO/IR Bow",
    fr: "EO/IR proue",
  },
  "EO/IR Mast": {
    en: "EO/IR Mast",
    fr: "EO/IR mât",
  },
  "SAR Strip": {
    en: "SAR Strip",
    fr: "SAR bande",
  },
  "Periscope EO": {
    en: "Periscope EO",
    fr: "Périscope EO",
  },
  "Carga una imagen del sensor primero": {
    en: "Upload a sensor image first",
    fr: "Chargez d’abord une image du capteur",
  },
  "Sin reporte": {
    en: "No report",
    fr: "Aucun rapport",
  },
  "Error de IA visual": {
    en: "Visual AI error",
    fr: "Erreur d’IA visuelle",
  },
  "VISUAL ID · Gemini 2.5 Pro Vision": {
    en: "VISUAL ID · Gemini 2.5 Pro Vision",
    fr: "ID VISUELLE · Gemini 2.5 Pro Vision",
  },
  "MULTIMODAL AI": {
    en: "MULTIMODAL AI",
    fr: "IA MULTIMODALE",
  },
  "Cargar imagen": {
    en: "Upload image",
    fr: "Charger une image",
  },
  "Analizando...": {
    en: "Analyzing...",
    fr: "Analyse en cours...",
  },
  "Analizar con IA": {
    en: "Analyze with AI",
    fr: "Analyser avec l’IA",
  },
  "Carga imagen EO/IR/SAR para análisis IA": {
    en: "Upload EO/IR/SAR image for AI analysis",
    fr: "Chargez une image EO/IR/SAR pour l’analyse IA",
  },
  "SCENE INTEL": {
    en: "SCENE INTEL",
    fr: "RENSEIGNEMENT VISUEL",
  },
  "Sugerido:": {
    en: "Suggested:",
    fr: "Suggéré :",
  },
  "(sin match en CMS)": {
    en: "(no CMS match)",
    fr: "(aucune correspondance CMS)",
  },
  "Sin correlación con tracks activos": {
    en: "No correlation with active tracks",
    fr: "Aucune corrélation avec les pistes actives",
  },
  "MATCH →": {
    en: "MATCH →",
    fr: "CORRESPONDANCE →",
  },
  "Arsenal · Magazines": {
    en: "Arsenal · Magazines",
    fr: "Arsenal · Soutes",
  },
  SAFE: {
    en: "SAFE",
    fr: "SÉCURISÉ",
  },
  Amigo: {
    en: "Friendly",
    fr: "Ami",
  },
  Hostil: {
    en: "Hostile",
    fr: "Hostile",
  },
  Neutral: {
    en: "Neutral",
    fr: "Neutre",
  },
  Sospechoso: {
    en: "Suspect",
    fr: "Suspect",
  },
  Desconocido: {
    en: "Unknown",
    fr: "Inconnu",
  },
  online: {
    en: "Online",
    fr: "En service",
  },
  standby: {
    en: "Standby",
    fr: "En veille",
  },
  degraded: {
    en: "Degraded",
    fr: "Dégradé",
  },
  offline: {
    en: "Offline",
    fr: "Hors service",
  },
  nominal: {
    en: "Nominal",
    fr: "Nominal",
  },
  battle: {
    en: "Battle",
    fr: "Combat",
  },
  tracking: {
    en: "Tracking",
    fr: "Suivi",
  },
  attacking: {
    en: "Attacking",
    fr: "En attaque",
  },
  engaged: {
    en: "Engaged",
    fr: "Engagé",
  },
  shadow: {
    en: "Shadowing",
    fr: "Suivi prioritaire",
  },
  jammed: {
    en: "Jammed",
    fr: "Brouillé",
  },
  fleet: {
    en: "Fleet",
    fr: "Flotte",
  },
  sunk: {
    en: "Sunk",
    fr: "Coulé",
  },
  active: {
    en: "Active",
    fr: "Actif",
  },
  out_of_action: {
    en: "Out of action",
    fr: "Hors de combat",
  },
  hostile: {
    en: "Hostile",
    fr: "Hostile",
  },
  friend: {
    en: "Friendly",
    fr: "Ami",
  },
  neutral: {
    en: "Neutral",
    fr: "Neutre",
  },
  suspect: {
    en: "Suspect",
    fr: "Suspect",
  },
  unknown: {
    en: "Unknown",
    fr: "Inconnu",
  },
  assumed_friend: {
    en: "Assumed friendly",
    fr: "Présumé ami",
  },
  low: {
    en: "Low",
    fr: "Faible",
  },
  medium: {
    en: "Medium",
    fr: "Moyen",
  },
  high: {
    en: "High",
    fr: "Élevé",
  },
  critical: {
    en: "Critical",
    fr: "Critique",
  },
  info: {
    en: "Information",
    fr: "Information",
  },
  warning: {
    en: "Warning",
    fr: "Avertissement",
  },
  white: {
    en: "White",
    fr: "Blanc",
  },
  yellow: {
    en: "Yellow",
    fr: "Jaune",
  },
  red: {
    en: "Red",
    fr: "Rouge",
  },
  air: {
    en: "Air",
    fr: "Aérien",
  },
  surface: {
    en: "Surface",
    fr: "Surface",
  },
  subsurface: {
    en: "Undersea",
    fr: "Sous-marin",
  },
  electronic: {
    en: "Electronic",
    fr: "Électronique",
  },
  mixed: {
    en: "Mixed",
    fr: "Mixte",
  },
  scenario: {
    en: "Scenario",
    fr: "Scénario",
  },
  detection: {
    en: "Detection",
    fr: "Détection",
  },
  classification: {
    en: "Classification",
    fr: "Classification",
  },
  engagement: {
    en: "Engagement",
    fr: "Engagement",
  },
  splash: {
    en: "Destroyed",
    fr: "Détruit",
  },
  miss: {
    en: "Miss",
    fr: "Échec",
  },
  training_end: {
    en: "Training ended",
    fr: "Fin d’entraînement",
  },
  battle_stations: {
    en: "Battle stations",
    fr: "Postes de combat",
  },
  visual_id: {
    en: "Visual ID",
    fr: "Identification visuelle",
  },
  jamming: {
    en: "Jamming",
    fr: "Brouillage",
  },
  raid: {
    en: "Raid",
    fr: "Raid",
  },
  "Radar 3D Volumétrico": {
    en: "3D volume radar",
    fr: "Radar volumétrique 3D",
  },
  "TWS · Volumen": {
    en: "TWS · Volume",
    fr: "TWS · Volume",
  },
  "Radar 3D banda S, vigilancia aérea/superficie, hasta 250 tracks.": {
    en: "S-band 3D radar, air/surface surveillance, up to 250 tracks.",
    fr: "Radar 3D bande S, surveillance aérienne/de surface, jusqu’à 250 pistes.",
  },
  "Radar Control de Tiro": {
    en: "Fire-control radar",
    fr: "Radar de conduite de tir",
  },
  "Track-Lock": {
    en: "Track lock",
    fr: "Verrouillage de piste",
  },
  "Cámara EO/IR Estabilizada": {
    en: "Stabilized EO/IR camera",
    fr: "Caméra EO/IR stabilisée",
  },
  "Radar banda X de seguimiento e iluminación para misiles SAM.": {
    en: "X-band tracking and illumination radar for SAM missiles.",
    fr: "Radar de suivi et d’illumination bande X pour missiles SAM.",
  },
  "YOLO Auto-ID": {
    en: "YOLO Auto-ID",
    fr: "YOLO ID automatique",
  },
  "Cámara electro-óptica + IR con detección YOLO de plataformas y drones.": {
    en: "Electro-optical + IR camera with YOLO platform and drone detection.",
    fr: "Caméra électro-optique + IR avec détection YOLO des plateformes et drones.",
  },
  "Sistema ESM/ECM": {
    en: "ESM/ECM system",
    fr: "Système ESM/ECM",
  },
  "Pasivo · DF": {
    en: "Passive · DF",
    fr: "Passif · DF",
  },
  "Detecta y clasifica emisiones radar/comms hostiles, soporta jamming.": {
    en: "Detects and classifies hostile radar/comms emissions; supports jamming.",
    fr: "Détecte et classifie les émissions radar/communications hostiles ; permet le brouillage.",
  },
  "Sonar de Casco": {
    en: "Hull sonar",
    fr: "Sonar de coque",
  },
  "Activo Pulso CW": {
    en: "Active CW pulse",
    fr: "Impulsion CW active",
  },
  "Sonar de casco activo/pasivo, detección submarinos y torpedos.": {
    en: "Active/passive hull sonar for submarine and torpedo detection.",
    fr: "Sonar de coque actif/passif pour détecter sous-marins et torpilles.",
  },
  "Sonar Remolcado": {
    en: "Towed sonar",
    fr: "Sonar remorqué",
  },
  "Pasivo LF": {
    en: "Passive LF",
    fr: "Passif BF",
  },
  "Sonar de baja frecuencia remolcado, detección submarinos a larga distancia.":
    {
      en: "Low-frequency towed sonar for long-range submarine detection.",
      fr: "Sonar remorqué basse fréquence pour détecter les sous-marins à longue portée.",
    },
  "Datalink Táctico": {
    en: "Tactical datalink",
    fr: "Liaison de données tactiques",
  },
  "NPG Activo": {
    en: "Active NPG",
    fr: "NPG actif",
  },
  "Intercambio de pista táctica con flota y CCA.": {
    en: "Tactical track exchange with fleet and CCA.",
    fr: "Échange de pistes tactiques avec la flotte et le CCA.",
  },
  "Misil SAM larga distancia. Doble pulso.": {
    en: "Long-range SAM missile. Dual pulse.",
    fr: "Missile SAM longue portée. Double impulsion.",
  },
  "Misil SAM corto-medio alcance, anti-vampiro.": {
    en: "Short/medium-range SAM, anti-missile.",
    fr: "SAM courte/moyenne portée, antimissile.",
  },
  "Misil punto-defensa contra ASM y drones.": {
    en: "Point-defence missile against ASM and drones.",
    fr: "Missile de défense ponctuelle contre ASM et drones.",
  },
  "Cañón gatling última línea, 4500 rpm.": {
    en: "Last-line Gatling gun, 4500 rpm.",
    fr: "Canon Gatling de dernier recours, 4500 coups/min.",
  },
  "Cartuchos señuelo RF/IR contra misiles.": {
    en: "RF/IR decoy cartridges against missiles.",
    fr: "Cartouches leurres RF/IR contre les missiles.",
  },
  "NSM Anti-buque": {
    en: "NSM anti-ship",
    fr: "NSM antinavire",
  },
  "Misil antibuque furtivo sea-skimming.": {
    en: "Stealth sea-skimming anti-ship missile.",
    fr: "Missile antinavire furtif rasant la mer.",
  },
  "Cañón OTO 76mm": {
    en: "OTO 76mm gun",
    fr: "Canon OTO 76 mm",
  },
  "Cañón medio dual antibuque y NGS.": {
    en: "Dual-role medium gun for anti-ship and NGS.",
    fr: "Canon moyen à double rôle antinavire et NGS.",
  },
  "Ametralladora .50": {
    en: ".50 machine gun",
    fr: "Mitrailleuse .50",
  },
  "Defensa contra USV y embarcaciones rápidas.": {
    en: "Defence against USVs and fast craft.",
    fr: "Défense contre USV et embarcations rapides.",
  },
  "Torpedo Mk46 LWT": {
    en: "Mk46 lightweight torpedo",
    fr: "Torpille légère Mk46",
  },
  "Torpedo ligero antisubmarino guiado.": {
    en: "Guided lightweight anti-submarine torpedo.",
    fr: "Torpille légère guidée anti-sous-marine.",
  },
  "Misil-cohete con torpedo Mk54, ASW lanzamiento vertical.": {
    en: "Rocket missile with Mk54 torpedo, vertical-launch ASW.",
    fr: "Missile-fusée avec torpille Mk54, ASW à lancement vertical.",
  },
  "Cargas Profundidad": {
    en: "Depth charges",
    fr: "Grenades sous-marines",
  },
  "Cargas hundimiento contra UUV y submarinos cercanos.": {
    en: "Depth charges against UUVs and nearby submarines.",
    fr: "Charges contre UUV et sous-marins proches.",
  },
  "Jammer Banda X/S": {
    en: "X/S-band jammer",
    fr: "Brouilleur bande X/S",
  },
  "Interferencia activa contra radares y datalinks.": {
    en: "Active interference against radars and datalinks.",
    fr: "Brouillage actif des radars et liaisons de données.",
  },
  "Señuelo Activo": {
    en: "Active decoy",
    fr: "Leurre actif",
  },
  "Señuelo flotante de RF para deception de misiles.": {
    en: "Floating RF decoy for missile deception.",
    fr: "Leurre RF flottant pour tromper les missiles.",
  },
  "Misil antibuque": {
    en: "Anti-ship missile",
    fr: "Missile antinavire",
  },
  "Dron aéreo kamikaze": {
    en: "Kamikaze aerial drone",
    fr: "Drone aérien kamikaze",
  },
  "Munición merodeadora": {
    en: "Loitering munition",
    fr: "Munition rôdeuse",
  },
  "Lancha no tripulada kamikaze": {
    en: "Kamikaze unmanned boat",
    fr: "Vedette sans équipage kamikaze",
  },
  Torpedo: {
    en: "Torpedo",
    fr: "Torpille",
  },
  "fast-jet": {
    en: "Fast jet",
    fr: "Avion à réaction",
  },
  "anti-ship-missile": {
    en: "Anti-ship missile",
    fr: "Missile antinavire",
  },
  helo: {
    en: "Helicopter",
    fr: "Hélicoptère",
  },
  "uav-recon": {
    en: "Reconnaissance UAV",
    fr: "Drone aérien de reconnaissance",
  },
  "uav-kamikaze": {
    en: "Kamikaze UAV",
    fr: "Drone aérien kamikaze",
  },
  "loitering-munition": {
    en: "Loitering munition",
    fr: "Munition rôdeuse",
  },
  "patrol-aircraft": {
    en: "Patrol aircraft",
    fr: "Avion de patrouille",
  },
  frigate: {
    en: "Frigate",
    fr: "Frégate",
  },
  "patrol-boat": {
    en: "Patrol boat",
    fr: "Patrouilleur",
  },
  "fishing-vessel": {
    en: "Fishing vessel",
    fr: "Navire de pêche",
  },
  "cargo-ship": {
    en: "Cargo ship",
    fr: "Navire cargo",
  },
  "fast-attack-craft": {
    en: "Fast attack craft",
    fr: "Vedette d’attaque rapide",
  },
  "usv-recon": {
    en: "Reconnaissance USV",
    fr: "Drone de surface de reconnaissance",
  },
  "usv-kamikaze": {
    en: "Kamikaze USV",
    fr: "Drone de surface kamikaze",
  },
  submarine: {
    en: "Submarine",
    fr: "Sous-marin",
  },
  "uuv-recon": {
    en: "Reconnaissance UUV",
    fr: "Drone sous-marin de reconnaissance",
  },
  "uuv-kamikaze": {
    en: "Kamikaze UUV",
    fr: "Drone sous-marin kamikaze",
  },
  torpedo: {
    en: "Torpedo",
    fr: "Torpille",
  },
  jammer: {
    en: "Jammer",
    fr: "Brouilleur",
  },
  "radar-emitter": {
    en: "Radar emitter",
    fr: "Émetteur radar",
  },
  "comms-intercept": {
    en: "Communications intercept",
    fr: "Interception de communications",
  },
  "deception-source": {
    en: "Deception source",
    fr: "Source de déception",
  },
  "drone-datalink": {
    en: "Drone datalink",
    fr: "Liaison de données drone",
  },
  "frigate · HUNDIDO": {
    en: "Frigate · SUNK",
    fr: "Frégate · COULÉE",
  },
  "frigate · FLOTA": {
    en: "Frigate · FLEET",
    fr: "Frégate · FLOTTE",
  },
  "Oops! Page not found": {
    en: "Oops! Page not found",
    fr: "Page introuvable",
  },
  "Return to Home": {
    en: "Return to Home",
    fr: "Retour à l’accueil",
  },
  "Bitácora del ejercicio": {
    en: "Exercise log",
    fr: "Journal de l’exercice",
  },
  "BITÁCORA DEL EJERCICIO": {
    en: "EXERCISE LOG",
    fr: "JOURNAL DE L’EXERCICE",
  },
  "BITÁCORA TÁCTICA (CIC LOG)": {
    en: "TACTICAL LOG (CIC LOG)",
    fr: "JOURNAL TACTIQUE (JOURNAL CIC)",
  },
  "Ejercicio:": {
    en: "Exercise:",
    fr: "Exercice :",
  },
  "Impreso:": {
    en: "Printed:",
    fr: "Imprimé :",
  },
  eventos: {
    en: "events",
    fr: "événements",
  },
  Hora: {
    en: "Time",
    fr: "Heure",
  },
  Dominio: {
    en: "Domain",
    fr: "Domaine",
  },
  Tipo: {
    en: "Type",
    fr: "Type",
  },
  Severidad: {
    en: "Severity",
    fr: "Gravité",
  },
  Mensaje: {
    en: "Message",
    fr: "Message",
  },
  "No se pudo unir al buque: {0}": {
    en: "Could not join ship: {0}",
    fr: "Impossible de rejoindre le navire : {0}",
  },
  "Enlazado al buque · puesto {0}": {
    en: "Linked to ship · station {0}",
    fr: "Lié au navire · poste {0}",
  },
  "El buque ya no existe en el ejercicio": {
    en: "The ship no longer exists in the exercise",
    fr: "Le navire n’existe plus dans l’exercice",
  },
  "El instructor retiró este buque": {
    en: "The instructor removed this ship",
    fr: "L’instructeur a retiré ce navire",
  },
  "📡 El instructor inició el ejercicio": {
    en: "📡 The instructor started the exercise",
    fr: "📡 L’instructeur a démarré l’exercice",
  },
  "🏁 El instructor finalizó el ejercicio": {
    en: "🏁 The instructor ended the exercise",
    fr: "🏁 L’instructeur a terminé l’exercice",
  },
  "🚨 RAID ordenado por el instructor": {
    en: "🚨 RAID ordered by instructor",
    fr: "🚨 RAID ordonné par l’instructeur",
  },
  "☠ BUQUE PERDIDO · fin del ejercicio. Pulse 'Reabastecer y reparar' para reiniciar.":
    {
      en: "☠ SHIP LOST · exercise ended. Press 'Resupply and repair' to restart.",
      fr: "☠ NAVIRE PERDU · exercice terminé. Appuyez sur « Réapprovisionner et réparer » pour redémarrer.",
    },
  "💥 IMPACTO · {0} ({1}) −{2}% casco": {
    en: "💥 IMPACT · {0} ({1}) −{2}% hull",
    fr: "💥 IMPACT · {0} ({1}) −{2}% coque",
  },
  "💥 IMPACTO EN PROPIA UNIDAD · {0} ({1}) · daño {2}%": {
    en: "💥 OWN SHIP IMPACT · {0} ({1}) · damage {2}%",
    fr: "💥 IMPACT SUR NAVIRE PROPRE · {0} ({1}) · dégâts {2}%",
  },
  "🚨 RAID INBOUND · {0} amenaza(s): {1}": {
    en: "🚨 INBOUND RAID · {0} threat(s): {1}",
    fr: "🚨 RAID EN APPROCHE · {0} menace(s) : {1}",
  },
  "🚨 Raid inbound · {0} amenaza(s)": {
    en: "🚨 Inbound raid · {0} threat(s)",
    fr: "🚨 Raid en approche · {0} menace(s)",
  },
  "Escenario activado: {0}": {
    en: "Scenario activated: {0}",
    fr: "Scénario activé : {0}",
  },
  'Escenario "{0}" activado': {
    en: 'Scenario "{0}" activated',
    fr: "Scénario « {0} » activé",
  },
  "Simulación detenida": {
    en: "Simulation stopped",
    fr: "Simulation arrêtée",
  },
  "Nuevo contacto detectado {0} ({1})": {
    en: "New contact detected {0} ({1})",
    fr: "Nouveau contact détecté {0} ({1})",
  },
  "Sin resultado IA": {
    en: "No AI result",
    fr: "Aucun résultat IA",
  },
  "IA clasifica {0} → {1} ({2}). {3}": {
    en: "AI classifies {0} → {1} ({2}). {3}",
    fr: "L’IA classifie {0} → {1} ({2}). {3}",
  },
  "Error de clasificación IA": {
    en: "AI classification error",
    fr: "Erreur de classification IA",
  },
  "Buque perdido · sistemas de armas inoperativos": {
    en: "Ship lost · weapon systems inoperative",
    fr: "Navire perdu · systèmes d’armes inopérants",
  },
  "Unidad propia de la flota · fuego bloqueado": {
    en: "Friendly fleet unit · firing blocked",
    fr: "Unité amie de la flotte · tir bloqué",
  },
  "{0} sin munición": {
    en: "{0} out of ammunition",
    fr: "{0} sans munitions",
  },
  "{0} fired @ {1}": {
    en: "{0} fired @ {1}",
    fr: "{0} tiré sur {1}",
  },
  "💥 SPLASH · {0} destruido por {1}": {
    en: "💥 SPLASH · {0} destroyed by {1}",
    fr: "💥 SPLASH · {0} détruit par {1}",
  },
  "Splash {0}": {
    en: "Splash {0}",
    fr: "Destruction {0}",
  },
  "⚠ MISS · {0} falló contra {1}": {
    en: "⚠ MISS · {0} missed {1}",
    fr: "⚠ ÉCHEC · {0} a manqué {1}",
  },
  "Miss {0} · reattack": {
    en: "Miss {0} · reattack",
    fr: "Échec {0} · réengager",
  },
  "☠ EJERCICIO FINALIZADO · BUQUE PERDIDO": {
    en: "☠ EXERCISE ENDED · SHIP LOST",
    fr: "☠ EXERCICE TERMINÉ · NAVIRE PERDU",
  },
  "Ejercicio de entrenamiento detenido · amenazas retiradas": {
    en: "Training exercise stopped · threats removed",
    fr: "Exercice d’entraînement arrêté · menaces retirées",
  },
  "Entrenamiento detenido · amenazas retiradas": {
    en: "Training stopped · threats removed",
    fr: "Entraînement arrêté · menaces retirées",
  },
  "Pañoles reabastecidos · daños reparados": {
    en: "Magazines resupplied · damage repaired",
    fr: "Soutes réapprovisionnées · dégâts réparés",
  },
  "Su puesto solo controla las armas de su guerra": {
    en: "Your station only controls its warfare-area weapons",
    fr: "Votre poste contrôle uniquement les armes de son domaine",
  },
  "Track {0} en SHADOW · seguimiento prioritario": {
    en: "Track {0} in SHADOW · priority tracking",
    fr: "Piste {0} en SUIVI · suivi prioritaire",
  },
  "Track {0} fuera de SHADOW": {
    en: "Track {0} out of SHADOW",
    fr: "Piste {0} hors suivi prioritaire",
  },
  "{0} en SHADOW": {
    en: "{0} in SHADOW",
    fr: "{0} en suivi prioritaire",
  },
  "{0} liberado": {
    en: "{0} released",
    fr: "{0} libéré",
  },
  "JAM solo aplica a emisores aéreos/electrónicos": {
    en: "JAM applies only to air/electronic emitters",
    fr: "Le brouillage s’applique uniquement aux émetteurs aériens/électroniques",
  },
  "EW activa jamming sobre {0} · degradando guidance": {
    en: "EW jamming activated on {0} · degrading guidance",
    fr: "Brouillage GE activé sur {0} · guidage dégradé",
  },
  "Jamming activo sobre {0}": {
    en: "Jamming active on {0}",
    fr: "Brouillage actif sur {0}",
  },
  "No hay contactos sin clasificar": {
    en: "No unclassified contacts",
    fr: "Aucun contact non classifié",
  },
  "Clasificando {0} contactos...": {
    en: "Classifying {0} contacts...",
    fr: "Classification de {0} contacts...",
  },
  "{0} reparado · en servicio": {
    en: "{0} repaired · online",
    fr: "{0} réparé · en service",
  },
  "Condición {0} ordenada para todo el buque": {
    en: "Condition {0} ordered for entire ship",
    fr: "Condition {0} ordonnée pour tout le navire",
  },
  "BATTLE STATIONS · CONDICIÓN {0}": {
    en: "BATTLE STATIONS · CONDITION {0}",
    fr: "POSTES DE COMBAT · CONDITION {0}",
  },
  "Condición de alerta {0}": {
    en: "Alert condition {0}",
    fr: "Condition d’alerte {0}",
  },
  "Unidad propia de la flota · casco {0}%": {
    en: "Friendly fleet unit · hull {0}%",
    fr: "Unité amie de la flotte · coque {0}%",
  },
  "En ejercicio integrado los ataques los lanza el instructor": {
    en: "In integrated exercises, the instructor launches attacks",
    fr: "Dans un exercice intégré, l’instructeur lance les attaques",
  },
  "Buque perdido · pulse 'Reabastecer y reparar' primero": {
    en: "Ship lost · press 'Resupply and repair' first",
    fr: "Navire perdu · appuyez d’abord sur « Réapprovisionner et réparer »",
  },
  "⚠ ENTRENAMIENTO · Amenazas inbound": {
    en: "⚠ TRAINING · Inbound threats",
    fr: "⚠ ENTRAÎNEMENT · Menaces en approche",
  },
  "{0} actualizado por Visual ID": {
    en: "{0} updated by Visual ID",
    fr: "{0} mis à jour par identification visuelle",
  },
  "Seleccione un contacto antes de disparar": {
    en: "Select a contact before firing",
    fr: "Sélectionnez un contact avant de tirer",
  },
  "{0} no aplica a dominio {1}": {
    en: "{0} does not apply to domain {1}",
    fr: "{0} ne s’applique pas au domaine {1}",
  },
  "{0} fuera de alcance ({1} > {2} NM)": {
    en: "{0} out of range ({1} > {2} NM)",
    fr: "{0} hors de portée ({1} > {2} NM)",
  },
  "Ejercicio creado": {
    en: "Exercise created",
    fr: "Exercice créé",
  },
  "Eliminar ejercicio": {
    en: "Delete exercise",
    fr: "Supprimer l’exercice",
  },
  "¿Desea eliminar el ejercicio": {
    en: "Do you want to delete the exercise",
    fr: "Voulez-vous supprimer l’exercice",
  },
  "? También se eliminarán sus buques, puestos y órdenes. Esta acción no se puede deshacer.": {
    en: "? Its ships, stations and orders will also be deleted. This action cannot be undone.",
    fr: " ? Ses navires, postes et ordres seront également supprimés. Cette action est irréversible.",
  },
  "Ejercicio {0} eliminado": {
    en: "Exercise {0} deleted",
    fr: "Exercice {0} supprimé",
  },
  "Eliminando...": {
    en: "Deleting...",
    fr: "Suppression...",
  },
  "Escriba el nombre del buque": {
    en: "Enter the ship name",
    fr: "Saisissez le nom du navire",
  },
  "Buque {0} posicionado a {1} NM / {2}°": {
    en: "Ship {0} positioned at {1} NM / {2}°",
    fr: "Navire {0} positionné à {1} NM / {2}°",
  },
  "Buque {0} añadido": {
    en: "Ship {0} added",
    fr: "Navire {0} ajouté",
  },
  "Buque {0} eliminado": {
    en: "Ship {0} deleted",
    fr: "Navire {0} supprimé",
  },
  "Escenario {0} eliminado": {
    en: "Scenario {0} deleted",
    fr: "Scénario {0} supprimé",
  },
  "Ejercicio iniciado": {
    en: "Exercise started",
    fr: "Exercice démarré",
  },
  "Ejercicio finalizado": {
    en: "Exercise ended",
    fr: "Exercice terminé",
  },
  "No hay buques a flote para atacar": {
    en: "No afloat ships to attack",
    fr: "Aucun navire à flot à attaquer",
  },
  "🚨 RAID DEL INSTRUCTOR · {0}× {1} contra {2}": {
    en: "🚨 INSTRUCTOR RAID · {0}× {1} against {2}",
    fr: "🚨 RAID DE L’INSTRUCTEUR · {0}× {1} contre {2}",
  },
  "Raid lanzado contra {0} buque(s)": {
    en: "Raid launched against {0} ship(s)",
    fr: "Raid lancé contre {0} navire(s)",
  },
  "🚨 RAID DEL INSTRUCTOR · {0}× {1} inbound": {
    en: "🚨 INSTRUCTOR RAID · {0}× {1} inbound",
    fr: "🚨 RAID DE L’INSTRUCTEUR · {0}× {1} en approche",
  },
  "Orden de reparación enviada a {0}": {
    en: "Repair order sent to {0}",
    fr: "Ordre de réparation envoyé à {0}",
  },
  "Agregue al menos un contacto": {
    en: "Add at least one contact",
    fr: "Ajoutez au moins un contact",
  },
  "Escenario guardado": {
    en: "Scenario saved",
    fr: "Scénario enregistré",
  },
  "Añada buques primero": {
    en: "Add ships first",
    fr: "Ajoutez d’abord des navires",
  },
  "Formación aplicada · {0} como guía": {
    en: "Formation applied · {0} as guide",
    fr: "Formation appliquée · {0} comme guide",
  },
  "Teatro común sembrado: {0} · {1} contactos": {
    en: "Shared theatre populated: {0} · {1} contacts",
    fr: "Théâtre commun peuplé : {0} · {1} contacts",
  },
  aleatorio: {
    en: "random",
    fr: "aléatoire",
  },
  "Teatro común con {0} contactos": {
    en: "Shared theatre with {0} contacts",
    fr: "Théâtre commun avec {0} contacts",
  },
  "💥 IMPACTO en {0} · {1} ({2}) · daño {3}%": {
    en: "💥 IMPACT on {0} · {1} ({2}) · damage {3}%",
    fr: "💥 IMPACT sur {0} · {1} ({2}) · dégâts {3}%",
  },
  "Enlace {0} de {1} copiado": {
    en: "{0} link for {1} copied",
    fr: "Lien {0} de {1} copié",
  },
  "Copie el enlace:": {
    en: "Copy the link:",
    fr: "Copiez le lien :",
  },
  "Ocupado por {0}": {
    en: "Occupied by {0}",
    fr: "Occupé par {0}",
  },
  "Visual ID · {0} detecciones · {1}": {
    en: "Visual ID · {0} detections · {1}",
    fr: "ID visuelle · {0} détections · {1}",
  },
  "ENTRENAMIENTO · Amenaza inbound con rumbo de colisión hacia propia unidad.":
    {
      en: "TRAINING · Inbound threat on collision course with own ship.",
      fr: "ENTRAÎNEMENT · Menace en approche sur trajectoire de collision avec le navire propre.",
    },
};
