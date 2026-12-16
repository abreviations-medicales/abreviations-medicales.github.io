/* ==========================================================================
   LES FICHES DU RÉPERTOIRE
   ==========================================================================

   Une fiche = une abréviation. Voici ce que chaque mot change à l'écran :

     abr        le gros titre (ACE)
     aussi      le petit texte à droite du titre (« S'écrit aussi A.C.E. »)
     precision  un petit texte avant « s'écrit aussi » (« Lettre grecque delta »)
     symbole    true = la fiche se range sous « Symboles » au lieu d'une lettre
     sens       les cartes numérotées, une par signification

   Dans chaque carte :

     nom         le nom en gros
     texte       la description, à droite du petit trait (facultative)
     type        l'étiquette « Type »
     specialite  l'étiquette « Spécialité »
     anglais     l'étiquette « En anglais » (facultative)
     appele      l'étiquette « Aussi appelé » (facultative)
     appelee     l'étiquette « Aussi appelée » (facultative)
     langue      l'étiquette « Langue », seulement si le terme n'est pas français
     source      une adresse Internet : fait apparaître le petit bouton à droite
     verifie     true = enlève la mention « (à vérifier) » après la description
   ========================================================================== */

const FICHES = [

  /* ===== 01 — LETTRE A ===== */

  { abr: "A", aussi: ["A."], sens: [
    { nom: "Antérieur", texte: "Situé vers l'avant du corps.", type: "Général", specialite: "Général" },
    { nom: "Albumine", texte: "Principale protéine du sang, fabriquée par le foie.", type: "Labos", specialite: "Med Interne" }
  ] },
  { abr: "A-", sens: [
    { nom: "Anorexie", texte: "Perte de l'appétit.", type: "Diagnostic", specialite: "Général" }
  ] },
  { abr: "A+C", sens: [
    { nom: "Analyse et Culture d'urine", texte: "Examen de l'urine, surtout pour rechercher une infection.", type: "Labos", specialite: "Urologie" }
  ] },
  { abr: "AA", aussi: ["A.A."], sens: [
    { nom: "Acide Aminé", texte: "Petite molécule qui sert à former les protéines.", type: "Labos", specialite: "Med Interne" },
    { nom: "Adénoïdectomie et Amygdalectomie", texte: "Opération qui enlève les végétations adénoïdes et les amygdales.", type: "Intervention", specialite: "ORL" },
    { nom: "Amplitude Articulaire", texte: "Étendue du mouvement possible dans une articulation.", type: "Général", specialite: "Physiatrie" }
  ] },
  { abr: "AAA", aussi: ["A.A.A."], sens: [
    { nom: "Amplitude Articulaire Active", texte: "Mouvement d'une articulation que la personne fait elle-même, sans aide.", type: "Général", specialite: "Physiatrie" },
    { nom: "Anévrisme de l'Aorte Abdominale", texte: "Dilatation anormale de l'aorte, dans l'abdomen.", type: "Diagnostic", specialite: "CCVT", anglais: "Abdominal Aortic Aneurysm (AAA)" }
  ] },
  { abr: "AAN", aussi: ["A.A.N."], sens: [
    { nom: "Anticorps AntiNucléaire", texte: "Anticorps dirigé contre le noyau des cellules, recherché surtout dans les maladies auto-immunes.", type: "Labos", specialite: "Rhumatologie", anglais: "Antinuclear Antibody (ANA)" }
  ] },
  { abr: "AAP", aussi: ["A.A.P."], sens: [
    { nom: "Amplitude Articulaire Passive", texte: "Mouvement d'une articulation fait par quelqu'un d'autre, sans effort de la personne.", type: "Général", specialite: "Physiatrie" }
  ] },
  { abr: "AAT", aussi: ["A.A.T."], sens: [
    { nom: "Anévrisme de l'Aorte Thoracique", texte: "Dilatation anormale de l'aorte, dans le thorax.", type: "Diagnostic", specialite: "CCVT", anglais: "Thoracic Aortic Aneurysm (TAA)" }
  ] },
  { abr: "AB", aussi: ["A.B."], sens: [
    { nom: "Avant-Bras", texte: "Partie du membre supérieur située entre le coude et le poignet.", type: "Anatomie", specialite: "Orthopédie" }
  ] },
  { abr: "ACC", sens: [
    { nom: "Cortex Cingulaire Antérieur", texte: "Région du cerveau liée notamment à l'attention et aux émotions.", type: "Anatomie", specialite: "Neurologie", anglais: "Anterior Cingulate Cortex (ACC)" },
    { nom: "Arrêt CardioCirculatoire", texte: "Arrêt du cœur et de la circulation du sang.", type: "Diagnostic", specialite: "Cardiologie" }
  ] },
  { abr: "ACCU", sens: [
    { nom: "Accueil", texte: "Endroit ou service qui reçoit et oriente les personnes à leur arrivée.", type: "Administratif", specialite: "Général" }
  ] },
  { abr: "ACD", aussi: ["A.C.D."], sens: [
    { nom: "AcidoCétose Diabétique", texte: "Complication grave du diabète, avec une accumulation d'acides dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetic Ketoacidosis (DKA)" },
    { nom: "Artère Coronaire Droite", texte: "Artère qui nourrit surtout le côté droit du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Right Coronary Artery (RCA)" }
  ] },
  { abr: "ACE", aussi: ["A.C.E."], sens: [
    { nom: "Antigène CarcinoEmbryonnaire", texte: "Protéine mesurée dans le sang, surtout pour suivre certains cancers, comme le cancer colorectal.", type: "Labos", specialite: "Hémato-Onco", anglais: "Carcinoembryonic Antigen (CEA)" },
    { nom: "Arrière-Cavité des Épiploons", texte: "Espace situé derrière l'estomac et devant le pancréas.", type: "Anatomie", specialite: "Gastrologie", appelee: "bourse omentale" },
    { nom: "Artère Carotide Externe", texte: "Branche de la carotide commune qui irrigue surtout le visage et le cou.", type: "Anatomie", specialite: "CCVT", anglais: "External Carotid Artery (ECA)" }
  ] },
  { abr: "ACFA", sens: [
    { nom: "Arythmie Complète par Fibrillation Atriale", texte: "Battements irréguliers du cœur, causés par une activité désordonnée des oreillettes.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrial Fibrillation (AF)" }
  ] },
  { abr: "ACG", aussi: ["A.C.G."], sens: [
    { nom: "Artère Coronaire Gauche", texte: "Artère qui nourrit surtout le côté gauche du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Coronary Artery (LCA)" }
  ] },
  { abr: "AChE", aussi: ["A.Ch.E."], sens: [
    { nom: "AcétylCholinEstérase", texte: "Enzyme qui dégrade l'acétylcholine, un messager du système nerveux.", type: "Labos", specialite: "Neurologie", anglais: "Acetylcholinesterase (AChE)" }
  ] },
  { abr: "ACIR", aussi: ["A.C.I.R."], sens: [
    { nom: "AntiCoagulant CIRculant", texte: "Substance du sang qui perturbe les tests de coagulation.", type: "Labos", specialite: "Hémato-Onco" }
  ] },
  { abr: "ACM", sens: [
    { nom: "Artère Cérébrale Moyenne", texte: "Artère qui irrigue une grande partie du côté du cerveau.", type: "Anatomie", specialite: "Neurologie", anglais: "Middle Cerebral Artery (MCA)" }
  ] },
  { abr: "ACO", aussi: ["A.C.O."], sens: [
    { nom: "AntiCoagulation par voie Orale", texte: "Traitement pris par la bouche qui réduit la formation de caillots.", type: "Médication", specialite: "Hémato-Onco" }
  ] },
  { abr: "ACOMI", sens: [
    { nom: "Artériopathie Chronique Oblitérante des Membres Inférieurs", texte: "Rétrécissement des artères des jambes, qui diminue la circulation du sang.", type: "Diagnostic", specialite: "CCVT", anglais: "Peripheral Arterial Occlusive Disease (PAOD)" }
  ] },
  { abr: "ACP", sens: [
    { nom: "Artère Ciliaire Postérieure", texte: "Artère qui irrigue une partie de l'œil.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Posterior Ciliary Artery (PCA)" }
  ] },
  { abr: "ACPA", sens: [
    { nom: "Anticorps Dirigés contre les Protéines Citrullinées", texte: "Anticorps souvent associés à la polyarthrite rhumatoïde.", type: "Labos", specialite: "Rhumatologie", anglais: "Anti-Citrullinated Protein Antibodies (ACPA)" }
  ] },
  { abr: "ACPD", aussi: ["A.C.P.D."], sens: [
    { nom: "Artère Carotide Primitive Droite", texte: "Grosse artère du cou qui amène le sang vers la tête, du côté droit.", type: "Anatomie", specialite: "CCVT", appelee: "carotide commune droite" }
  ] },
  { abr: "ACPG", aussi: ["A.C.P.G."], sens: [
    { nom: "Artère Carotide Primitive Gauche", texte: "Grosse artère du cou qui amène le sang vers la tête, du côté gauche.", type: "Anatomie", specialite: "CCVT", appelee: "carotide commune gauche" }
  ] },
  { abr: "ACTH", sens: [
    { nom: "Hormone Corticotrope", texte: "Hormone de l'hypophyse qui stimule les glandes surrénales.", type: "Labos", specialite: "Endocrinologie", anglais: "Adrenocorticotropic Hormone (ACTH)" }
  ] },
  { abr: "ACTP", aussi: ["A.C.T.P."], sens: [
    { nom: "Angioplastie Coronarienne Transluminale Percutanée", texte: "Intervention qui débouche une artère du cœur, souvent à l'aide d'un ballonnet.", type: "Intervention", specialite: "Cardiologie", appelee: "angioplastie coronaire transluminale percutanée" }
  ] },
  { abr: "ACV", aussi: ["A.C.V."], sens: [
    { nom: "Accident CérébroVasculaire", texte: "Atteinte soudaine du cerveau, causée par un vaisseau bouché ou rompu.", type: "Diagnostic", specialite: "Neurologie", anglais: "Stroke", appele: "AVC" }
  ] },
  { abr: "AD", aussi: ["A.D."], sens: [
    { nom: "Adjoint à la Direction", texte: "Personne qui seconde une direction dans la gestion d'un service.", type: "Administratif", specialite: "Général" }
  ] },
  { abr: "ADK", sens: [
    { nom: "Adénocarcinome", texte: "Cancer qui se développe à partir d'un tissu glandulaire.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Adenocarcinoma" }
  ] },
  { abr: "ADM", sens: [
    { nom: "Administratif", texte: "Qui concerne la gestion plutôt que les soins.", type: "Administratif", specialite: "Général", appele: "administration" }
  ] },
  { abr: "AMC", aussi: ["A.M.C."], sens: [
    { nom: "Association Médicale Canadienne", texte: "Association nationale qui représente les médecins du Canada.", type: "Administratif", specialite: "Général", anglais: "Canadian Medical Association (CMA)" }
  ] },
  { abr: "APSS", sens: [
    { nom: "Accès Priorisé aux Services Spécialisés", texte: "Façon de classer les demandes de consultation avec un médecin spécialiste, selon leur priorité.", type: "Administratif", specialite: "Général" }
  ] },
  { abr: "AV", aussi: ["A.-V."], sens: [
    { nom: "Artério-Veineux", texte: "Qui concerne à la fois les artères et les veines.", type: "Général", specialite: "CCVT" }
  ] },
  { abr: "AVC", sens: [
    { nom: "Accident Vasculaire Cérébral", texte: "Atteinte soudaine du cerveau, causée par un vaisseau bouché ou rompu.", type: "Diagnostic", specialite: "Neurologie", anglais: "Stroke", appele: "ACV" }
  ] },


  /* ===== 02 — LETTRES GRECQUES (sous « Symboles ») ===== */

  { abr: "α", precision: "Lettre grecque alpha", symbole: true, sens: [
    { nom: "Alpha", type: "Général", specialite: "Général" },
    { nom: "Niveau de signification", texte: "Seuil choisi pour juger si un résultat statistique est significatif.", type: "Général", specialite: "Général" }
  ] },
  { abr: "β", precision: "Lettre grecque bêta", symbole: true, sens: [
    { nom: "Bêta", type: "Général", specialite: "Général" }
  ] },
  { abr: "γ", aussi: ["ϒ"], precision: "Lettre grecque gamma", symbole: true, sens: [
    { nom: "Gamma", type: "Général", specialite: "Général" }
  ] },
  { abr: "Δ", aussi: ["△"], precision: "Lettre grecque delta", symbole: true, sens: [
    { nom: "Diagnostic", texte: "Raccourci pour écrire « diagnostic » dans une note.", type: "Général", specialite: "Général" },
    { nom: "Changement", texte: "Indique qu'un état ou une valeur a changé depuis la dernière fois.", type: "Général", specialite: "Général", appele: "variation" },
    { nom: "Différence", texte: "Écart entre deux valeurs ou deux mesures.", type: "Général", specialite: "Général" }
  ] },
  { abr: "θ", precision: "Lettre grecque thêta", symbole: true, sens: [
    { nom: "Thêta", type: "Général", specialite: "Général" },
    { nom: "Angle", type: "Général", specialite: "Général" },
    { nom: "Bande d'activité cérébrale", texte: "Rythme lent observé à l'électroencéphalogramme.", type: "Examen", specialite: "Neurologie" }
  ] },
  { abr: "λ", precision: "Lettre grecque lambda", symbole: true, sens: [
    { nom: "Lambda", type: "Général", specialite: "Général" },
    { nom: "Chaîne légère lambda", texte: "Petite partie d'un anticorps, mesurée surtout pour certaines maladies du sang.", type: "Labos", specialite: "Hémato-Onco" },
    { nom: "Longueur d'onde", texte: "Distance entre deux sommets d'une onde.", type: "Général", specialite: "Général" }
  ] },
  { abr: "µ", precision: "Lettre grecque mu", symbole: true, sens: [
    { nom: "Micro-", texte: "Placé devant une unité, la divise par un million : µg veut dire microgramme.", type: "Général", specialite: "Général" },
    { nom: "Micron", texte: "Un millième de millimètre.", type: "Général", specialite: "Général", appele: "micromètre" }
  ] },
  { abr: "Σ", precision: "Lettre grecque sigma", symbole: true, sens: [
    { nom: "Syndrome", texte: "Raccourci pour écrire « syndrome » dans une note.", type: "Général", specialite: "Général" },
    { nom: "Somme", texte: "Total de plusieurs valeurs additionnées.", type: "Général", specialite: "Général" },
    { nom: "Sigma", type: "Général", specialite: "Général" }
  ] },
  { abr: "φ", precision: "Lettre grecque phi", symbole: true, sens: [
    { nom: "Angle", type: "Général", specialite: "Général" },
    { nom: "Potentiel électrique", type: "Général", specialite: "Général" },
    { nom: "Phi", type: "Général", specialite: "Général" }
  ] },
  { abr: "Ψ", precision: "Lettre grecque psi", symbole: true, sens: [
    { nom: "Psychiatrie", texte: "Raccourci pour écrire « psychiatrie » dans une note.", type: "Général", specialite: "Psychiatrie" }
  ] },
  { abr: "Ω", precision: "Lettre grecque oméga", symbole: true, sens: [
    { nom: "Ohm", texte: "Unité de mesure de la résistance électrique.", type: "Général", specialite: "Général" }
  ] },


  /* ===== 03 — AUTRES SYMBOLES ===== */

  { abr: "c̅", symbole: true, sens: [{ nom: "Avec", type: "Général", specialite: "Général" }] },
  { abr: "x", symbole: true, sens: [
    { nom: "Nombre de fois", type: "Général", specialite: "Général" },
    { nom: "Par", type: "Général", specialite: "Général" }
  ] },
  { abr: "♀", symbole: true, sens: [{ nom: "Femme", type: "Général", specialite: "Général" }] },
  { abr: "♂", symbole: true, sens: [{ nom: "Homme", type: "Général", specialite: "Général" }] },
  { abr: "Ø", symbole: true, sens: [{ nom: "Sans", type: "Général", specialite: "Général", appele: "absence de, aucun" }] },
  { abr: "♥", symbole: true, sens: [{ nom: "Cardio", type: "Général", specialite: "Cardiologie", appele: "cardiaque, cœur" }] },
  { abr: "↑", symbole: true, sens: [{ nom: "Augmenté", type: "Général", specialite: "Général" }] },
  { abr: "↓", symbole: true, sens: [{ nom: "Diminué", type: "Général", specialite: "Général" }] },
  { abr: "†", symbole: true, sens: [{ nom: "Décès", type: "Général", specialite: "Général", appele: "mort" }] },
  { abr: "+++", symbole: true, sens: [{ nom: "Important", type: "Général", specialite: "Général", appele: "significatif" }] },
  { abr: "△△", symbole: true, sens: [{ nom: "Poumon", type: "Anatomie", specialite: "Pneumologie" }] },
  { abr: "□", symbole: true, sens: [{ nom: "Demandé", type: "Général", specialite: "Général", appele: "prescrit" }] },
  { abr: "©", symbole: true, sens: [{ nom: "Consultation avec un médecin spécialiste ou un professionnel", type: "Examen", specialite: "Général" }] },
  { abr: "→", symbole: true, sens: [{ nom: "Aboutit à", type: "Général", specialite: "Général", appele: "entraîne, implique la conséquence" }] },
  { abr: "=", symbole: true, sens: [
    { nom: "Continu", type: "Général", specialite: "Général" },
    { nom: "Implique l'égalité", type: "Général", specialite: "Général" }
  ] },
  { abr: "≠", symbole: true, sens: [{ nom: "Différent de", type: "Général", specialite: "Général" }] },
  { abr: "≈", symbole: true, sens: [{ nom: "Environ", type: "Général", specialite: "Général", appele: "presque, peu différent de" }] },
  { abr: "//", symbole: true, sens: [{ nom: "Parallèle", type: "Général", specialite: "Général" }] },
  { abr: "I", symbole: true, sens: [{ nom: "Primaire", type: "Général", specialite: "Général", appele: "primitif" }] },
  { abr: "II", symbole: true, sens: [{ nom: "Secondaire", type: "Général", specialite: "Général" }] },
  { abr: "(+)", symbole: true, sens: [
    { nom: "Implique l'excès", type: "Général", specialite: "Général" },
    { nom: "Plus positif", type: "Général", specialite: "Général" }
  ] },
  { abr: "(-)", symbole: true, sens: [
    { nom: "Implique le manque", type: "Général", specialite: "Général" },
    { nom: "Moins négatif", type: "Général", specialite: "Général" }
  ] },
  { abr: "±", symbole: true, sens: [
    { nom: "Plus ou moins", type: "Général", specialite: "Général" },
    { nom: "Soit positif, soit négatif", type: "Général", specialite: "Général" }
  ] },
  { abr: "~", symbole: true, sens: [{ nom: "Alternatif", type: "Général", specialite: "Général" }] },
  { abr: "‘", symbole: true, sens: [
    { nom: "Minute", type: "Général", specialite: "Général" },
    { nom: "Angle", type: "Général", specialite: "Général" }
  ] },
  { abr: "″", symbole: true, sens: [{ nom: "Seconde", type: "Général", specialite: "Général" }] },
  { abr: ">", symbole: true, sens: [{ nom: "Supérieur à", type: "Général", specialite: "Général", appele: "plus grand que" }] },
  { abr: "<", symbole: true, sens: [{ nom: "Inférieur à", type: "Général", specialite: "Général", appele: "plus petit que" }] },
  { abr: "≤", symbole: true, sens: [{ nom: "Inférieur ou égal", type: "Général", specialite: "Général" }] },
  { abr: "∞", symbole: true, sens: [{ nom: "Infini", type: "Général", specialite: "Général" }] },
  { abr: "ꓕ", symbole: true, sens: [{ nom: "Perpendiculaire", type: "Général", specialite: "Général" }] },
  { abr: "°", symbole: true, sens: [{ nom: "Degré", type: "Général", specialite: "Général" }] },
  { abr: "½", symbole: true, sens: [{ nom: "Hémi", type: "Général", specialite: "Général" }] },
  { abr: "Ɵ", symbole: true, sens: [{ nom: "Négatif", type: "Général", specialite: "Général" }] },
  { abr: "(a", symbole: true, sens: [
    { nom: "Jusqu'à", type: "Général", specialite: "Général" },
    { nom: "Environ", type: "Général", specialite: "Général" }
  ] },
  { abr: "#", symbole: true, sens: [{ nom: "Fracture", type: "Diagnostic", specialite: "Orthopédie" }] },
  { abr: "µµ", symbole: true, sens: [{ nom: "Micromicron", type: "Général", specialite: "Général" }] },
  { abr: "XY-Y", symbole: true, sens: [
    { nom: "Homme", type: "Général", specialite: "Général" },
    { nom: "Hétérochromosome mâle", type: "Général", specialite: "Génétique" }
  ] },
  { abr: "XX-X", symbole: true, sens: [
    { nom: "Femme", type: "Général", specialite: "Général" },
    { nom: "Hétérochromosome femelle", type: "Général", specialite: "Génétique" }
  ] },
  { abr: "®", symbole: true, sens: [{ nom: "Marque déposée", type: "Général", specialite: "Général" }] }
];


/* ===== 04 — CHOIX DES DEUX MENUS ===== */

/* « Général » reste en premier, juste sous « Toutes » ; les autres sont en ordre alphabétique */
const SPECIALITES = [
  "Général",
  "Anesthésie", "Cardiologie", "CCVT", "CEGDC", "Dermatologie", "Endocrinologie", "Gastrologie",
  "Génétique", "Gériatrie", "Gynécologie", "Hémato-Onco", "Immuno-Allergie", "Med Interne", "Microbio-Infectiologie",
  "Néphrologie", "Neurochirurgie", "Neurologie", "Ophtalmologie", "ORL", "Orthopédie",
  "Pédiatrie", "Physiatrie", "Plastie", "Pneumologie", "Psychiatrie", "Rhumatologie", "Urologie"
];

const TYPES = ["Administratif", "Anatomie", "Diagnostic", "Examen", "Général", "Intervention", "Labos", "Médication"];
