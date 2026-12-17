/* =====================================================================
   DONNÉES DU PORTFOLIO DE KHAOULA BELHAJ
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer le contenu du site :
   projets, compétences, expériences, formation, certifications, liens.
   Le design et le code restent dans index.html : n'y touchez pas.

   Règles importantes (sinon le site devient blanc) :
   - Chaque texte est entre guillemets "..." ;
   - Pour écrire un guillemet DANS un texte, utilisez « » ou \" ;
     l'apostrophe ' est autorisée sans problème dans les "..." ;
   - Les éléments d'une liste sont séparés par une VIRGULE ;
   - Ne supprimez pas les crochets [ ] et accolades { }.
   Les images vont dans le dossier img/ (format .jpg conseillé).
   ===================================================================== */

/* ---------- Liens et contact ---------- */
const CV_FILE="Khaoula_Belhaj_CV.pdf",MAIL="khaoulabelhaj6@gmail.com",LI="https://www.linkedin.com/in/khaoula-belhaj-1999163a6",GH="https://github.com/khaoula-Belhaj";
const NAV=[["apercu","Aperçu","home"],["projets","Projets","folder"],["competences","Compétences","bolt"],["experiences","Expériences","brief"],["formation","Formation","cap"],["certifications","Certifications","award"],["a-propos","À propos","user"],["cv","CV","doc"]];
/* ---------- Domaines (filtres de la page Projets) ----------
   Le champ d: de chaque projet doit être l'une de ces clés :
   net, infra, sec, dev, ai */
const DOM={net:"Réseaux & Télécoms",infra:"Infrastructure & Cloud",sec:"Cybersécurité",dev:"Web & Mobile",ai:"IA & IoT"};
const N=(p,n)=>Array.from({length:n},(_,i)=>`${p}${i+1}.jpg`);
/* ---------- PROJETS ----------
   L'ordre de la liste = l'ordre sur le site (les 4 premiers s'affichent
   sur la page d'accueil dans « Projets récents »).

   MODÈLE À COPIER pour ajouter un projet (enlevez les // devant) :

 // {id:"mon-projet",                 // identifiant unique, sans espace ni accent
 //  d:"net",                         // domaine : net, infra, sec, dev ou ai
 //  t:"Titre du projet",
 //  s:"Une phrase de résumé affichée sur la carte.",
 //  img:N("monprojet",4),            // photos img/monprojet1.jpg à img/monprojet4.jpg
 //  about:["Premier paragraphe de présentation.","Deuxième paragraphe."],
 //  f:["Point fort 1.","Point fort 2.","Point fort 3."],
 //  tags:["Outil 1","Outil 2","Outil 3"],
 //  code:"https://github.com/khaoula-Belhaj/mon-depot"},   // facultatif
*/
const P=[
 {id:"location",d:"dev",t:"Plateforme de location de véhicules",s:"Site client, application de gestion Flutter et API sécurisée pour une agence de location haut de gamme.",img:N("veh",10),
  about:["Une plateforme complète réalisée de bout en bout pour une agence de location de voitures : un site web où les clients réservent, et une application Flutter avec laquelle l'agence gère toute son activité.","Les deux parties communiquent avec une API REST en PHP que j'ai sécurisée."],
  f:["Catalogue, disponibilités et réservation en ligne avec acompte et reçus PDF automatiques.","Gestion des véhicules, clients, contrats, paiements et maintenance.","Sécurité : authentification JWT, requêtes préparées, mots de passe hachés, contrôle d'accès par rôle.","Mode hors ligne (SQLite) avec synchronisation et scan des documents clients.","Module de traçabilité en cours : journal chaîné en SHA-256, checkpoints signés, signature électronique, suivi GPS."],
  tags:["PHP","MySQL","JavaScript","Bootstrap 5","Flutter","JWT","SQLite","Figma"],code:"https://github.com/khaoula-Belhaj/Vehicle-Rental-Management-Platform"},
 {id:"kham",d:"dev",t:"KHAM, site web d'architecture et de construction",s:"Site web multipage pour KHAM Studio Design : construction, architecture et design d'intérieur.",img:["khm2.jpg","khm1.jpg","khm3.jpg","khm4.jpg","khm8.jpg","khm7.jpg","khm9.jpg","khm10.jpg","khm5.jpg","khm6.jpg"],cover:"khm2.jpg",video:"kham.mp4",
  about:["Un site web complet de plusieurs pages pour KHAM Studio Design, une société de construction et de développement immobilier qui réalise aussi l'architecture et le design d'intérieur de ses projets.","L'identité visuelle est sobre et haut de gamme : noir, blanc et touches dorées, typographie élégante et grandes images."],
  f:["Plusieurs pages : accueil, Projets, page détaillée de chaque réalisation (par exemple la Résidence IKHWA), Agence et Contact.","Page Agence qui raconte l'histoire de l'entreprise depuis 1990 et présente sa méthode.","Galeries de projets avec visionneuse plein écran et navigation entre les images.","Pied de page complet : coordonnées, villes (Meknès, Casablanca), liens et réseaux sociaux animés au survol.","Animations au défilement, en-tête fixe et interface responsive, de la maquette à la livraison au client."],tags:["HTML5","CSS3","JavaScript","UI/UX","Responsive"]},
 {id:"dfir",d:"sec",t:"Investigation forensique d'un poste Windows compromis",s:"Reconstituer une attaque réelle, de la pièce jointe piégée au vol de données, à partir d'une image disque.",img:N("dfir",8),
  about:["Une investigation complète de forensique numérique (DFIR) sur le scénario « SpottedInTheWild » de CyberDefenders (Endpoint Forensics, niveau difficile) : l'équipe de réponse à incident d'une banque détecte un trafic sortant anormal et me confie l'image disque du poste suspect.","J'ai reconstitué toute la chaîne d'attaque, de l'accès initial à l'exfiltration, en m'appuyant uniquement sur les traces laissées dans le système, et je l'ai rattachée au référentiel MITRE ATT&CK. Projet 15 du module de forensique numérique, encadré par le Pr. H. El Fadili, décembre 2026."],
  f:["Intégrité de la preuve : calcul et vérification des empreintes SHA-256 avant toute analyse, travail sur une copie en lecture seule.","Collecte KAPE (image VHD) ouverte en lecture seule dans FTK Imager, puis analyse de la MFT avec MFTECmd (107 148 entrées) et de 56 journaux d'événements avec EvtxECmd, filtrés en PowerShell.","Accès initial identifié : une archive WinRAR piégée exploitant la faille CVE-2023-38831, reçue par Telegram et confirmée sur VirusTotal.","Second étage téléchargé avec bitsadmin et décodé avec certutil ; désobfuscation du script batch avec un outil Python que j'ai écrit, puis décodage d'une charge PowerShell en Base64 inversé.","Persistance par une tâche planifiée lancée toutes les 3 minutes avec les privilèges les plus élevés, effacement des journaux d'événements, scan du réseau et exfiltration HTTP répétée vers 192.168.1.5:8000.","Chronologie de l'attaque, correspondance MITRE ATT&CK, indicateurs de compromission et recommandations de sécurité dans un rapport de 24 pages."],
  tags:["DFIR","FTK Imager","MFTECmd","EvtxECmd","PowerShell","Python","VirusTotal","MITRE ATT&CK","CVE-2023-38831"],code:"https://github.com/khaoula-Belhaj/Cybersecurity-labs/tree/main/spottedinthewild-dfir"},
 {id:"satellite",d:"net",t:"Liaison satellite géostationnaire en bande Ku (STK 11)",s:"Modéliser une liaison satellite de bout en bout et vérifier chaque calcul par la simulation.",img:N("stk",8),
  about:["Modélisation complète d'une liaison de télécommunication par satellite entre un satellite géostationnaire placé à 7° Ouest et la station terrienne Orbcomm Maghreb A au Maroc, avec le logiciel STK 11 (Systems Tool Kit).","Chaque résultat théorique calculé à la main a été comparé à la simulation : l'écart est de quelques millièmes de dB. Travaux pratiques du module M353 Communications spatiales, encadrés par le Pr. Nasredine Boujmil, décembre 2026."],
  f:["Orbite GEO définie par ses six paramètres képlériens : altitude 35 786 km, période sidérale 86 164 s et vitesse 3,0747 km/s, retrouvées dans STK sans écart.","Comparaison de trois propagateurs sur 24 h : TwoBody, J2Perturbation (dérive de 0,027°) et HPOP (gravité, pression de radiation solaire, Soleil et Lune).","Diagnostic d'un « No Access » : le satellite était sous l'horizon de la station. Corrigé en le plaçant à 7° Ouest, d'où une visibilité permanente de 86 400 s.","Quatre antennes gaussiennes (35 et 40 dBi) et pointage calculé à la main : azimut 178,83°, élévation 51,55°, distance 36 982 km.","Bilan de liaison montante (14 GHz) et descendante (12 GHz) : PIRE 30 dBW, 16 Mb/s en BPSK, G/T 20 dB/K, pertes en espace libre d'environ 206 dB.","Analyse de la qualité (C/N0, C/N, Eb/N0, taux d'erreur binaire) et propositions pour atteindre un BER ≤ 10⁻⁶."],
  tags:["STK 11","Bande Ku","GEO","Bilan de liaison","Antennes","BPSK","Eb/N0"],code:"https://github.com/khaoula-Belhaj/satellite-link-stk11"},
 {id:"dumpme",d:"sec",t:"Forensique mémoire : analyse de la RAM avec Volatility 3",s:"Reconstituer une intrusion Meterpreter à partir de la seule image mémoire d'un poste Windows.",img:N("dumpme",8),
  about:["Investigation d'un poste Windows 7 compromis uniquement à partir de sa mémoire vive (5 Go), sur le challenge « DumpMe » de CyberDefenders. La RAM garde ce que le disque perd : processus, connexions ouvertes, lignes de commande, code injecté.","J'ai mené l'analyse deux fois : sur la station SIFT (Linux) et avec Volatility 3 sous Python et PowerShell, en traduisant chaque commande Linux. Module de forensique numérique, encadré par le Pr. H. El Fadili, novembre–décembre 2026."],
  f:["Intégrité de la preuve vérifiée par SHA-1, puis profil du système : Windows 7 SP1 64 bits, noyau non mis à jour depuis 2015.","Filiation anormale repérée avec pstree : explorer → hfs.exe → wscript.exe → UWkpjFjDzM.exe → cmd.exe, en 4 secondes (exploitation de HFS, CVE-2014-6287).","Session reverse TCP active vers l'attaquant 10.0.0.106 sur le port 4444, trouvée avec netscan.","Binaire malveillant extrait de la mémoire, MD5 calculé : détecté par Windows Defender (Meterpreter.O) et par 60 moteurs sur 69 sur VirusTotal.","Hashs des comptes locaux extraits de la base SAM (hashdump) et risque de Pass-the-Hash expliqué.","Code injecté mis en évidence : 9 zones mémoire RWX sans fichier (vadinfo) et shellcode shikata_ga_nai et DLL réflexives Meterpreter (malfind).","Chronologie de l'attaque, indicateurs de compromission et recommandations."],
  tags:["Volatility 3","Forensique mémoire","DFIR","PowerShell","SIFT","VirusTotal","Meterpreter"],code:"https://github.com/khaoula-Belhaj/Cybersecurity-labs/tree/main/dumpme-memory-forensics"},
 {id:"optique",d:"net",t:"Ingénierie de liaisons optiques sous OptiSystem",s:"Du récepteur PIN/APD à une liaison fibre de 100 km validée à 10 Gb/s.",img:N("optic",10),
  about:["Deux travaux pratiques de communication optique simulés sous OptiSystem : choix du récepteur, limites de la fibre, modulation, puis dimensionnement complet d'une liaison point à point.","Encadrés par le Pr. Younes Balboul, décembre 2026."],
  f:["Photodiodes PIN et APD comparées à 1, 2 et 5 Gb/s : sensibilité à Q = 6 de −25,2 dBm (PIN) et −30,0 dBm (APD), soit 4,7 dB d'atténuation tolérée en plus pour l'APD.","Atténuation de la fibre mesurée au wattmètre : 0,2 dB/km, et élargissement des impulsions par la dispersion chromatique de 50 à 300 km.","Compensation de la dispersion par une fibre DCF dimensionnée (L_DCF = L_SMF / 10) : forme de l'impulsion restaurée.","Modulation directe limitée à environ 9,6 Gb/s (23 dB d'atténuation) ; modulateurs externes Mach-Zehnder et électro-absorbant comparés à 10 et 100 Gb/s.","Liaison 10 Gb/s à 40 km validée (Q = 10,71) avec un bilan de puissance identique à la simulation.","Liaison à 100 km : œil fermé sans compensation, puis validée avec 10 km de DCF et 10,3 dBm d'émission (Q = 8,25, BER ≈ 8×10⁻¹⁷)."],
  tags:["OptiSystem","Fibre optique","Bilan de liaison","PIN / APD","DCF","MZM / EAM","Diagramme de l'œil"],code:"https://github.com/khaoula-Belhaj/optical-communication-optisystem"},
 {id:"ads-transistor",d:"net",t:"Caractérisation d'un transistor hyperfréquence sous ADS",s:"Paramètres S, modèle équivalent, stabilité et adaptation d'un transistor de 0,5 à 20 GHz.",img:N("ads",8),
  about:["Caractérisation complète d'un transistor à effet de champ hyperfréquence traité comme une boîte noire, avec Keysight ADS. Objectif : relier ses mesures externes à sa structure interne, puis évaluer sa stabilité et le gain qu'il peut fournir.","Encadré par le Pr. Abdelhafid Essaqy, novembre 2026."],
  f:["Paramètres S simulés de 0,5 à 20 GHz et interprétés sur l'abaque de Smith et en dB.","Schéma équivalent extrait (Rin = 7,5 Ω, Cgs = 0,4 pF, gm = 27 mS, Rds = 450 Ω) puis validé par simulation sur toute la bande.","Stabilité étudiée avec le facteur de Rollett K et les cercles de stabilité, en balayant la capacité grille-drain de 0,01 à 0,1 pF.","Gain maximal calculé avec MaxGain et cercles de gain à 11 GHz.","Réseaux d'adaptation conjuguée en L à 11 GHz : gain porté de 2,2 dB à 11,6 dB, soit 9,3 dB perdus si le transistor est chargé directement sur 50 Ω."],
  tags:["Keysight ADS","Paramètres S","Abaque de Smith","Stabilité","Adaptation d'impédance","Hyperfréquences"],code:"https://github.com/khaoula-Belhaj/rf-microwave-ads/tree/main/fet-characterization"},
 {id:"wilkinson",d:"net",t:"Diviseur de puissance de Wilkinson 1 vers 4",s:"Un diviseur compact à éléments localisés pour le Wi-Fi (2,4 GHz) et la 4G (2,6 GHz).",img:N("wilk",6),
  about:["Conception et simulation sous Keysight ADS d'un diviseur de Wilkinson qui partage un signal entre quatre sorties, en remplaçant les lignes quart d'onde par des réseaux L-C-L beaucoup plus compacts.","Encadré par le Pr. Abdelhafid Essaqy, décembre 2026."],
  f:["Dimensionnement théorique : L = 6,63 nH et C = 0,663 pF à 2,4 GHz, L = 6,12 nH et C = 0,612 pF à 2,6 GHz, R = 50 Ω.","Schéma paramétré par un bloc VAR : tout le circuit se recentre en changeant une seule valeur (f0).","Entrée parfaitement adaptée et répartition égale de −6,02 dB sur chaque sortie, sans pertes.","Bande passante à −10 dB de 920 MHz à 2,4 GHz et 990 MHz à 2,6 GHz (38 % en relatif).","Isolation limitée à −12 dB expliquée : résistances câblées en deux paires au lieu de l'étoile ; montage corrigé vérifié par une analyse nodale en Python (isolation < −20 dB)."],
  tags:["Keysight ADS","Wilkinson","Paramètres S","Éléments localisés","RF 2,4 GHz","Python"],code:"https://github.com/khaoula-Belhaj/rf-microwave-ads/tree/main/wilkinson-divider"},
 {id:"ftth",d:"net",t:"Réseau d'accès fibre FTTH/GPON",s:"Conception d'un réseau fibre jusqu'à l'abonné et calcul du bilan optique.",img:N("ftth",9),
  about:["Concevoir un réseau fibre complet, du central optique jusqu'à la prise de l'abonné, puis prouver par le calcul que chaque client reçoit assez de lumière."],
  f:["OLT, 8 km de fibre de transport, splitter 1:8, PBO, PTO et 4 abonnés placés sur carte satellite.","L'abonné le plus éloigné reçoit −16,5 dBm pour une sensibilité de −27 dBm : plus de 10 dB de marge.","Comparaison GPON et XGS-PON sur la même infrastructure et nomenclature du matériel."],tags:["FTTH","GPON","XGS-PON","OSP Planner","Bilan optique"]},
 {id:"otdr",d:"net",t:"Diagnostic fibre par OTDR",s:"Analyse de 14 traces de réflectométrie pour localiser un défaut au mètre près.",img:N("otdr",10),
  about:["Un client a perdu sa connexion : la mesure OTDR permet de voir ce qui se passe dans la fibre et de dire précisément où intervenir."],
  f:["Mesures à 1310 et 1550 nm : 2,6 dB contre 11,2 dB, signature d'une macrocourbure.","Défaut localisé à 800 m du point de mutualisation, après déduction de la bobine amorce.","Correction de l'indice de réfraction et traitement des traces en Python."],tags:["OTDR","Python","Fibre optique"]},
 {id:"nexus",d:"net",t:"NEXUS, réseau bancaire haute disponibilité",s:"Quatre sites reliés sans point unique de panne, simulés sous GNS3.",img:N("nexus",10),
  about:["Un réseau bancaire ne doit jamais s'arrêter. NEXUS relie quatre sites de façon à ce que la panne d'un lien ou d'un équipement passe inaperçue pour les utilisateurs."],
  f:["Data center, site de secours, siège et agence reliés à un FAI simulé, sur un modèle à 3 niveaux.","OSPF multi-aires, redondance de passerelle HSRP et VRRP, EtherChannel LACP.","8 VLAN, DMZ, ferme de serveurs, ACL et NAT.","Chaque mécanisme validé par des tests de panne."],tags:["GNS3","Cisco IOS","OSPF","HSRP/VRRP","VLAN","ACL"]},
 {id:"zabbix",d:"infra",t:"Supervision d'infrastructure avec Zabbix",s:"Surveiller serveurs et équipements et être alerté avant la panne, à la SNRT.",img:["zabbix3.jpg","zabbix2.jpg","zabbix1.jpg","zabbix4.jpg","zabbix5.jpg","zabbix6.jpg","zabbix7.jpg","zabbix8.jpg","zabbix9.jpg"],
  about:["Pour le service de maintenance radio de la SNRT, j'ai mis en place une plateforme qui surveille en continu les serveurs et les équipements réseau et envoie une alerte dès qu'un seuil est dépassé."],
  f:["Serveur Zabbix 7.4 sur Ubuntu 24.04 (Apache2, MySQL, PHP).","Agents Linux et Windows, proxy Zabbix et supervision SNMP d'un switch Cisco.","Items, triggers et modèles, alertes e-mail et tableaux de bord.","Chaîne complète validée en simulant une saturation disque."],tags:["Zabbix","SNMP","Ubuntu","Windows"]},
 {id:"proxmox",d:"infra",t:"Cluster de virtualisation haute disponibilité",s:"Deux serveurs qui se relaient : si l'un tombe, ses machines redémarrent sur l'autre.",img:N("proxmox",9),
  about:["Réalisé en binôme à la SNRT : un cluster de deux serveurs physiques avec stockage partagé, pour que les services continuent même si un serveur s'arrête."],
  f:["Cluster Proxmox VE à 2 nœuds sur serveurs HP ProLiant, stockage partagé NFS sur NAS.","Résolution du quorum à 2 nœuds par pondération des votes Corosync.","Migration à chaud, pare-feu et NAT.","Test réussi : arrêt d'un nœud, redémarrage automatique des VM sur l'autre."],tags:["Proxmox VE","NFS","Linux","Haute disponibilité"]},
 {id:"automatisation",d:"infra",t:"Automatisation réseau",s:"Configurer et auditer des routeurs par le code plutôt qu'à la main.",img:N("auto",10),
  about:["Plutôt que de configurer chaque équipement à la main, des scripts le font de façon fiable et répétable, et produisent un rapport."],
  f:["6 scripts Python (Netmiko, Paramiko) sur 3 routeurs Cisco en SSH.","Rapports générés automatiquement en TXT et JSON.","Pilotage d'un Catalyst 9000 via RESTCONF / YANG (GET, POST, PATCH, DELETE).","Audit de plusieurs routeurs avec un playbook Ansible."],tags:["Python","Netmiko","RESTCONF","Ansible","Postman"]},
 {id:"aws",d:"infra",t:"Architecture cloud sur AWS",s:"Une application web qui s'adapte à la charge et survit à la perte d'une zone.",img:["aws8.jpg","aws2.jpg","aws3.jpg","aws4.jpg","aws6.jpg","aws9.jpg"],
  about:["Une série de déploiements sur AWS, jusqu'à une architecture complète capable d'absorber les pics de charge sans interruption."],
  f:["Load Balancer et Auto Scaling sur 2 zones de disponibilité.","Base RDS MySQL Multi-AZ en sous-réseaux privés, Security Groups au moindre privilège.","Alarme CloudWatch validée par un test de charge, automatisation avec Lambda.","Instances EC2 décrites et déployées avec Terraform."],tags:["AWS","EC2","RDS","CloudWatch","Terraform"]},
 {id:"pki",d:"sec",t:"PKI et cryptographie appliquée",s:"Une autorité de certification privée, de la clé racine au certificat serveur.",img:N("pki",10),
  about:["Comprendre la confiance sur Internet en la construisant soi-même : une autorité de certification, des certificats et toutes les briques de chiffrement."],
  f:["Autorité racine RSA 4096 bits, CSR et certificats X.509 signés par la CA.","Vérification de la chaîne de confiance et conversion des formats.","Chiffrement AES et RSA, hachage, HMAC et signatures numériques."],tags:["OpenSSL","X.509","RSA","AES"]},
 {id:"linux",d:"sec",t:"Sécurité et administration Linux",s:"Protéger les mots de passe, maîtriser les privilèges, automatiser l'administration.",img:N("linux",10),
  about:["Les bases de la sécurité d'un serveur Linux : qui peut se connecter, avec quels droits, et comment les mots de passe sont protégés."],
  f:["Analyse du stockage des mots de passe et protection dans /etc/shadow.","Comptes, groupes et privilèges sudo.","Politique d'expiration des mots de passe et tâches planifiées (crontab, at)."],tags:["Linux","Bash","sudo","crontab"]},
 {id:"services",d:"net",t:"Services réseau et analyse de trafic",s:"Monter les services de base d'un réseau et observer ce qui circule.",img:N("lab",10),
  about:["Mettre en place les services qui font fonctionner un réseau d'entreprise, puis les observer paquet par paquet."],
  f:["Serveurs DHCP, DNS, FTP et messagerie sous Packet Tracer.","Routage entre sous-réseaux et supervision SNMP.","Capture et analyse de trames avec Wireshark (ARP, ICMP)."],tags:["DHCP","DNS","SNMP","Wireshark","Packet Tracer"]},
 {id:"assistant-ia",d:"ai",t:"Assistant IA de rapports techniques",s:"Interroger des documents privés et générer des rapports sourcés, en équipe de trois.",img:N("rag",5),
  about:["Un assistant qui répond aux questions à partir de documents techniques privés et rédige des rapports en citant ses sources, sans envoyer les documents à l'extérieur."],
  f:["Architecture RAG avec LangChain et index vectoriel FAISS.","Embeddings calculés en local pour garder les documents confidentiels.","Génération avec Llama 3 et interface Streamlit."],tags:["Python","LangChain","FAISS","Llama 3","Streamlit"]},
 {id:"iot",d:"ai",t:"IoT sécurisé : ESP32, MQTT et Node-RED",s:"Des objets connectés, du capteur au tableau de bord, en binôme.",img:N("iot",10),
  about:["Une architecture complète d'objets connectés, avec une attention particulière à la sécurité des échanges."],
  f:["Broker MQTT avec authentification des clients.","Comparaison des connexions TCP et TLS, analyse des échanges.","Publish/subscribe et niveaux de QoS testés.","Tableau de bord Node-RED."],tags:["ESP32","MQTT","Node-RED","TLS"]},
 {id:"android",d:"dev",t:"Application Android campus",s:"Les services étudiants de l'école réunis dans une application.",img:N("android",10),
  about:["Une application qui réunit l'emploi du temps, les notes et les documents de l'école, avec un espace pour chaque profil."],
  f:["Trois profils : étudiant, enseignant, administrateur.","Inscription par e-mail institutionnel, mots de passe hachés, validation par l'administrateur.","Notes, emploi du temps et documents PDF consultables hors ligne."],tags:["Java","Android Studio","SQLite"]},
 {id:"rentalwheels",d:"dev",t:"RentalWheels, application de bureau",s:"La gestion d'une agence de location en Java : clients, véhicules, contrats, factures.",img:N("rw",10),
  about:["Une application de bureau Java pour gérer au quotidien une agence de location de véhicules."],
  f:["Interfaces Swing pour clients, véhicules et locations.","Système de facturation et génération de factures.","Modélisation orientée objet et base de données."],tags:["Java","Swing","SQL"]}
];

/* ---------- COMPÉTENCES ----------
   Format : ["icone","Nom","Description courte"]
   L'icône est un fichier du dossier icons/ (sans .svg). */
const SK=[
 ["Langages de programmation",[["python","Python","Scripts d'automatisation réseau, traitement de données OTDR et assistant IA."],["java","Java","Programmation orientée objet, interfaces Swing et applications Android."],["php","PHP","Back-end web et API REST sécurisées (JWT, requêtes préparées)."],["javascript","JavaScript","Interfaces web interactives, manipulation du DOM et animations."],["html5","HTML5","Structure de pages web accessibles et responsives."],["css3","CSS3","Mise en page Flexbox et Grid, responsive design, animations."],["dart","Dart","Développement d'applications mobiles avec Flutter."],["bash","Bash","Scripts d'administration et automatisation sous Linux."]]],
 ["Frameworks & bibliothèques",[["flutter","Flutter","Applications mobiles multiplateformes, gestion d'état et mode hors ligne."],["bootstrap","Bootstrap","Interfaces web responsives à partir de composants."],["langchain","LangChain","Pipelines RAG : chargement, découpage et recherche dans des documents."],["streamlit","Streamlit","Interfaces web rapides pour des outils Python et IA."],["huggingface","Hugging Face","Modèles d'embeddings utilisés en local."]]],
 ["Réseaux & télécoms",[["cisco","Cisco IOS","Routage OSPF, VLAN, HSRP/VRRP, ACL et NAT sur routeurs et switchs."],["huawei","Huawei","Équipements Huawei, cours HCIA-Datacom V1.0 et examen réussis (Huawei ICT Academy)."],["gns3","GNS3","Simulation de réseaux complets multi-sites."],["packettracer","Packet Tracer","Maquettes de réseaux et services (DHCP, DNS, FTP)."],["wireshark","Wireshark","Capture et analyse de trames pour comprendre et dépanner."],["fibre","FTTH / GPON / XGS-PON","Conception de réseaux fibre, bilans optiques ; badge IMT XGS-PON et 50G-PON."],["otdr","OTDR","Lecture de traces et localisation de défauts sur la fibre."]]],
 ["Systèmes, cloud & virtualisation",[["linux","Linux","Administration, comptes, droits et services."],["ubuntu","Ubuntu","Serveurs Zabbix et machines de travail."],["windows","Windows","Postes et serveurs supervisés, services réseau."],["proxmox","Proxmox VE","Cluster haute disponibilité, migration à chaud."],["vmware","VMware","Machines virtuelles pour les laboratoires."],["aws","AWS","EC2, RDS, Load Balancer, Auto Scaling, Lambda, CloudWatch."],["azure","Azure","Notions des services cloud Microsoft."],["docker","Docker","Conteneurs pour déployer des applications."]]],
 ["Supervision, automatisation & sécurité",[["zabbix","Zabbix","Supervision, triggers, alertes et tableaux de bord."],["ansible","Ansible","Playbooks pour auditer plusieurs équipements."],["terraform","Terraform","Infrastructure décrite en code et déployée sur AWS."],["postman","Postman","Tests d'API REST et RESTCONF."],["openssl","OpenSSL","PKI, certificats X.509, chiffrement et signatures."],["jwt","JWT","Authentification sécurisée des API."]]],
 ["Bases de données & IoT",[["mysql","MySQL","Conception de bases relationnelles et requêtes SQL."],["postgresql","PostgreSQL","Base de données via Supabase."],["sqlite","SQLite","Stockage local et mode hors ligne sur mobile."],["supabase","Supabase","Authentification et base de données pour applications mobiles."],["espressif","ESP32","Microcontrôleur pour objets connectés."],["mqtt","MQTT","Messagerie IoT publish/subscribe, QoS et TLS."],["nodered","Node-RED","Flux et tableaux de bord IoT."]]],
 ["Outils",[["git","Git","Gestion de versions au quotidien."],["github","GitHub","Hébergement et partage du code."],["vscode","VS Code","Éditeur principal."],["androidstudio","Android Studio","Développement Android natif."],["eclipse","Eclipse","Développement Java."],["figma","Figma","Maquettes UI/UX avant développement."]]]
];

/* ---------- EXPÉRIENCES ----------
   d: dates · t: poste · l: logo dans img/ (ou m:"AB" pour des initiales)
   o: entreprise · p: description · k: mots-clés · link: id du projet lié (facultatif) */
const EXP=[
 {d:"Juillet 2026 — Août 2026",t:"Stagiaire en développement web & mobile",l:"logo_grozny.jpg",o:"Grozny SARL · Maroc",p:"Conception et développement de bout en bout d'une plateforme de location de véhicules : site client, application Flutter et API REST sécurisée.",k:["PHP","Flutter","API REST","JWT","MySQL"],link:"location"},
 {d:"Mai 2026 — Juin 2026",t:"Développeuse web, projet KHAM Studio Design",l:"logo_grozny.jpg",o:"Grozny SARL · Maroc",p:"Site web multipage pour une société de construction, d'architecture et de design d'intérieur, de la maquette à la livraison.",k:["HTML5","CSS3","JavaScript","UI/UX"],link:"kham"},
 {d:"Août 2025",t:"Stagiaire en infrastructure réseaux & systèmes",l:"logo_snrt.jpg",o:"SNRT · Rabat",p:"Déploiement d'une supervision Zabbix et, en binôme, d'un cluster de virtualisation Proxmox haute disponibilité pour le service de maintenance radio.",k:["Zabbix","SNMP","Proxmox","Linux"],link:"zabbix"},
 {d:"Août 2023",t:"Stage d'observation",m:"AM",o:"AM Opportunity · Meknès",p:"Découverte de l'organisation d'une entreprise et de la gestion de ses projets internes.",k:["Organisation","Gestion de projet"]}
];

/* ---------- FORMATION ---------- (même format que les expériences) */
const EDU=[
 {d:"2024 — 2027",t:"Cycle ingénieur : Génie des systèmes communicants & sécurité informatique",l:"logo_ensa.jpg",o:"École Nationale des Sciences Appliquées de Fès",p:"Réseaux et télécoms, fibre optique, cybersécurité, cloud, IoT et développement.",k:["Réseaux","Télécoms","Sécurité","Cloud"]},
 {d:"2021 — 2024",t:"Cycle préparatoire intégré",l:"logo_ensaj.jpg",o:"École Nationale des Sciences Appliquées d'El Jadida",p:"Mathématiques, physique et informatique.",k:["Mathématiques","Physique","Informatique"]},
 {d:"2020",t:"Baccalauréat Sciences Physiques, mention Très Bien",m:"BAC",o:"Maroc",p:"",k:[]}
];

/* ---------- CERTIFICATIONS ----------
   Format : ["icone","Nom de la certification","Organisme · date","image dans img/","lien de vérification (facultatif)"]
   La première de la liste s'affiche en premier. */
const CERT=[
 ["huawei","HCIA-Datacom V1.0 : cours et examen réussis","Huawei ICT Academy · Certificate of Completion · 17 janvier 2026","cert_hcia.jpg"],
 ["fibre","Réseaux d'accès optiques FTTH : XGS-PON, 50G-PON, convergence fixe-mobile et réseaux locaux fibre","Institut Mines-Télécom · France Université Numérique (FUN-MOOC) · 16 décembre 2026","cert_ftth.jpg"],
 ["shield","SpottedInTheWild — Endpoint Forensics (niveau difficile)","CyberDefenders · Blue Team Lab · décembre 2026","cert_cd_spotted.jpg","https://cyberdefenders.org/blueteam-ctf-challenges/achievements/khaoulabelhaj6/spottedinthewild/"],
 ["shield","DumpMe — Endpoint Forensics (forensique mémoire)","CyberDefenders · Blue Team Lab · 2026","cert_cd_dumpme.jpg"],
 ["cisco","Network Technician Pathway (examen)","Cisco Networking Academy · École Nationale des Sciences Appliquées de Fès · 22 février 2025","cert_net.jpg"],
 ["cisco","Introduction to Cybersecurity","Cisco Networking Academy · 22 février 2025","cert_cyber.jpg"],
 ["python","Python Essentials 1","Cisco Networking Academy · 22 février 2025","cert_python.jpg"]
];
