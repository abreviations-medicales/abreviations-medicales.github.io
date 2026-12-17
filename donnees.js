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
    { nom: "Antérieur", texte: "Situé vers l'avant du corps.", type: "Général", specialite: "Général", anglais: "Anterior", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ant%C3%A9rieur" },
    { nom: "Albumine", texte: "Principale protéine du sang, fabriquée par le foie.", type: "Labos", specialite: "Med Interne", anglais: "Albumin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=albumine" },
    { nom: "Ampère", texte: "Unité de mesure du courant électrique.", type: "Général", specialite: "Général", anglais: "Ampere (A)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amp%C3%A8re" }
  ] },
  { abr: "A-", sens: [
    { nom: "Anorexie", texte: "Perte de l'appétit.", type: "Diagnostic", specialite: "Général", anglais: "Anorexia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anorexie" }
  ] },
  { abr: "AAPA", aussi: ["A.A.P.A."], sens: [
    { nom: "Approche Adaptée à la Personne Âgée", texte: "Façon de soigner une personne âgée à l'hôpital pour qu'elle garde son autonomie.", type: "Général", specialite: "Gériatrie", verifie: true }
  ] },
  { abr: "A+C", aussi: ["A.&C."], sens: [
    { nom: "Analyse et Culture d'urine", texte: "Examen de l'urine, surtout pour rechercher une infection.", type: "Labos", specialite: "Urologie", anglais: "Urinalysis and Culture", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=examen%20cytobact%C3%A9riologique%20des%20urines" }
  ] },
  { abr: "AA", aussi: ["A.A."], sens: [
    { nom: "Acide Aminé", texte: "Petite molécule qui sert à former les protéines.", type: "Labos", specialite: "Med Interne", anglais: "Amino Acid (AA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20amin%C3%A9" },
    { nom: "Adénoïdectomie et Amygdalectomie", texte: "Opération qui enlève les végétations adénoïdes et les amygdales.", type: "Intervention", specialite: "ORL", anglais: "Tonsillectomy and Adenoidectomy (T&A)", appelee: "adéno-amygdalectomie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9no%C3%AFdectomie" },
    { nom: "Amplitude Articulaire", texte: "Étendue du mouvement possible dans une articulation.", type: "Général", specialite: "Physiatrie", anglais: "Range of Motion (ROM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amplitude" },
    { nom: "Alcooliques Anonymes", texte: "Groupe d'entraide pour les personnes qui veulent arrêter de boire de l'alcool.", type: "Général", specialite: "Psychiatrie", anglais: "Alcoholics Anonymous (AA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alcooliques%20anonymes" },
    { nom: "Allaitement Artificiel", texte: "Alimentation du bébé avec une préparation pour nourrissons plutôt qu'avec le lait maternel.", type: "Général", specialite: "Pédiatrie", anglais: "Formula Feeding", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=allaitement%20artificiel" },
    { nom: "Antigène Australia", texte: "Ancien nom d'une protéine du virus de l'hépatite B, recherchée dans le sang.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Hepatitis B Surface Antigen (HBsAg)", appele: "antigène HBs", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antig%C3%A8ne%20Australia" },
    { nom: "Appendicite Aiguë", texte: "Inflammation soudaine de l'appendice, qui demande souvent une opération.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Acute Appendicitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=appendicite%20aig%C3%BCe" },
    { nom: "Air Ambiant", texte: "Air normal de la pièce : la personne respire sans oxygène ajouté.", type: "Général", specialite: "Pneumologie", anglais: "Room Air (RA)", verifie: true }
  ] },
  { abr: "AAA", aussi: ["A.A.A."], sens: [
    { nom: "Amplitude Articulaire Active", texte: "Mouvement d'une articulation que la personne fait elle-même, sans aide.", type: "Général", specialite: "Physiatrie", anglais: "Active Range of Motion (AROM)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/sujets-particuliers/r%C3%A9%C3%A9ducation/kin%C3%A9sith%C3%A9rapie" },
    { nom: "Anévrisme de l'Aorte Abdominale", texte: "Dilatation anormale de l'aorte, dans l'abdomen.", type: "Diagnostic", specialite: "CCVT", anglais: "Abdominal Aortic Aneurysm (AAA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9vrysme%20de%20l%27aorte%20abdominale" }
  ] },
  { abr: "AAAA", aussi: ["A.A.A.A."], sens: [
    { nom: "Anémie, Amaigrissement, Asthénie, Anorexie", texte: "Quatre signes notés ensemble : manque de globules rouges, perte de poids, grande fatigue et perte d'appétit.", type: "Diagnostic", specialite: "Med Interne", verifie: true }
  ] },
  { abr: "AAN", aussi: ["A.A.N."], sens: [
    { nom: "Anticorps AntiNucléaire", texte: "Anticorps dirigé contre le noyau des cellules, recherché surtout dans les maladies auto-immunes.", type: "Labos", specialite: "Rhumatologie", anglais: "Antinuclear Antibody (ANA)", verifie: true, source: "https://medlineplus.gov/lab-tests/ana-antinuclear-antibody-test/" }
  ] },
  { abr: "AAP", aussi: ["A.A.P."], sens: [
    { nom: "Amplitude Articulaire Passive", texte: "Mouvement d'une articulation fait par quelqu'un d'autre, sans effort de la personne.", type: "Général", specialite: "Physiatrie", anglais: "Passive Range of Motion (PROM)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/sujets-particuliers/r%C3%A9%C3%A9ducation/kin%C3%A9sith%C3%A9rapie" }
  ] },
  { abr: "AAS", aussi: ["A.A.S."], sens: [
    { nom: "Acide AcétylSalicylique", texte: "Aspirine : médicament contre la douleur et la fièvre, qui empêche aussi la formation de caillots.", type: "Médication", specialite: "Cardiologie", anglais: "Acetylsalicylic Acid (ASA)", appele: "aspirine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20ac%C3%A9tylsalicylique" }
  ] },
  { abr: "AAT", aussi: ["A.A.T."], sens: [
    { nom: "Anévrisme de l'Aorte Thoracique", texte: "Dilatation anormale de l'aorte, dans le thorax.", type: "Diagnostic", specialite: "CCVT", anglais: "Thoracic Aortic Aneurysm (TAA)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/maladies-de-l-aorte-et-de-ses-branches/an%C3%A9vrismes-de-l-aorte-thoracique" }
  ] },
  { abr: "AB", aussi: ["A.B."], sens: [
    { nom: "Avant-Bras", texte: "Partie du membre supérieur située entre le coude et le poignet.", type: "Anatomie", specialite: "Orthopédie", anglais: "Forearm", verifie: true, source: "https://www.larousse.fr/encyclopedie/medical/avant-bras/11455" },
    { nom: "AntiBiotique", texte: "Médicament qui tue les bactéries ou les empêche de se multiplier.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Antibiotic", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antibiotique" }
  ] },
  { abr: "AC", aussi: ["A.C."], sens: [
    { nom: "AortoCoronarien", texte: "Qui va de l'aorte aux artères du cœur. Se dit surtout d'un pontage.", type: "Général", specialite: "CCVT", anglais: "Aortocoronary", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pontage%20coronarien" },
    { nom: "Acromio-Claviculaire", texte: "Qui concerne l'articulation entre l'omoplate et la clavicule, au bout de l'épaule.", type: "Anatomie", specialite: "Orthopédie", anglais: "Acromioclavicular (AC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=articulation%20acromioclaviculaire" },
    { nom: "Avant les Repas", texte: "Du latin « ante cibum ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Before Meals", verifie: true }
  ] },
  { abr: "Ac", aussi: ["AC", "A.C."], sens: [
    { nom: "AntiCorps", texte: "Protéine fabriquée par le corps pour combattre une substance étrangère, comme un microbe.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Antibody (Ab)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anticorps" }
  ] },
  { abr: "ACA", aussi: ["A.C.A."], sens: [
    { nom: "AntiCArdiolipine", texte: "Anticorps associé à un risque plus élevé de caillots.", type: "Labos", specialite: "Rhumatologie", anglais: "Anticardiolipin Antibody (ACA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anticorps%20anticardiolipine" },
    { nom: "Artère Cérébrale Antérieure", texte: "Artère qui irrigue surtout l'avant et le milieu du cerveau.", type: "Anatomie", specialite: "Neurologie", anglais: "Anterior Cerebral Artery (ACA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20c%C3%A9r%C3%A9brale%20ant%C3%A9rieure" }
  ] },
  { abr: "ACC", sens: [
    { nom: "Cortex Cingulaire Antérieur", texte: "Région du cerveau liée notamment à l'attention et aux émotions.", type: "Anatomie", specialite: "Neurologie", anglais: "Anterior Cingulate Cortex (ACC)", verifie: true },
    { nom: "Arrêt CardioCirculatoire", texte: "Arrêt du cœur et de la circulation du sang.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Cardiac Arrest", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=arr%C3%AAt%20cardiaque" }
  ] },
  { abr: "ACCU", sens: [
    { nom: "Accueil", texte: "Endroit ou service qui reçoit et oriente les personnes à leur arrivée.", type: "Administratif", specialite: "Général", anglais: "Reception", verifie: true }
  ] },
  { abr: "ACD", aussi: ["A.C.D."], sens: [
    { nom: "AcidoCétose Diabétique", texte: "Complication grave du diabète, avec une accumulation d'acides dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetic Ketoacidosis (DKA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acidoc%C3%A9tose%20diab%C3%A9tique" },
    { nom: "Artère Coronaire Droite", texte: "Artère qui nourrit surtout le côté droit du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Right Coronary Artery (RCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20coronaire%20droite" },
    { nom: "Acide Citrate Dextrose", texte: "Mélange ajouté au sang prélevé pour l'empêcher de coaguler.", type: "Labos", specialite: "Hémato-Onco", anglais: "Acid Citrate Dextrose (ACD)", verifie: true, source: "https://www.clsa-elcv.ca/wp-content/uploads/2024/01/SOP_BCP_0003_v5.0_2018Apr09_Fr.pdf" },
    { nom: "Angle Colique Droit", texte: "Courbe du gros intestin située sous le foie, du côté droit.", type: "Anatomie", specialite: "Gastrologie", anglais: "Hepatic Flexure", appele: "angle hépatique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angle%20colique%20droit" }
  ] },
  { abr: "ACE", aussi: ["A.C.E."], sens: [
    { nom: "Antigène CarcinoEmbryonnaire", texte: "Protéine mesurée dans le sang, surtout pour suivre certains cancers, comme le cancer colorectal.", type: "Labos", specialite: "Hémato-Onco", anglais: "Carcinoembryonic Antigen (CEA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antig%C3%A8ne%20carcinoembryonnaire" },
    { nom: "Arrière-Cavité des Épiploons", texte: "Espace situé derrière l'estomac et devant le pancréas.", type: "Anatomie", specialite: "Gastrologie", appelee: "bourse omentale", anglais: "Lesser Sac", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bourse%20omentale" },
    { nom: "Artère Carotide Externe", texte: "Branche de la carotide commune qui irrigue surtout le visage et le cou.", type: "Anatomie", specialite: "CCVT", anglais: "External Carotid Artery (ECA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20carotide%20externe" }
  ] },
  { abr: "ACFA", sens: [
    { nom: "Arythmie Complète par Fibrillation Atriale", texte: "Battements irréguliers du cœur, causés par une activité désordonnée des oreillettes.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrial Fibrillation (AF)", appelee: "fibrillation auriculaire (FA)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/troubles-du-rythme-cardiaque/fibrillation-atriale-et-flutter-atrial" }
  ] },
  { abr: "ACG", aussi: ["A.C.G."], sens: [
    { nom: "Artère Coronaire Gauche", texte: "Artère qui nourrit surtout le côté gauche du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Coronary Artery (LCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20coronaire%20gauche" }
  ] },
  { abr: "AChE", aussi: ["A.Ch.E."], sens: [
    { nom: "AcétylCholinEstérase", texte: "Enzyme qui dégrade l'acétylcholine, un messager du système nerveux.", type: "Labos", specialite: "Neurologie", anglais: "Acetylcholinesterase (AChE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ac%C3%A9tylcholinest%C3%A9rase" }
  ] },
  { abr: "ACI", aussi: ["A.C.I."], sens: [
    { nom: "Artère Carotide Interne", texte: "Artère du cou qui amène le sang vers le cerveau et l'œil.", type: "Anatomie", specialite: "CCVT", anglais: "Internal Carotid Artery (ICA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20carotide%20interne" }
  ] },
  { abr: "ACIR", aussi: ["A.C.I.R."], sens: [
    { nom: "AntiCoagulant CIRculant", texte: "Substance du sang qui perturbe les tests de coagulation.", type: "Labos", specialite: "Hémato-Onco", anglais: "Circulating Anticoagulant", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anticoagulant%20circulant" }
  ] },
  { abr: "ACM", aussi: ["A.C.M."], sens: [
    { nom: "Artère Cérébrale Moyenne", texte: "Artère qui irrigue une grande partie du côté du cerveau.", type: "Anatomie", specialite: "Neurologie", anglais: "Middle Cerebral Artery (MCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20c%C3%A9r%C3%A9brale%20moyenne" },
    { nom: "Analgésie Contrôlée par le Malade", texte: "Pompe qui permet à la personne de se donner elle-même de petites doses contre la douleur, avec une limite de sécurité.", type: "Médication", specialite: "Anesthésie", anglais: "Patient-Controlled Analgesia (PCA)", appelee: "analgésie contrôlée par le patient (ACP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=analg%C3%A9sie%20dirig%C3%A9e%20par%20le%20patient" }
  ] },
  { abr: "ACO", aussi: ["A.C.O."], sens: [
    { nom: "AntiCoagulation par voie Orale", texte: "Traitement pris par la bouche qui réduit la formation de caillots.", type: "Médication", specialite: "Hémato-Onco", anglais: "Oral Anticoagulation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anticoagulant" }
  ] },
  { abr: "ACOMI", sens: [
    { nom: "Artériopathie Chronique Oblitérante des Membres Inférieurs", texte: "Rétrécissement des artères des jambes, qui diminue la circulation du sang.", type: "Diagnostic", specialite: "CCVT", anglais: "Peripheral Arterial Occlusive Disease (PAOD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A9riopathie%20occlusive%20des%20membres%20inf%C3%A9rieurs" }
  ] },
  { abr: "ACP", aussi: ["A.C.P."], sens: [
    { nom: "Artère Ciliaire Postérieure", texte: "Artère qui irrigue une partie de l'œil.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Posterior Ciliary Artery (PCA)", verifie: true, source: "https://www.kenhub.com/fr/library/anatomie/choroid-fr" },
    { nom: "Artère Cérébrale Postérieure", texte: "Artère qui irrigue surtout l'arrière du cerveau, dont la zone de la vision.", type: "Anatomie", specialite: "Neurologie", anglais: "Posterior Cerebral Artery (PCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20c%C3%A9r%C3%A9brale%20post%C3%A9rieure" },
    { nom: "Analgésie Contrôlée par le Patient", texte: "Pompe qui permet à la personne de se donner elle-même de petites doses contre la douleur, avec une limite de sécurité.", type: "Médication", specialite: "Anesthésie", anglais: "Patient-Controlled Analgesia (PCA)", appelee: "analgésie contrôlée par le malade (ACM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=analg%C3%A9sie%20dirig%C3%A9e%20par%20le%20patient" }
  ] },
  { abr: "ACPA", sens: [
    { nom: "Anticorps Dirigés contre les Protéines Citrullinées", texte: "Anticorps souvent associés à la polyarthrite rhumatoïde.", type: "Labos", specialite: "Rhumatologie", anglais: "Anti-Citrullinated Protein Antibodies (ACPA)", verifie: true, source: "https://medlineplus.gov/lab-tests/ccp-antibody-test/" }
  ] },
  { abr: "ACPD", aussi: ["A.C.P.D."], sens: [
    { nom: "Artère Carotide Primitive Droite", texte: "Grosse artère du cou qui amène le sang vers la tête, du côté droit.", type: "Anatomie", specialite: "CCVT", appelee: "carotide commune droite", anglais: "Right Common Carotid Artery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20carotide%20commune" }
  ] },
  { abr: "ACPG", aussi: ["A.C.P.G."], sens: [
    { nom: "Artère Carotide Primitive Gauche", texte: "Grosse artère du cou qui amène le sang vers la tête, du côté gauche.", type: "Anatomie", specialite: "CCVT", appelee: "carotide commune gauche", anglais: "Left Common Carotid Artery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20carotide%20commune" }
  ] },
  { abr: "ACR", aussi: ["A.C.R."], sens: [
    { nom: "Anévrisme Cérébral Rupturé", texte: "Poche formée sur une artère du cerveau qui s'est déchirée et qui saigne. C'est une urgence.", type: "Diagnostic", specialite: "Neurochirurgie", anglais: "Ruptured Cerebral Aneurysm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9vrysme%20art%C3%A9riel%20intracr%C3%A2nien" },
    { nom: "Arrêt CardioRespiratoire", texte: "Arrêt du cœur et de la respiration. Il faut commencer la réanimation immédiatement.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Cardiopulmonary Arrest", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=arr%C3%AAt%20cardiaque" },
    { nom: "Artère Centrale de la Rétine", texte: "Petite artère qui nourrit la rétine, au fond de l'œil.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Central Retinal Artery (CRA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20centrale%20de%20la%20r%C3%A9tine" },
    { nom: "Rapport Albumine/Créatinine", texte: "Analyse d'urine qui aide à détecter une atteinte des reins, surtout chez les personnes diabétiques.", type: "Labos", specialite: "Néphrologie", anglais: "Albumin-to-Creatinine Ratio (ACR)", appele: "RAC", verifie: true, source: "https://medlineplus.gov/lab-tests/microalbumin-creatinine-ratio/" }
  ] },
  { abr: "ACTH", sens: [
    { nom: "Hormone Corticotrope", texte: "Hormone de l'hypophyse qui stimule les glandes surrénales.", type: "Labos", specialite: "Endocrinologie", anglais: "Adrenocorticotropic Hormone (ACTH)", appelee: "hormone adrénocorticotrope", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20adr%C3%A9nocorticotrope" }
  ] },
  { abr: "ACTP", aussi: ["A.C.T.P."], sens: [
    { nom: "Angioplastie Coronarienne Transluminale Percutanée", texte: "Intervention qui débouche une artère du cœur, souvent à l'aide d'un ballonnet.", type: "Intervention", specialite: "Cardiologie", appelee: "angioplastie coronaire transluminale percutanée", anglais: "Percutaneous Transluminal Coronary Angioplasty (PTCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angioplastie%20coronaire" }
  ] },
  { abr: "ACV", aussi: ["A.C.V."], sens: [
    { nom: "Accident CérébroVasculaire", texte: "Atteinte soudaine du cerveau, causée par un vaisseau bouché ou rompu.", type: "Diagnostic", specialite: "Neurologie", anglais: "Stroke", appele: "AVC", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accident%20vasculaire%20c%C3%A9r%C3%A9bral" }
  ] },
  { abr: "AD", aussi: ["A.D."], sens: [
    { nom: "Adjoint à la Direction", texte: "Personne qui seconde une direction dans la gestion d'un service.", type: "Administratif", specialite: "Général", verifie: true },
    { nom: "Annexes", texte: "Les ovaires et les trompes, de chaque côté de l'utérus. L'abréviation vient de « adnexa ».", type: "Anatomie", specialite: "Gynécologie", anglais: "Adnexa", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=annexe" },
    { nom: "AntiDépresseur", texte: "Médicament utilisé surtout pour traiter la dépression et l'anxiété.", type: "Médication", specialite: "Psychiatrie", anglais: "Antidepressant", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antid%C3%A9presseur" },
    { nom: "Autosomique Dominant", texte: "Se dit d'une maladie génétique qui peut apparaître même si un seul des deux parents transmet le gène.", type: "Général", specialite: "Génétique", anglais: "Autosomal Dominant (AD)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/sujets-particuliers/g%C3%A9n%C3%A9tique/transmission-des-maladies-monog%C3%A9niques" }
  ] },
  { abr: "ad", sens: [
    { nom: "Jusqu'à", texte: "Indique une limite, comme une dose ou une durée à ne pas dépasser.", type: "Général", specialite: "Général", anglais: "Up to", verifie: true }
  ] },
  { abr: "ADH", sens: [
    { nom: "Hormone AntiDiurétique", texte: "Hormone qui aide les reins à garder l'eau dans le corps.", type: "Labos", specialite: "Endocrinologie", anglais: "Antidiuretic Hormone (ADH)", appelee: "vasopressine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20antidiur%C3%A9tique" }
  ] },
  { abr: "ADK", sens: [
    { nom: "Adénocarcinome", texte: "Cancer qui se développe à partir d'un tissu glandulaire.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Adenocarcinoma", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9nocarcinome" }
  ] },
  { abr: "ADM", sens: [
    { nom: "Administratif", texte: "Qui concerne la gestion plutôt que les soins.", type: "Administratif", specialite: "Général", appele: "administration", anglais: "Administrative", verifie: true }
  ] },
  { abr: "ADN", sens: [
    { nom: "Acide DésoxyriboNucléique", texte: "Longue molécule qui contient l'information génétique, dans les cellules.", type: "Labos", specialite: "Génétique", anglais: "Deoxyribonucleic Acid (DNA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20d%C3%A9soxyribonucl%C3%A9ique" }
  ] },
  { abr: "ADP", sens: [
    { nom: "ADénoPathie", texte: "Ganglion plus gros que la normale.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Lymphadenopathy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9nopathie" },
    { nom: "Adénosine DiPhosphate", texte: "Molécule liée à l'énergie des cellules et à l'action des plaquettes du sang.", type: "Labos", specialite: "Hémato-Onco", anglais: "Adenosine Diphosphate (ADP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9nosine%20diphosphate" },
    { nom: "Accès Douloureux Paroxystique", texte: "Douleur forte et soudaine, qui perce malgré un traitement régulier contre la douleur.", type: "Diagnostic", specialite: "Général", anglais: "Breakthrough Pain", appele: "accès douloureux transitoire", verifie: true, source: "https://has-sante.fr/upload/docs/application/pdf/2014-07/fbum_adp_maj_juillet2014.pdf" }
  ] },
  { abr: "AE", aussi: ["A.E."], sens: [
    { nom: "Alimentation Entérale", texte: "Alimentation liquide donnée par une sonde, dans l'estomac ou l'intestin.", type: "Intervention", specialite: "Gastrologie", anglais: "Enteral Nutrition (EN)", appelee: "nutrition entérale, gavage", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alimentation%20ent%C3%A9rale" },
    { nom: "Angor d'Effort", texte: "Douleur à la poitrine qui apparaît à l'effort et se calme au repos.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Exertional Angina", appele: "angine de poitrine à l'effort (APE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angor%20d%27effort" }
  ] },
  { abr: "AEG", aussi: ["A.E.G."], sens: [
    { nom: "Altération de l'État Général", texte: "Fatigue, perte d'appétit et perte de poids qui surviennent ensemble.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.sfmu.org/upload/70_formation/02_eformation/02_congres/Urgences/urgences2014/donnees/pdf/102.pdf" }
  ] },
  { abr: "AF", aussi: ["A.F."], sens: [
    { nom: "Antécédents Familiaux", texte: "Maladies présentes dans la famille de la personne.", type: "Général", specialite: "Général", anglais: "Family History (FH)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" }
  ] },
  { abr: "AG", aussi: ["A.G."], sens: [
    { nom: "Acide Gras", texte: "Élément de base des graisses.", type: "Labos", specialite: "Med Interne", anglais: "Fatty Acid", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20gras" },
    { nom: "Anesthésie Générale", texte: "Sommeil profond provoqué par des médicaments, pour ne rien sentir pendant une opération.", type: "Intervention", specialite: "Anesthésie", anglais: "General Anesthesia (GA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie" }
  ] },
  { abr: "Ag", aussi: ["AG", "A.G."], sens: [
    { nom: "AntiGène", texte: "Substance que le système de défense du corps reconnaît et contre laquelle il peut réagir.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Antigen (Ag)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antig%C3%A8ne" }
  ] },
  { abr: "Ag HB", sens: [
    { nom: "AntiGène de l'Hépatite B", texte: "Protéine du virus de l'hépatite B, recherchée dans le sang pour savoir si la personne est infectée.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Hepatitis B Antigen", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antig%C3%A8ne%20Australia" }
  ] },
  { abr: "AGL", aussi: ["A.G.L."], sens: [
    { nom: "Acide Gras Libre", texte: "Acide gras qui circule dans le sang et sert de source d'énergie.", type: "Labos", specialite: "Endocrinologie", anglais: "Free Fatty Acid (FFA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20gras" }
  ] },
  { abr: "AH", aussi: ["A.H."], sens: [
    { nom: "Antécédents Héréditaires", texte: "Maladies de la famille qui peuvent se transmettre par les gènes.", type: "Général", specialite: "Génétique", anglais: "Hereditary History", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" },
    { nom: "Avant-Hier", texte: "Le jour avant hier.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "AH50", sens: [
    { nom: "Activité Hémolytique du Complément, Voie Alterne", texte: "Prise de sang qui vérifie une partie du système de défense, appelée le complément.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Alternative Pathway Hemolytic Activity (AH50)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=voie%20alterne%20d%27activation%20du%20compl%C3%A9ment" }
  ] },
  { abr: "AHA", aussi: ["A.H.A."], sens: [
    { nom: "Anémie Hémolytique Auto-immune", texte: "Manque de globules rouges, parce que le corps les détruit avec ses propres anticorps.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Autoimmune Hemolytic Anemia (AIHA)", appelee: "AHAI", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9mie%20h%C3%A9molytique%20autoimmune" }
  ] },
  { abr: "AIDS", aussi: ["A.I.D.S."], sens: [
    { nom: "Acquired ImmunoDeficiency Syndrome", texte: "Nom anglais du sida, le stade avancé de l'infection par le VIH.", type: "Diagnostic", specialite: "Microbio-Infectiologie", langue: "Anglais", appele: "sida (syndrome d'immunodéficience acquise)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sida" }
  ] },
  { abr: "AINS", aussi: ["A.I.N.S."], sens: [
    { nom: "Anti-Inflammatoire Non Stéroïdien", texte: "Médicament contre la douleur, la fièvre et l'inflammation, comme l'ibuprofène.", type: "Médication", specialite: "Rhumatologie", anglais: "Nonsteroidal Anti-Inflammatory Drug (NSAID)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antiinflammatoire" }
  ] },
  { abr: "AIT", sens: [
    { nom: "Accident Ischémique Transitoire", texte: "Manque de sang passager au cerveau, dont les signes disparaissent. C'est un avertissement : il faut consulter d'urgence.", type: "Diagnostic", specialite: "Neurologie", anglais: "Transient Ischemic Attack (TIA)", appele: "mini-AVC", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/accident-vasculaire-c%C3%A9r%C3%A9bral/accidents-isch%C3%A9miques-transitoires" }
  ] },
  { abr: "AIV", aussi: ["A.I.V."], sens: [
    { nom: "Artère InterVentriculaire antérieure", texte: "Branche de l'artère coronaire gauche qui nourrit l'avant du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Anterior Descending Artery (LAD)", appelee: "IVA", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20interventriculaire%20ant%C3%A9rieure" }
  ] },
  { abr: "AL", aussi: ["A.L."], sens: [
    { nom: "Anesthésie Locale", texte: "Médicament qui gèle une petite partie du corps, sans endormir la personne.", type: "Intervention", specialite: "Anesthésie", anglais: "Local Anesthesia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie%20locale" }
  ] },
  { abr: "ALT", sens: [
    { nom: "ALanine aminoTransférase", texte: "Enzyme du foie. Un taux élevé dans le sang peut indiquer que le foie est abîmé.", type: "Labos", specialite: "Gastrologie", anglais: "Alanine Aminotransferase (ALT)", appelee: "ALAT, SGPT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alanine%20aminotransf%C3%A9rase" }
  ] },
  { abr: "AM", aussi: ["A.M."], sens: [
    { nom: "Allaitement Maternel", texte: "Alimentation du bébé avec le lait de sa mère.", type: "Général", specialite: "Pédiatrie", anglais: "Breastfeeding", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=allaitement%20maternel" },
    { nom: "Anorexie Mentale", texte: "Trouble alimentaire où la personne se prive de manger, par peur intense de prendre du poids.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Anorexia Nervosa", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anorexie%20mentale" },
    { nom: "Avant-Midi", texte: "Période entre le matin et midi.", type: "Général", specialite: "Général", anglais: "Morning (AM)", verifie: true }
  ] },
  { abr: "AMC", aussi: ["A.M.C."], sens: [
    { nom: "Association Médicale Canadienne", texte: "Association nationale qui représente les médecins du Canada.", type: "Administratif", specialite: "Général", anglais: "Canadian Medical Association (CMA)", verifie: true, source: "https://www.cma.ca/fr" }
  ] },
  { abr: "AMI", aussi: ["A.M.I."], sens: [
    { nom: "Artère Mésentérique Inférieure", texte: "Branche de l'aorte qui nourrit la dernière partie du gros intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Inferior Mesenteric Artery (IMA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20m%C3%A9sent%C3%A9rique" }
  ] },
  { abr: "AMS", aussi: ["A.M.S."], sens: [
    { nom: "Artère Mésentérique Supérieure", texte: "Branche de l'aorte qui nourrit l'intestin grêle et une partie du gros intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Superior Mesenteric Artery (SMA)", verifie: true, source: "https://teachmeanatomy.info/fr/abdomen/vascularisation/arteres/mesenterique-superieur/" },
    { nom: "Atrophie MultiSystématisée", texte: "Maladie rare du cerveau qui touche les mouvements, l'équilibre et des fonctions automatiques, comme la pression artérielle.", type: "Diagnostic", specialite: "Neurologie", anglais: "Multiple System Atrophy (MSA)", appelee: "atrophie multisystémique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=atrophie%20multisyst%C3%A9matis%C3%A9e" }
  ] },
  { abr: "AN", aussi: ["An."], sens: [
    { nom: "ANormal", texte: "Différent de ce qui est attendu.", type: "Général", specialite: "Général", anglais: "Abnormal", verifie: true }
  ] },
  { abr: "Anest.", sens: [
    { nom: "Anesthésie", texte: "Perte de la sensibilité, provoquée par des médicaments pour faire une intervention sans douleur.", type: "Intervention", specialite: "Anesthésie", anglais: "Anesthesia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie" }
  ] },
  { abr: "ANR", sens: [
    { nom: "Apports Nutritionnels Recommandés", texte: "Quantités de vitamines, de minéraux et d'autres nutriments conseillées chaque jour.", type: "Général", specialite: "Med Interne", anglais: "Recommended Dietary Allowance (RDA)", verifie: true, source: "https://www.canada.ca/fr/sante-canada/services/aliments-nutrition/saine-alimentation/apports-nutritionnels-reference/questions-reponses.html" }
  ] },
  { abr: "ANSOT", aussi: ["A.N.S.O.T."], sens: [
    { nom: "Anomalie Non Spécifique de l'Onde T", texte: "Changement sur l'électrocardiogramme qui ne permet pas, à lui seul, de trouver une cause précise.", type: "Examen", specialite: "Cardiologie", anglais: "Nonspecific T-Wave Abnormality", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=onde%20T" }
  ] },
  { abr: "ANSSST", aussi: ["A.N.S.S.S.T."], sens: [
    { nom: "Anomalie Non Spécifique du Segment ST", texte: "Changement sur l'électrocardiogramme qui ne permet pas, à lui seul, de trouver une cause précise.", type: "Examen", specialite: "Cardiologie", anglais: "Nonspecific ST-Segment Abnormality", verifie: true, source: "https://www.msdmanuals.com/fr/professional/troubles-cardiovasculaires/tests-et-proc%C3%A9dures-cardiovasculaires/%C3%A9lectrocardiographie" }
  ] },
  { abr: "Ant.", sens: [
    { nom: "Antécédent", texte: "Maladie, opération ou problème de santé que la personne a déjà eu.", type: "Général", specialite: "Général", anglais: "Medical History", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" },
    { nom: "Antérieur", texte: "Situé vers l'avant du corps.", type: "Général", specialite: "Général", anglais: "Anterior", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ant%C3%A9rieur" }
  ] },
  { abr: "Ant. hér.", sens: [
    { nom: "Antécédents Héréditaires", texte: "Maladies de la famille qui peuvent se transmettre par les gènes.", type: "Général", specialite: "Génétique", anglais: "Hereditary History", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" }
  ] },
  { abr: "Ant. pers.", sens: [
    { nom: "Antécédents Personnels", texte: "Maladies, opérations et problèmes de santé que la personne elle-même a déjà eus.", type: "Général", specialite: "Général", anglais: "Past Medical History (PMH)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" }
  ] },
  { abr: "Ant. soc.", sens: [
    { nom: "Antécédents Sociaux", texte: "Renseignements sur le mode de vie : travail, logement, tabac, alcool.", type: "Général", specialite: "Général", anglais: "Social History (SH)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/diagnostic-et-proc%C3%A9dures-pour-les-maladies-pulmonaires/ant%C3%A9c%C3%A9dents-m%C3%A9dicaux-et-examen-clinique-pour-les-maladies-pulmonaires" }
  ] },
  { abr: "AO", aussi: ["A.o."], sens: [
    { nom: "AOrte", texte: "Plus grosse artère du corps, qui part du cœur.", type: "Anatomie", specialite: "CCVT", anglais: "Aorta (Ao)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aorte" }
  ] },
  { abr: "AOS", sens: [
    { nom: "Apnée Obstructive du Sommeil", texte: "Arrêts répétés de la respiration pendant le sommeil, parce que la gorge se ferme.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Obstructive Sleep Apnea (OSA)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/apn%C3%A9e-du-sommeil/apn%C3%A9e-du-sommeil" }
  ] },
  { abr: "AP", aussi: ["A.P."], sens: [
    { nom: "Alimentation Parentérale", texte: "Alimentation donnée directement dans une veine.", type: "Intervention", specialite: "Med Interne", anglais: "Parenteral Nutrition (PN)", appelee: "nutrition parentérale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nutrition%20parent%C3%A9rale" },
    { nom: "Angine de Poitrine", texte: "Douleur à la poitrine, parce que le cœur manque d'oxygène.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Angina Pectoris", appelee: "angor", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angine%20de%20poitrine" },
    { nom: "AntéroPostérieur", texte: "De l'avant vers l'arrière. Se dit souvent d'une radiographie.", type: "Général", specialite: "Général", anglais: "Anteroposterior (AP)", verifie: true },
    { nom: "Abdomino-Pelvien", texte: "Qui concerne le ventre et le bassin.", type: "Anatomie", specialite: "Général", anglais: "Abdominopelvic", verifie: true, source: "https://www.elsan.care/fr/pathologie-et-traitement/maladie-digestive/scanner-abdomino-pelvien-definition-deroulement-suites" },
    { nom: "AntiPsychotique", texte: "Médicament utilisé surtout contre les hallucinations et les idées délirantes.", type: "Médication", specialite: "Psychiatrie", anglais: "Antipsychotic", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antipsychotique" },
    { nom: "Artère Pulmonaire", texte: "Artère qui amène le sang du cœur vers les poumons.", type: "Anatomie", specialite: "Pneumologie", anglais: "Pulmonary Artery (PA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tronc%20pulmonaire" }
  ] },
  { abr: "APC", aussi: ["A.P.C."], sens: [
    { nom: "Anastomose PortoCave", texte: "Opération qui relie deux grosses veines du ventre, pour faire baisser la pression dans la veine porte, qui amène le sang au foie.", type: "Intervention", specialite: "Gastrologie", anglais: "Portacaval Shunt", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anastomose%20portocave" },
    { nom: "Angle Ponto-Cérébelleux", texte: "Espace situé à la base du crâne, près du cervelet et du nerf de l'audition.", type: "Anatomie", specialite: "Neurochirurgie", anglais: "Cerebellopontine Angle (CPA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angle%20pontoc%C3%A9r%C3%A9belleux" }
  ] },
  { abr: "APD", aussi: ["A.P.D."], sens: [
    { nom: "Artère Pulmonaire Droite", texte: "Artère qui amène le sang du cœur au poumon droit.", type: "Anatomie", specialite: "Pneumologie", anglais: "Right Pulmonary Artery (RPA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tronc%20pulmonaire" },
    { nom: "Analgésie ou Anesthésie PériDurale", texte: "Médicament injecté dans le bas du dos pour soulager la douleur ou geler le bas du corps, souvent pendant un accouchement.", type: "Intervention", specialite: "Anesthésie", anglais: "Epidural", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie%20p%C3%A9ridurale" }
  ] },
  { abr: "APE", aussi: ["A.P.E."], sens: [
    { nom: "Angine de Poitrine à l'Effort", texte: "Douleur à la poitrine qui apparaît à l'effort et se calme au repos.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Exertional Angina", appelee: "angor d'effort (AE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angor%20d%27effort" }
  ] },
  { abr: "APG", aussi: ["A.P.G."], sens: [
    { nom: "Artère Pulmonaire Gauche", texte: "Artère qui amène le sang du cœur au poumon gauche.", type: "Anatomie", specialite: "Pneumologie", anglais: "Left Pulmonary Artery (LPA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tronc%20pulmonaire" }
  ] },
  { abr: "APS", aussi: ["A.P.S."], sens: [
    { nom: "Acide Périodique-Schiff", texte: "Coloration utilisée au laboratoire pour voir certains sucres et champignons au microscope.", type: "Labos", specialite: "Med Interne", anglais: "Periodic Acid-Schiff (PAS)", appele: "PAS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20p%C3%A9riodique" }
  ] },
  { abr: "APSS", sens: [
    { nom: "Accès Priorisé aux Services Spécialisés", texte: "Façon de classer les demandes de consultation avec un médecin spécialiste, selon leur priorité.", type: "Administratif", specialite: "Général", verifie: true, source: "https://www.quebec.ca/sante/professionnels/acces-priorise-services-specialises" }
  ] },
  { abr: "APT", aussi: ["A.P.T."], sens: [
    { nom: "Alimentation Parentérale Totale", texte: "Toute l'alimentation est donnée dans une veine, sans passer par l'estomac.", type: "Intervention", specialite: "Med Interne", anglais: "Total Parenteral Nutrition (TPN)", appelee: "HAIV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nutrition%20parent%C3%A9rale" }
  ] },
  { abr: "Aq", aussi: ["AQ"], sens: [
    { nom: "Eau", texte: "Du latin « aqua ».", type: "Général", specialite: "Général", anglais: "Water", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=eau" }
  ] },
  { abr: "AR", aussi: ["A.R.", "A/R"], sens: [
    { nom: "Arthrite Rhumatoïde", texte: "Maladie auto-immune qui cause une inflammation durable des articulations.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Rheumatoid Arthritis (RA)", appelee: "polyarthrite rhumatoïde (PR)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-osseux-articulaires-et-musculaires/maladies-articulaires/polyarthrite-rhumato%C3%AFde-pr" },
    { nom: "Autosomique Récessif", texte: "Se dit d'une maladie génétique qui apparaît seulement si les deux parents transmettent le gène.", type: "Général", specialite: "Génétique", anglais: "Autosomal Recessive (AR)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/sujets-particuliers/g%C3%A9n%C3%A9tique/transmission-des-maladies-monog%C3%A9niques" }
  ] },
  { abr: "ARB", sens: [
    { nom: "Antagoniste des Récepteurs de l'Angiotensine", texte: "Médicament surtout contre la haute pression, comme le valsartan.", type: "Médication", specialite: "Cardiologie", anglais: "Angiotensin Receptor Blocker (ARB)", appele: "ARA", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antagonistes%20des%20r%C3%A9cepteurs%20de%20l%27angiotensine%20II" }
  ] },
  { abr: "ARDS", aussi: ["A.R.D.S.", "SDRA", "S.D.R.A."], sens: [
    { nom: "Syndrome de Détresse Respiratoire Aiguë", texte: "Inflammation grave des poumons, qui empêche l'oxygène de bien passer dans le sang.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Acute Respiratory Distress Syndrome (ARDS)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/insuffisance-respiratoire-et-syndrome-de-d%C3%A9tresse-respiratoire-aigu%C3%AB/syndrome-de-d%C3%A9tresse-respiratoire-aigu%C3%AB-sdra" }
  ] },
  { abr: "ARN", sens: [
    { nom: "Acide RiboNucléique", texte: "Molécule qui transporte les instructions de l'ADN, entre autres pour fabriquer les protéines.", type: "Labos", specialite: "Génétique", anglais: "Ribonucleic Acid (RNA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20ribonucl%C3%A9ique" }
  ] },
  { abr: "ARP", aussi: ["A.R.P."], sens: [
    { nom: "Abcès RétroPharyngé", texte: "Amas de pus situé derrière la gorge.", type: "Diagnostic", specialite: "ORL", anglais: "Retropharyngeal Abscess", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abc%C3%A8s%20r%C3%A9tropharyngien" }
  ] },
  { abr: "Art.", aussi: ["ART"], sens: [
    { nom: "Articulation", texte: "Endroit où deux os ou plus se rejoignent.", type: "Anatomie", specialite: "Orthopédie", anglais: "Joint", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=articulation" },
    { nom: "Artère", texte: "Vaisseau qui amène le sang du cœur vers les organes.", type: "Anatomie", specialite: "CCVT", anglais: "Artery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re" }
  ] },
  { abr: "Artério.", sens: [
    { nom: "Artériographie", texte: "Radiographie des artères, après l'injection d'un produit qui les rend visibles.", type: "Examen", specialite: "CCVT", anglais: "Arteriography", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A9riographie" }
  ] },
  { abr: "ASC", aussi: ["A.S.C."], sens: [
    { nom: "ArtérioSclérose Coronarienne", texte: "Durcissement des artères du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Coronary Arteriosclerosis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ath%C3%A9roscl%C3%A9rose" },
    { nom: "Cellules Malpighiennes Atypiques", texte: "Résultat d'un test Pap : des cellules du col de l'utérus ont un aspect inhabituel. Ce n'est pas un diagnostic de cancer.", type: "Labos", specialite: "Gynécologie", anglais: "Atypical Squamous Cells (ASC)", verifie: true, source: "https://cancer.ca/fr/treatments/tests-and-procedures/pap-test" }
  ] },
  { abr: "ASI", aussi: ["A.S.I."], sens: [
    { nom: "Articulation Sacro-Iliaque", texte: "Articulation entre le bas de la colonne et l'os du bassin.", type: "Anatomie", specialite: "Orthopédie", anglais: "Sacroiliac Joint (SIJ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=articulation%20sacroiliaque" }
  ] },
  { abr: "ASLO", aussi: ["A.S.L.O."], sens: [
    { nom: "AntiStreptoLysine O", texte: "Anticorps qui indique une infection récente par un streptocoque.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Antistreptolysin O (ASO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antistreptolysine%20O" }
  ] },
  { abr: "ASO", aussi: ["A.S.O."], sens: [
    { nom: "ArtérioSclérose Oblitérante", texte: "Durcissement des artères qui finit par bloquer la circulation, surtout dans les jambes.", type: "Diagnostic", specialite: "CCVT", anglais: "Arteriosclerosis Obliterans (ASO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A9riopathie%20occlusive%20des%20membres%20inf%C3%A9rieurs" }
  ] },
  { abr: "ASP", aussi: ["A.S.P."], sens: [
    { nom: "Abcès Sous-Phrénique", texte: "Amas de pus situé sous le diaphragme, le muscle de la respiration.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Subphrenic Abscess", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abc%C3%A8s%20sousphr%C3%A9nique" },
    { nom: "Abdomen Sans Préparation", texte: "Radiographie simple du ventre, sans produit de contraste.", type: "Examen", specialite: "Gastrologie", anglais: "Plain Abdominal X-Ray", appele: "plaque simple de l'abdomen", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abdomen%20sans%20pr%C3%A9paration" }
  ] },
  { abr: "ASPECTS", sens: [
    { nom: "Score de Gravité d'un AVC au Scan", texte: "Score de 0 à 10 : plus il est bas, plus la zone du cerveau touchée par l'AVC est grande.", type: "Examen", specialite: "Neurologie", anglais: "Alberta Stroke Program Early CT Score (ASPECTS)", verifie: true }
  ] },
  { abr: "AT", aussi: ["A.T."], sens: [
    { nom: "Accouchement à Terme", texte: "Naissance à la fin normale de la grossesse, vers 40 semaines.", type: "Général", specialite: "Gynécologie", anglais: "Term Delivery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accouchement%20%C3%A0%20terme" },
    { nom: "Avortement Thérapeutique", texte: "Interruption de la grossesse, à l'origine pour une raison médicale.", type: "Intervention", specialite: "Gynécologie", anglais: "Therapeutic Abortion (TA)", appele: "interruption de grossesse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=avortement%20th%C3%A9rapeutique" },
    { nom: "Accident du Travail", texte: "Blessure ou maladie survenue à cause du travail.", type: "Administratif", specialite: "Général", anglais: "Work Accident", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accident%20du%20travail" },
    { nom: "Arrêt de Travail", texte: "Période où la personne ne peut pas travailler, pour une raison de santé.", type: "Administratif", specialite: "Général", anglais: "Sick Leave", verifie: true }
  ] },
  { abr: "ATBG", aussi: ["A.T.B.G."], sens: [
    { nom: "AnTiBioGramme", texte: "Test qui montre quels antibiotiques agissent contre une bactérie.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Antibiogram", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antibiogramme" }
  ] },
  { abr: "ATCD", sens: [
    { nom: "AnTéCéDents", texte: "Maladies, opérations et problèmes de santé que la personne a déjà eus.", type: "Général", specialite: "Général", anglais: "Medical History", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" }
  ] },
  { abr: "ATM", aussi: ["A.T.M."], sens: [
    { nom: "Articulation Temporo-Mandibulaire", texte: "Articulation qui relie la mâchoire au crâne, devant l'oreille.", type: "Anatomie", specialite: "ORL", anglais: "Temporomandibular Joint (TMJ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=articulation%20temporomandibulaire" }
  ] },
  { abr: "ATP", sens: [
    { nom: "Adénosine TriPhosphate", texte: "Molécule qui fournit l'énergie aux cellules.", type: "Labos", specialite: "Med Interne", anglais: "Adenosine Triphosphate (ATP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9nosine%20triphosphate" }
  ] },
  { abr: "ATR", aussi: ["A.T.R."], sens: [
    { nom: "Acidose Tubulaire Rénale", texte: "Maladie où les reins n'éliminent pas bien les acides du corps.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Renal Tubular Acidosis (RTA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acidose%20tubulaire%20r%C3%A9nale" }
  ] },
  { abr: "AU", aussi: ["A.U."], sens: [
    { nom: "Acide Urique", texte: "Déchet éliminé par les reins. Un taux trop élevé peut causer la goutte.", type: "Labos", specialite: "Rhumatologie", anglais: "Uric Acid", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20urique" }
  ] },
  { abr: "Aug.", sens: [
    { nom: "Augmenter", texte: "Devenir ou rendre plus grand, plus fort ou plus nombreux.", type: "Général", specialite: "Général", anglais: "Increase", appele: "augmentation", verifie: true }
  ] },
  { abr: "Aur. Dext.", sens: [
    { nom: "Dans l'Oreille Droite", texte: "Du latin « auris dextra ». Indique dans quelle oreille mettre un médicament.", type: "Médication", specialite: "ORL", anglais: "Right Ear", appele: "à l'oreille droite", verifie: true }
  ] },
  { abr: "AV", aussi: ["A.-V.", "A.V."], sens: [
    { nom: "Artério-Veineux", texte: "Qui concerne à la fois les artères et les veines.", type: "Général", specialite: "CCVT", anglais: "Arteriovenous (AV)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/maladies-veineuses/fistule-art%C3%A9rio-veineuse" },
    { nom: "Accouchement Vaginal", texte: "Naissance du bébé par le vagin, sans césarienne.", type: "Général", specialite: "Gynécologie", anglais: "Vaginal Delivery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accouchement%20par%20voie%20basse" },
    { nom: "Acuité Visuelle", texte: "Capacité de l'œil à voir les détails.", type: "Examen", specialite: "Ophtalmologie", anglais: "Visual Acuity (VA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acuit%C3%A9%20visuelle" },
    { nom: "Auriculo-Ventriculaire", texte: "Situé entre les oreillettes et les ventricules du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Atrioventricular (AV)", appele: "atrioventriculaire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=auriculoventriculaire" }
  ] },
  { abr: "AVAC", aussi: ["A.V.A.C."], sens: [
    { nom: "Accouchement Vaginal Après Césarienne", texte: "Naissance par le vagin, chez une femme qui a déjà eu une césarienne.", type: "Général", specialite: "Gynécologie", anglais: "Vaginal Birth After Cesarean (VBAC)", verifie: true, source: "https://www.ontariomidwives.ca/sites/default/files/2021-06/Deciding-how-to-give-birth-after-caesarean-section-French.pdf" }
  ] },
  { abr: "AVB", aussi: ["A.v.B."], sens: [
    { nom: "AVant-Bras", texte: "Partie du membre supérieur située entre le coude et le poignet.", type: "Anatomie", specialite: "Orthopédie", anglais: "Forearm", verifie: true, source: "https://www.larousse.fr/encyclopedie/medical/avant-bras/11455" }
  ] },
  { abr: "AVC", aussi: ["A.V.C."], sens: [
    { nom: "Accident Vasculaire Cérébral", texte: "Atteinte soudaine du cerveau, causée par un vaisseau bouché ou rompu.", type: "Diagnostic", specialite: "Neurologie", anglais: "Stroke", appele: "ACV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accident%20vasculaire%20c%C3%A9r%C3%A9bral" }
  ] },
  { abr: "AVD", aussi: ["A.V.D."], sens: [
    { nom: "Activités de la Vie Domestique", texte: "Tâches pour vivre chez soi : cuisine, ménage, courses, budget.", type: "Général", specialite: "Gériatrie", anglais: "Instrumental Activities of Daily Living (IADL)", verifie: true, source: "https://publications.msss.gouv.qc.ca/msss/fichiers/2012/12-830-01W.pdf" },
    { nom: "Artère Vertébrale Droite", texte: "Artère du cou qui monte le long de la colonne vers l'arrière du cerveau, du côté droit.", type: "Anatomie", specialite: "CCVT", anglais: "Right Vertebral Artery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20vert%C3%A9brale" }
  ] },
  { abr: "AVG", aussi: ["A.V.G."], sens: [
    { nom: "Artère Vertébrale Gauche", texte: "Artère du cou qui monte le long de la colonne vers l'arrière du cerveau, du côté gauche.", type: "Anatomie", specialite: "CCVT", anglais: "Left Vertebral Artery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20vert%C3%A9brale" }
  ] },
  { abr: "AVK", aussi: ["A.V.K."], sens: [
    { nom: "AntiVitamine K", texte: "Médicament qui réduit la formation de caillots, comme la warfarine.", type: "Médication", specialite: "Hémato-Onco", anglais: "Vitamin K Antagonist (VKA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=warfarine" }
  ] },
  { abr: "AVQ", aussi: ["A.V.Q."], sens: [
    { nom: "Activités de la Vie Quotidienne", texte: "Gestes de base : se laver, s'habiller, manger, se déplacer, aller aux toilettes.", type: "Général", specialite: "Gériatrie", anglais: "Activities of Daily Living (ADL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=actes%20de%20la%20vie%20quotidienne" }
  ] },
  { abr: "AVT", aussi: ["A.v.t."], sens: [
    { nom: "AVorTement", texte: "Fin d'une grossesse avant que le bébé puisse survivre, naturelle ou provoquée.", type: "Général", specialite: "Gynécologie", anglais: "Abortion", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=avortement" }
  ] },
  { abr: "Ax.", sens: [
    { nom: "Axillaire", texte: "Qui concerne l'aisselle.", type: "Anatomie", specialite: "Général", anglais: "Axillary", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aisselle" }
  ] },

  /* ----- Les mots de la lettre A : des termes qui ne sont pas des abréviations ----- */

  { abr: "Abcès", sens: [
    { nom: "Amas de Pus", texte: "Peut se former dans différentes parties du corps.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abc%C3%A8s" }
  ] },
  { abr: "Abdomen", sens: [
    { nom: "Ventre", texte: "Partie du corps entre le thorax et le bassin.", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abdomen" }
  ] },
  { abr: "Abdominal", sens: [
    { nom: "Qui Concerne le Ventre", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abdominal" }
  ] },
  { abr: "Ablation", sens: [
    { nom: "Opération pour Enlever une Partie du Corps", texte: "Peut aussi vouloir dire : destruction d'un tissu par la chaleur ou le froid.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ablation" }
  ] },
  { abr: "Abrasion", sens: [
    { nom: "Usure ou Grattage d'une Surface", texte: "Par exemple, la peau ou une dent.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abrasion" }
  ] },
  { abr: "Accident vasculaire cérébral", sens: [
    { nom: "Atteinte Soudaine du Cerveau", texte: "Un caillot bouche une artère, ou une artère saigne.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accident%20vasculaire%20c%C3%A9r%C3%A9bral" }
  ] },
  { abr: "Accouchement", sens: [
    { nom: "Naissance du Bébé", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accouchement" }
  ] },
  { abr: "Accoutumance", sens: [
    { nom: "Habitude du Corps à une Substance", texte: "Il en faut plus pour avoir le même effet.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accoutumance" }
  ] },
  { abr: "Acide acétylsalicylique", sens: [
    { nom: "Aspirine", texte: "Médicament contre la douleur et la fièvre, qui empêche aussi la formation de caillots.", type: "Médication", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20ac%C3%A9tylsalicylique" }
  ] },
  { abr: "Acide folique", sens: [
    { nom: "Vitamine B9", texte: "Importante surtout avant et pendant la grossesse.", type: "Médication", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20folique" }
  ] },
  { abr: "Acouphène", sens: [
    { nom: "Bruit ou Sifflement dans l'Oreille", texte: "Il est entendu sans son réel autour.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acouph%C3%A8ne" }
  ] },
  { abr: "Acro-", sens: [
    { nom: "Extrémité", texte: "Exemple : acroparesthésie, des picotements aux mains ou aux pieds.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Acromio-", sens: [
    { nom: "Acromion", texte: "L'os au bout de l'épaule. Exemple : articulation acromio-claviculaire, entre l'acromion et la clavicule.", type: "Anatomie", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acromion" }
  ] },
  { abr: "Acroparesthésie", sens: [
    { nom: "Picotements dans les Mains ou les Pieds", texte: "Se dit aussi des fourmillements.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acroparesth%C3%A9sie" }
  ] },
  { abr: "Acupuncture", sens: [
    { nom: "Technique qui Utilise de Fines Aiguilles", texte: "Elles sont piquées à des points précis de la peau.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acupuncture" }
  ] },
  { abr: "Addiction", sens: [
    { nom: "Dépendance", texte: "À une substance ou à un comportement.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=addiction" }
  ] },
  { abr: "Adéno-", aussi: ["Adén-"], sens: [
    { nom: "Ganglion, Glande", texte: "Exemples : adénite, inflammation d'un ganglion ; adénome, tumeur bénigne d'une glande.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Adénocarcinome pulmonaire", sens: [
    { nom: "Type Fréquent de Cancer du Poumon", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/cancer/tumeurs-pulmonaires/cancer-du-poumon" }
  ] },
  { abr: "Adénocarcinome pulmonaire in situ", sens: [
    { nom: "Très Petit Cancer du Poumon", texte: "Il n'a pas encore envahi les tissus voisins.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.mypathologyreport.ca/diagnosis-library/adenocarcinoma-in-situ-lung/" }
  ] },
  { abr: "Adénome gastrique", sens: [
    { nom: "Tumeur Bénigne de l'Estomac", texte: "Elle peut parfois devenir un cancer.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9nome%20gastrique" }
  ] },
  { abr: "Adénome hypophysaire", sens: [
    { nom: "Tumeur de l'Hypophyse", texte: "Le plus souvent bénigne. L'hypophyse est une petite glande à la base du cerveau. La tumeur peut fabriquer trop d'hormones ou nuire à la vision.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9nome%20hypophysaire" }
  ] },
  { abr: "Adénopathie", sens: [
    { nom: "Ganglion Plus Gros que la Normale", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ad%C3%A9nopathie" }
  ] },
  { abr: "Adhérence", sens: [
    { nom: "Tissus qui se Collent Ensemble", texte: "Arrive souvent après une opération. Peut aussi vouloir dire : le fait de bien suivre son traitement.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=adh%C3%A9rence" }
  ] },
  { abr: "Adiposité", sens: [
    { nom: "Accumulation de Graisse dans le Corps", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/adiposit%C3%A9/1085" }
  ] },
  { abr: "Adjuvant", sens: [
    { nom: "Qui s'Ajoute à un Traitement", texte: "Il aide un traitement ou un médicament à agir.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=adjuvant" }
  ] },
  { abr: "Aérobie", sens: [
    { nom: "Qui a Besoin d'Oxygène", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=a%C3%A9robie" }
  ] },
  { abr: "Aérosol", sens: [
    { nom: "Petites Gouttes ou Particules dans l'Air", texte: "Sert à donner certains médicaments à respirer.", type: "Médication", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=a%C3%A9rosol" }
  ] },
  { abr: "Affection", sens: [
    { nom: "Maladie, Problème de Santé", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=affection" }
  ] },
  { abr: "Agénésie", sens: [
    { nom: "Absence d'un Organe Depuis la Naissance", texte: "Il peut aussi manquer seulement une partie du corps.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ag%C3%A9n%C3%A9sie" }
  ] },
  { abr: "Agnosie", sens: [
    { nom: "Difficulté à Reconnaître les Choses", texte: "La personne reconnaît mal les objets, les visages ou les sons, même si ses sens fonctionnent.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=agnosie" }
  ] },
  { abr: "Agoraphobie", sens: [
    { nom: "Peur des Endroits Difficiles à Quitter", texte: "Par exemple, une foule ou un transport.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=agoraphobie" }
  ] },
  { abr: "Agueusie", sens: [
    { nom: "Perte du Goût", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=agueusie" }
  ] },
  { abr: "Aigu", sens: [
    { nom: "Qui Apparaît Vite et Dure Peu de Temps", texte: "Contrairement à « chronique ».", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20aig%C3%BCe" }
  ] },
  { abr: "Akinésie", sens: [
    { nom: "Perte ou Grande Difficulté du Mouvement", texte: "Par exemple, dans la maladie de Parkinson.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=akin%C3%A9sie" }
  ] },
  { abr: "Alcalose métabolique", sens: [
    { nom: "Sang Pas Assez Acide", texte: "Par exemple, après beaucoup de vomissements.", type: "Diagnostic", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alcalose%20m%C3%A9tabolique" }
  ] },
  { abr: "Alcalose respiratoire", sens: [
    { nom: "Sang Pas Assez Acide", texte: "Arrive parce que la personne respire trop vite.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alcalose%20respiratoire" }
  ] },
  { abr: "Alcoolisme", sens: [
    { nom: "Dépendance à l'Alcool", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alcoolisme" }
  ] },
  { abr: "Algo-", aussi: ["Algésio-"], sens: [
    { nom: "Douleur", texte: "Exemple : algogène, qui provoque la douleur.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Allo-", aussi: ["All-"], sens: [
    { nom: "Autre, Différent", texte: "Exemple : allogreffe, greffe entre deux personnes différentes.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Allergène", sens: [
    { nom: "Ce qui Cause une Allergie", type: "Général", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=allerg%C3%A8ne" }
  ] },
  { abr: "Allergie", sens: [
    { nom: "Réaction Exagérée du Corps", texte: "Elle est causée par une substance normalement sans danger.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=allergie" }
  ] },
  { abr: "Allergie à l'arachide", sens: [
    { nom: "Réaction aux Arachides", texte: "Elle peut être grave même avec une petite quantité.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-immunitaires/r%C3%A9actions-allergiques-et-autres-troubles-d-hypersensibilit%C3%A9/allergie-alimentaire" }
  ] },
  { abr: "Allergie au lait", sens: [
    { nom: "Réaction aux Protéines du Lait", texte: "C'est une réaction du système de défense. Ce n'est pas l'intolérance au lactose.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lait%20de%20vache%20%28allergie%20au%29" }
  ] },
  { abr: "Allodynie", sens: [
    { nom: "Douleur Anormale au Simple Toucher", texte: "Douleur causée par quelque chose qui ne devrait pas faire mal.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=allodynie" }
  ] },
  { abr: "Allogreffe", sens: [
    { nom: "Greffe Venant d'une Autre Personne", texte: "Peut être un organe, un tissu ou des cellules.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=allogreffe" }
  ] },
  { abr: "Alopécie", sens: [
    { nom: "Perte des Cheveux ou des Poils", texte: "Elle peut être temporaire ou non. La chimiothérapie peut en être la cause.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alop%C3%A9cie" }
  ] },
  { abr: "Altération de l'état général", sens: [
    { nom: "Fatigue, Perte d'Appétit et Perte de Poids", texte: "Ces trois signes surviennent ensemble.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.sfmu.org/upload/70_formation/02_eformation/02_congres/Urgences/urgences2014/donnees/pdf/102.pdf" }
  ] },
  { abr: "Alvéoles pulmonaires", sens: [
    { nom: "Petits Sacs des Poumons", texte: "C'est là que l'oxygène passe de l'air au sang.", type: "Anatomie", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alv%C3%A9ole%20pulmonaire" }
  ] },
  { abr: "Ambulatoire", sens: [
    { nom: "Soin Sans Nuit à l'Hôpital", texte: "Se dit aussi d'une personne capable de marcher.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ambulatoire" }
  ] },
  { abr: "Amibe", sens: [
    { nom: "Microbe Fait d'une Seule Cellule", texte: "Certaines espèces causent des maladies.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amibe" }
  ] },
  { abr: "Amnésie", sens: [
    { nom: "Perte de Mémoire", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amn%C3%A9sie" }
  ] },
  { abr: "Amputation", sens: [
    { nom: "Opération qui Enlève un Membre", texte: "Peut aussi toucher seulement une partie du membre, ou arriver lors d'un accident.", type: "Intervention", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amputation" }
  ] },
  { abr: "Amyo-", sens: [
    { nom: "Absence ou Diminution du Muscle", texte: "Exemple : amyotrophie, une perte de muscle.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Amyotrophie", sens: [
    { nom: "Diminution de la Grosseur des Muscles", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amyotrophie" }
  ] },
  { abr: "An-", aussi: ["A-"], sens: [
    { nom: "Absence, Manque de", texte: "Exemples : afébrile, sans fièvre ; anosmie, perte de l'odorat.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Anaérobie", sens: [
    { nom: "Qui Vit Sans Oxygène", texte: "Se dit surtout de certaines bactéries.", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ana%C3%A9robie" }
  ] },
  { abr: "Analgésie", sens: [
    { nom: "Diminution ou Absence de la Douleur", type: "Général", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=analg%C3%A9sie" }
  ] },
  { abr: "Analgésique", sens: [
    { nom: "Médicament Contre la Douleur", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=analg%C3%A9sique" }
  ] },
  { abr: "Analyse d'urine", sens: [
    { nom: "Test Fait sur un Échantillon d'Urine", type: "Labos", specialite: "Urologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/affections-des-voies-urinaires/diagnostic-des-troubles-des-voies-urinaires/analyses-et-cultures-d-urine" }
  ] },
  { abr: "Anamnios", sens: [
    { nom: "Absence de Liquide Amniotique", texte: "Il n'y a pas de liquide autour du bébé pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anamnios" }
  ] },
  { abr: "Anaphylaxie", sens: [
    { nom: "Réaction Allergique Grave et Soudaine", texte: "Elle peut être mortelle sans traitement rapide.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anaphylaxie" }
  ] },
  { abr: "Anaplasie", sens: [
    { nom: "Cellules qui Perdent leur Forme Normale", texte: "Arrive souvent dans un cancer agressif.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anaplasie" }
  ] },
  { abr: "Anastomose", sens: [
    { nom: "Liaison Entre Deux Vaisseaux ou Deux Parties d'Intestin", texte: "Elle est naturelle ou faite par un chirurgien.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anastomose" }
  ] },
  { abr: "Anéjaculation", sens: [
    { nom: "Absence d'Éjaculation", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9jaculation" }
  ] },
  { abr: "Anémie", sens: [
    { nom: "Manque de Globules Rouges ou d'Hémoglobine", texte: "Cause de la fatigue, de la pâleur et de l'essoufflement.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9mie" }
  ] },
  { abr: "Anesthésie", sens: [
    { nom: "Perte de la Sensibilité", texte: "Un anesthésique est un médicament qui la provoque.", type: "Intervention", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie" }
  ] },
  { abr: "Anesthésie générale", sens: [
    { nom: "Sommeil Profond Pendant une Opération", texte: "Il est provoqué par des médicaments.", type: "Intervention", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie" }
  ] },
  { abr: "Anesthésie péridurale", sens: [
    { nom: "Injection dans le Bas du Dos", texte: "Le médicament gèle le bas du corps, souvent pendant un accouchement.", type: "Intervention", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie%20p%C3%A9ridurale" }
  ] },
  { abr: "Anesthésier", sens: [
    { nom: "Endormir une Personne ou Geler une Partie du Corps", type: "Intervention", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anesth%C3%A9sie" }
  ] },
  { abr: "Anévrisme", sens: [
    { nom: "Dilatation Anormale d'une Artère", texte: "Elle risque de se rompre.", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9vrysme" }
  ] },
  { abr: "Angio-", aussi: ["Angé-"], sens: [
    { nom: "Vaisseau Sanguin", texte: "Exemple : angiographie, radiographie des vaisseaux.", type: "Anatomie", specialite: "CCVT", verifie: true }
  ] },
  { abr: "Angiographie cérébrale", sens: [
    { nom: "Radiographie des Vaisseaux du Cerveau", texte: "Se fait après l'injection d'un produit dans une artère.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angiographie%20c%C3%A9r%C3%A9brale" }
  ] },
  { abr: "Angiographie par résonance magnétique", aussi: ["ARM"], sens: [
    { nom: "Examen des Vaisseaux par IRM", texte: "Montre les vaisseaux et la circulation du sang.", type: "Examen", specialite: "CCVT", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/sujets-particuliers/examens-d-imagerie-courants/angiographie" }
  ] },
  { abr: "Angiopathie", sens: [
    { nom: "Maladie des Vaisseaux Sanguins", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angiopathie" }
  ] },
  { abr: "Angioscanner", aussi: ["angio-CT"], sens: [
    { nom: "Scanner qui Montre les Vaisseaux", texte: "Se fait après l'injection d'un produit à base d'iode.", type: "Examen", specialite: "CCVT", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/sujets-particuliers/examens-d-imagerie-courants/angiographie" }
  ] },
  { abr: "Angor", sens: [
    { nom: "Angine de Poitrine", texte: "Douleur à la poitrine, parce que le cœur manque d'oxygène.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angor" }
  ] },
  { abr: "Anisocorie", sens: [
    { nom: "Pupilles de Grandeur Différente", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anisocorie" }
  ] },
  { abr: "Anisocytose", sens: [
    { nom: "Globules Rouges de Grosseurs Différentes", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anisocytose" }
  ] },
  { abr: "Anisométropie", sens: [
    { nom: "Différence Importante de Vision Entre les Deux Yeux", texte: "Elle demande deux verres différents.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anisom%C3%A9tropie" }
  ] },
  { abr: "Ankylo-", sens: [
    { nom: "Raideur, Soudure", texte: "Exemple : ankylose, une articulation qui bouge peu ou plus du tout.", type: "Général", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ankylose" }
  ] },
  { abr: "Anorexie", sens: [
    { nom: "Perte d'Appétit", texte: "À ne pas confondre avec l'anorexie mentale, un trouble alimentaire.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anorexie" }
  ] },
  { abr: "Anorgasmie", sens: [
    { nom: "Absence d'Orgasme", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anorgasmie" }
  ] },
  { abr: "Anosmie", sens: [
    { nom: "Perte de l'Odorat", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anosmie" }
  ] },
  { abr: "Anoxie", sens: [
    { nom: "Manque Total ou Très Important d'Oxygène", texte: "Touche le corps ou un organe.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anoxie" }
  ] },
  { abr: "Antalgique", sens: [
    { nom: "Qui Combat la Douleur", texte: "Même sens qu'analgésique.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antalgique" }
  ] },
  { abr: "Antécédent", sens: [
    { nom: "Problème de Santé Déjà Eu", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" }
  ] },
  { abr: "Antécédents familiaux", sens: [
    { nom: "Problèmes de Santé Présents dans la Famille", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ant%C3%A9c%C3%A9dent/3795" }
  ] },
  { abr: "Anti-", sens: [
    { nom: "Contre", texte: "Exemples : anti-inflammatoire, antivirus.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Antiagrégant", sens: [
    { nom: "Médicament Contre la Formation de Caillots", texte: "Il empêche les plaquettes du sang de se coller.", type: "Médication", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antiagr%C3%A9gant%20plaquettaire" }
  ] },
  { abr: "Antibiotique", sens: [
    { nom: "Médicament Contre les Bactéries", texte: "Il les tue ou les empêche de se multiplier. Il n'agit pas sur les virus.", type: "Médication", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antibiotique" }
  ] },
  { abr: "Anticoagulant", sens: [
    { nom: "Médicament qui Ralentit la Formation des Caillots", type: "Médication", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anticoagulant" }
  ] },
  { abr: "Anticonvulsivant", sens: [
    { nom: "Médicament Contre les Crises d'Épilepsie", texte: "Il les prévient ou les arrête.", type: "Médication", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anti%C3%A9pileptique" }
  ] },
  { abr: "Anticorps", sens: [
    { nom: "Protéine de Défense du Corps", texte: "Elle est fabriquée par le corps pour combattre une substance étrangère, comme un microbe.", type: "Labos", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anticorps" }
  ] },
  { abr: "Antidiurétique", sens: [
    { nom: "Qui Aide le Corps à Garder l'Eau", texte: "Diminue la quantité d'urine.", type: "Médication", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20antidiur%C3%A9tique" }
  ] },
  { abr: "Antidote", sens: [
    { nom: "Produit qui Combat l'Effet d'un Poison", texte: "Peut aussi combattre l'effet d'un médicament.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antidote" }
  ] },
  { abr: "Antiémétique", sens: [
    { nom: "Médicament Contre les Nausées et les Vomissements", type: "Médication", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anti%C3%A9m%C3%A9tique" }
  ] },
  { abr: "Antigène", sens: [
    { nom: "Substance Reconnue Comme Étrangère", texte: "Elle peut provoquer la formation d'anticorps.", type: "Labos", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antig%C3%A8ne" }
  ] },
  { abr: "Antigrippal", sens: [
    { nom: "Contre la Grippe", texte: "Se dit d'un vaccin ou d'un médicament.", type: "Médication", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vaccin%20antigrippal" }
  ] },
  { abr: "Anti-infectieux", sens: [
    { nom: "Médicament qui Combat les Infections", type: "Médication", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antiinfectieux" }
  ] },
  { abr: "Anti-inflammatoire", sens: [
    { nom: "Qui Diminue l'Inflammation", texte: "Diminue souvent aussi la douleur.", type: "Médication", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antiinflammatoire" }
  ] },
  { abr: "Antipyrétique", sens: [
    { nom: "Qui Fait Baisser la Fièvre", texte: "Se dit d'un médicament ou d'un autre moyen.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antipyr%C3%A9tique" }
  ] },
  { abr: "Antiseptique", sens: [
    { nom: "Produit qui Détruit les Microbes", texte: "S'utilise sur la peau ou sur une plaie.", type: "Médication", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antiseptique" }
  ] },
  { abr: "Anxiété", sens: [
    { nom: "Inquiétude ou Peur", texte: "Souvent sans danger réel.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anxi%C3%A9t%C3%A9" }
  ] },
  { abr: "Anxiété sociale", sens: [
    { nom: "Peur Intense d'Être Jugé par les Autres", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phobie%20sociale" }
  ] },
  { abr: "Anxiogène", sens: [
    { nom: "Qui Cause de l'Anxiété", type: "Général", specialite: "Psychiatrie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/anxiog%C3%A8ne/4373" }
  ] },
  { abr: "Aorto-", sens: [
    { nom: "Aorte", texte: "Exemple : aortographie, radiographie de l'aorte.", type: "Anatomie", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aorte" }
  ] },
  { abr: "Aphone", sens: [
    { nom: "Qui n'a Plus de Voix", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aphonie" }
  ] },
  { abr: "Aphte", sens: [
    { nom: "Petite Plaie Douloureuse dans la Bouche", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aphte" }
  ] },
  { abr: "Apixaban", sens: [
    { nom: "Médicament Anticoagulant", texte: "Pris par la bouche, il réduit la formation de caillots.", type: "Médication", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=apixaban" }
  ] },
  { abr: "Aplasie", sens: [
    { nom: "Arrêt du Développement d'un Tissu ou d'un Organe", texte: "En oncologie : manque important de globules blancs, avec un risque d'infection.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aplasie" }
  ] },
  { abr: "Aplasie médullaire", sens: [
    { nom: "Maladie de la Moelle Osseuse", texte: "La moelle ne fabrique plus assez de cellules du sang.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-sang/an%C3%A9mie/an%C3%A9mie-aplasique" }
  ] },
  { abr: "Apnée", sens: [
    { nom: "Arrêt de la Respiration", texte: "Dure quelques secondes ou plus.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=apn%C3%A9e" }
  ] },
  { abr: "Appendice", sens: [
    { nom: "Petit Prolongement du Gros Intestin", texte: "Il est situé au début du gros intestin.", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=appendice%20vermiforme" }
  ] },
  { abr: "Appendicectomie", sens: [
    { nom: "Opération qui Enlève l'Appendice", type: "Intervention", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=appendicite" }
  ] },
  { abr: "Appendicite", sens: [
    { nom: "Inflammation de l'Appendice", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=appendicite" }
  ] },
  { abr: "Apyrétique", sens: [
    { nom: "Qui n'a Pas de Fièvre", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/apyr%C3%A9tique/4852" }
  ] },
  { abr: "Apyrexie", sens: [
    { nom: "Absence de Fièvre", type: "Général", specialite: "Général", verifie: true, source: "https://www.dictionnaire-academie.fr/article/A9A2310" }
  ] },
  { abr: "Artère", sens: [
    { nom: "Vaisseau Sanguin", texte: "Elle amène le sang du cœur vers les organes.", type: "Anatomie", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re" }
  ] },
  { abr: "Artéri-", sens: [
    { nom: "Artère", texte: "Exemple : artériopathie, maladie des artères.", type: "Anatomie", specialite: "CCVT", verifie: true }
  ] },
  { abr: "Artériosclérose", sens: [
    { nom: "Durcissement et Épaississement des Artères", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A9rioscl%C3%A9rose" }
  ] },
  { abr: "Artérite à cellules géantes", sens: [
    { nom: "Inflammation des Artères", texte: "Surtout celles des tempes, chez les personnes de plus de 50 ans. Peut faire perdre la vue.", type: "Diagnostic", specialite: "Rhumatologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-osseux-articulaires-et-musculaires/vascularites/art%C3%A9rite-%C3%A0-cellules-g%C3%A9antes" }
  ] },
  { abr: "Arthro-", sens: [
    { nom: "Articulation", texte: "Exemples : arthrite, arthrose, arthralgie (douleur à une articulation).", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Arthrographie", sens: [
    { nom: "Examen d'une Articulation en Images", texte: "Se fait après l'injection d'un produit à l'intérieur.", type: "Examen", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=arthrographie" }
  ] },
  { abr: "Arthrose", sens: [
    { nom: "Usure du Cartilage d'une Articulation", texte: "Cause de la douleur et de la raideur.", type: "Diagnostic", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=arthrose" }
  ] },
  { abr: "Asphyxie", sens: [
    { nom: "Manque d'Oxygène", texte: "Arrive parce que la respiration est bloquée ou insuffisante.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=asphyxie" }
  ] },
  { abr: "Astéréognosie", sens: [
    { nom: "Incapacité à Reconnaître un Objet au Toucher", texte: "Se vérifie les yeux fermés.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ast%C3%A9r%C3%A9ognosie" }
  ] },
  { abr: "Astérixis", sens: [
    { nom: "Mouvements Involontaires des Mains", texte: "Comme des battements d'ailes, quand les bras sont tendus. Surtout dans les maladies graves du foie.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ast%C3%A9rixis" }
  ] },
  { abr: "Astrocytome", sens: [
    { nom: "Tumeur du Cerveau ou de la Moelle Épinière", texte: "Formée à partir des astrocytes, des cellules qui soutiennent les neurones. Elle peut être lente ou agressive.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=astrocytome" }
  ] },
  { abr: "Asymptomatique", sens: [
    { nom: "Qui n'a Aucun Symptôme", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=asymptomatique" }
  ] },
  { abr: "Athéromatose", sens: [
    { nom: "Présence de Plaques de Gras dans les Artères", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ath%C3%A9romatose" }
  ] },
  { abr: "Athérome", sens: [
    { nom: "Plaque de Gras dans une Artère", texte: "Elle est déposée dans la paroi de l'artère.", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ath%C3%A9rome" }
  ] },
  { abr: "Athérosclérose", sens: [
    { nom: "Formation de Plaques de Gras dans les Artères", texte: "Elles bouchent peu à peu les artères.", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ath%C3%A9roscl%C3%A9rose" }
  ] },
  { abr: "Atonie", sens: [
    { nom: "Manque de Tonus", texte: "Se dit d'un muscle ou d'un organe trop mou.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.dictionnaire-academie.fr/article/A9A2998" }
  ] },
  { abr: "Atrésie", sens: [
    { nom: "Conduit ou Ouverture du Corps Fermé ou Absent", texte: "Le plus souvent dès la naissance.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=atr%C3%A9sie" }
  ] },
  { abr: "Atrophie", sens: [
    { nom: "Diminution de la Taille d'un Organe ou d'un Muscle", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=atrophie" }
  ] },
  { abr: "Audio-", aussi: ["Audi-"], sens: [
    { nom: "Audition, Entendre", texte: "Exemple : audiogramme, résultat d'un test d'audition.", type: "Général", specialite: "ORL", verifie: true }
  ] },
  { abr: "Audiogramme", sens: [
    { nom: "Résultat d'un Test d'Audition", texte: "Il est présenté sous forme de graphique.", type: "Examen", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=audiogramme" }
  ] },
  { abr: "Audition", sens: [
    { nom: "Capacité à Entendre", type: "Général", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=audition" }
  ] },
  { abr: "Aura", sens: [
    { nom: "Signes qui Annoncent une Migraine ou une Crise d'Épilepsie", texte: "Par exemple, des taches dans la vue.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aura" }
  ] },
  { abr: "Ausculter", sens: [
    { nom: "Écouter les Bruits du Corps", texte: "Par exemple, le cœur et les poumons, souvent avec un stéthoscope.", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=auscultation" }
  ] },
  { abr: "Autogreffe", sens: [
    { nom: "Greffe Venant de la Personne Elle-Même", texte: "Faite avec un tissu ou des cellules.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=autogreffe" }
  ] },
  { abr: "Auto-immunité", sens: [
    { nom: "Système de Défense qui Attaque le Corps", type: "Général", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=autoimmunit%C3%A9" }
  ] },
  { abr: "Autolyse", sens: [
    { nom: "Destruction d'une Cellule ou d'un Tissu", texte: "Elle est causée par ses propres enzymes. En psychiatrie, surtout en France : suicide.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=autolyse" }
  ] },
  { abr: "Automédication", sens: [
    { nom: "Prise d'un Médicament Sans Avis Médical", texte: "La personne le prend de sa propre initiative.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=autom%C3%A9dication" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-algie", sens: [
    { nom: "Douleur", texte: "Exemple : lombalgie, une douleur dans le bas du dos.", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/algie/2222" }
  ] },


  /* ===== 02 — LETTRE B ===== */

  { abr: "B", aussi: ["B."], sens: [
    { nom: "Bacille", texte: "Bactérie en forme de bâtonnet.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Bacillus", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bacille" }
  ] },
  { abr: "B1", sens: [
    { nom: "Premier Bruit du Cœur", texte: "Son des valves mitrale et tricuspide qui se ferment, au début de la contraction du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "First Heart Sound (S1)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruits%20du%20coeur" }
  ] },
  { abr: "B1-B2-B3-B4", sens: [
    { nom: "Bruits Cardiaques", texte: "Les quatre bruits du cœur qu'on peut entendre au stéthoscope.", type: "Examen", specialite: "Cardiologie", anglais: "Heart Sounds (S1-S2-S3-S4)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruits%20du%20coeur" }
  ] },
  { abr: "B2", sens: [
    { nom: "Deuxième Bruit du Cœur", texte: "Son des valves aortique et pulmonaire qui se ferment, à la fin de la contraction du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Second Heart Sound (S2)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruits%20du%20coeur" }
  ] },
  { abr: "B2A", sens: [
    { nom: "Bruit du Cœur 2 Aortique", texte: "Partie du deuxième bruit du cœur causée par la fermeture de la valve aortique.", type: "Examen", specialite: "Cardiologie", anglais: "Aortic Component of S2 (A2)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruits%20du%20coeur" }
  ] },
  { abr: "B2P", sens: [
    { nom: "Bruit du Cœur 2 Pulmonaire", texte: "Partie du deuxième bruit du cœur causée par la fermeture de la valve pulmonaire.", type: "Examen", specialite: "Cardiologie", anglais: "Pulmonic Component of S2 (P2)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruits%20du%20coeur" }
  ] },
  { abr: "B3", sens: [
    { nom: "Troisième Bruit du Cœur", texte: "Bruit entendu juste après le deuxième, parfois normal chez les jeunes, parfois signe d'insuffisance cardiaque.", type: "Examen", specialite: "Cardiologie", anglais: "Third Heart Sound (S3)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruit%20de%20galop" }
  ] },
  { abr: "B4", sens: [
    { nom: "Quatrième Bruit du Cœur", texte: "Bruit entendu juste avant le premier, souvent lié à un ventricule devenu rigide.", type: "Examen", specialite: "Cardiologie", anglais: "Fourth Heart Sound (S4)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruit%20de%20galop" }
  ] },
  { abr: "Ba", sens: [
    { nom: "Baryum", texte: "Produit qui rend le tube digestif visible à la radiographie.", type: "Examen", specialite: "Gastrologie", anglais: "Barium (Ba)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=baryum" }
  ] },
  { abr: "BàB", aussi: ["BAB"], sens: [
    { nom: "Bouche-à-Bouche", texte: "Geste de secours qui consiste à souffler de l'air dans la bouche d'une personne qui ne respire plus.", type: "Intervention", specialite: "Général", anglais: "Mouth-to-Mouth Resuscitation", verifie: true, source: "https://fr.wikipedia.org/wiki/Ventilation_artificielle" }
  ] },
  { abr: "Bact", aussi: ["Bact."], sens: [
    { nom: "Bactérie", texte: "Organisme microscopique fait d'une seule cellule, parfois responsable d'infections.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Bacterium", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bact%C3%A9rie" },
    { nom: "Bactériologie", texte: "Étude des bactéries, ou analyse qui les recherche dans un prélèvement.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Bacteriology", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bact%C3%A9riologie" }
  ] },
  { abr: "BAN", sens: [
    { nom: "Battements des Ailes du Nez", texte: "Narines qui s'écartent à chaque respiration, signe de difficulté à respirer.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Nasal Flaring", verifie: true, source: "https://medlineplus.gov/ency/article/003055.htm" }
  ] },
  { abr: "BAR", aussi: ["B.A.R."], sens: [
    { nom: "Bacille Acido-Résistant", texte: "Bactérie qui garde sa coloration malgré l'acide au laboratoire, comme celle de la tuberculose.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Acid-Fast Bacillus (AFB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bacille%20acidoalcoolor%C3%A9sistant" }
  ] },
  { abr: "B art", aussi: ["B. art."], sens: [
    { nom: "Bilan Articulaire", texte: "Évaluation du mouvement des articulations.", type: "Examen", specialite: "Physiatrie", verifie: true, source: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17089221/bilan-articulaire" }
  ] },
  { abr: "BAT", sens: [
    { nom: "Bas AntiThrombose", texte: "Bas serré qui aide à prévenir les caillots dans les jambes, surtout après une opération.", type: "Général", specialite: "CCVT", anglais: "Antithrombosis Stockings", verifie: true, source: "https://www.has-sante.fr/upload/docs/application/pdf/2010-12/fiche_de_bon_usage_-_compression_medicale_en_prevention_de_la_thrombose_veineuse.pdf" },
    { nom: "Biopsie de l'Artère Temporale", texte: "Prélèvement d'un petit morceau d'une artère de la tempe, surtout pour confirmer une artérite à cellules géantes.", type: "Intervention", specialite: "Rhumatologie", anglais: "Temporal Artery Biopsy (TAB)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-osseux-articulaires-et-musculaires/vascularites/art%C3%A9rite-%C3%A0-cellules-g%C3%A9antes" }
  ] },
  { abr: "BAV", aussi: ["B.A.V."], sens: [
    { nom: "Bloc AuriculoVentriculaire", texte: "Signal électrique ralenti ou bloqué entre les oreillettes et les ventricules du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrioventricular Block (AVB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20atrioventriculaire" },
    { nom: "Baisse d'Acuité Visuelle", texte: "Diminution de la capacité à voir clairement.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Decreased Visual Acuity", verifie: true, source: "https://www.msdmanuals.com/fr/professional/affections-ophtalmologiques/sympt%C3%B4mes-des-troubles-ophtalmologiques/vision-trouble" }
  ] },
  { abr: "BB", aussi: ["B.B."], sens: [
    { nom: "Bébé", texte: "Enfant très jeune, de la naissance à environ deux ans.", type: "Général", specialite: "Pédiatrie", anglais: "Baby", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nourrisson" },
    { nom: "Bêta-Bloquant", texte: "Médicament qui ralentit le cœur et abaisse la pression artérielle.", type: "Médication", specialite: "Cardiologie", anglais: "Beta Blocker", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=b%C3%AAtabloquant" }
  ] },
  { abr: "BBBB", aussi: ["B.B.B.B."], sens: [
    { nom: "Bébé Bouge Bien", texte: "Note de suivi de grossesse : les mouvements du bébé sont bien présents.", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=compte%20des%20mouvements%20foetaux" }
  ] },
  { abr: "BBD", aussi: ["B.B.D."], sens: [
    { nom: "Bloc de Branche Droit", texte: "Signal électrique ralenti ou bloqué du côté droit du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Right Bundle Branch Block (RBBB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20de%20branche" }
  ] },
  { abr: "BBG", aussi: ["B.B.G."], sens: [
    { nom: "Bloc de Branche Gauche", texte: "Signal électrique ralenti ou bloqué du côté gauche du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Bundle Branch Block (LBBB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20de%20branche" }
  ] },
  { abr: "BBGC", aussi: ["B.B.G.C."], sens: [
    { nom: "Bloc de Branche Gauche Complet", texte: "Forme complète du bloc de branche gauche, visible à l'électrocardiogramme.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Complete Left Bundle Branch Block", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20de%20branche" }
  ] },
  { abr: "BBID", aussi: ["B.B.I.D."], sens: [
    { nom: "Bloc de Branche Incomplet Droit", texte: "Forme partielle du bloc de branche droit, visible à l'électrocardiogramme.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Incomplete Right Bundle Branch Block", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20de%20branche" }
  ] },
  { abr: "BBIG", aussi: ["B.B.I.G."], sens: [
    { nom: "Bloc de Branche Incomplet Gauche", texte: "Forme partielle du bloc de branche gauche, visible à l'électrocardiogramme.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Incomplete Left Bundle Branch Block", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20de%20branche" }
  ] },
  { abr: "BC", aussi: ["B.C."], sens: [
    { nom: "Bilirubine Conjuguée", texte: "Bilirubine déjà transformée par le foie, mesurée dans le sang.", type: "Labos", specialite: "Gastrologie", anglais: "Conjugated Bilirubin", appelee: "bilirubine directe", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bilirubine%20conjugu%C3%A9e" },
    { nom: "Bloquant Calcique", texte: "Médicament qui détend les vaisseaux sanguins et abaisse la pression artérielle.", type: "Médication", specialite: "Cardiologie", anglais: "Calcium Channel Blocker (CCB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inhibiteur%20calcique" },
    { nom: "Bronchite Chronique", texte: "Inflammation des bronches qui dure, avec une toux et des crachats fréquents.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Chronic Bronchitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchite%20chronique" }
  ] },
  { abr: "BCA", sens: [
    { nom: "Bloc du Canal des Adducteurs", texte: "Anesthésie d'un nerf de la cuisse, qui diminue la douleur après une opération du genou.", type: "Intervention", specialite: "Anesthésie", anglais: "Adductor Canal Block (ACB)", verifie: true, source: "https://www.cochrane.org/fr/CD012262/ANAESTH_avantages-et-problemes-dun-bloc-nerveux-specifique-chez-ladulte-subissant-une-operation-du-genou" }
  ] },
  { abr: "BCG", aussi: ["B.C.G."], sens: [
    { nom: "Bacille de Calmette-Guérin", texte: "Bactérie affaiblie utilisée comme vaccin contre la tuberculose.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Bacillus Calmette-Guérin (BCG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=BCG" }
  ] },
  { abr: "BCM", sens: [
    { nom: "Bilan Comparatif des Médicaments", texte: "Liste complète des médicaments que la personne prend, comparée aux ordonnances pour éviter les erreurs.", type: "Médication", specialite: "Général", anglais: "Medication Reconciliation (MedRec)", verifie: true, source: "https://www.opq.org/wp-content/uploads/2024/04/Recueil_BCM_avril2024_VF.pdf" }
  ] },
  { abr: "BD", aussi: ["B.D."], sens: [
    { nom: "Bilirubine Directe", texte: "Bilirubine déjà transformée par le foie, mesurée dans le sang.", type: "Labos", specialite: "Gastrologie", anglais: "Direct Bilirubin", appelee: "bilirubine conjuguée", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bilirubine%20directe" },
    { nom: "Bras Droit", texte: "Partie du membre supérieur droit située entre l'épaule et le coude.", type: "Anatomie", specialite: "Orthopédie", anglais: "Right Arm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bras" },
    { nom: "BronchoDilatateur", texte: "Médicament qui ouvre les bronches et aide à respirer.", type: "Médication", specialite: "Pneumologie", anglais: "Bronchodilator", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchodilatateur" }
  ] },
  { abr: "BdC", aussi: ["B.d.C.", "BDC"], sens: [
    { nom: "Bouffées de Chaleur", texte: "Sensations soudaines de chaleur, fréquentes à la ménopause.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Hot Flashes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bouff%C3%A9e%20de%20chaleur" },
    { nom: "Bruits du Cœur", texte: "Sons du cœur entendus au stéthoscope.", type: "Examen", specialite: "Cardiologie", anglais: "Heart Sounds", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruits%20du%20coeur" },
    { nom: "Bas de Contention", texte: "Bas serrés qui aident le sang à remonter des jambes vers le cœur.", type: "Général", specialite: "CCVT", anglais: "Compression Stockings", appele: "bas de compression", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bas%20de%20contention" }
  ] },
  { abr: "BDCF", aussi: ["B.D.C.F."], sens: [
    { nom: "Bruits Du Cœur du Fœtus", texte: "Battements du cœur du bébé écoutés pendant la grossesse ou l'accouchement.", type: "Examen", specialite: "Gynécologie", anglais: "Fetal Heart Sounds", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bruit%20du%20coeur%20foetal" }
  ] },
  { abr: "BE", aussi: ["B.E."], sens: [
    { nom: "Excès de Base", texte: "Mesure qui aide à évaluer l'équilibre entre les acides et les bases du sang.", type: "Labos", specialite: "Med Interne", anglais: "Base Excess (BE)", verifie: true, source: "https://fr.wikipedia.org/wiki/Exc%C3%A8s_et_d%C3%A9ficit_de_base" }
  ] },
  { abr: "BEG", aussi: ["B.E.G."], sens: [
    { nom: "Bon État Général", texte: "La personne paraît en bonne forme dans l'ensemble, à l'examen.", type: "Examen", specialite: "Général", verifie: true }
  ] },
  { abr: "Bénéf", aussi: ["Bénéf."], sens: [
    { nom: "Bénéficiaire", texte: "Personne qui reçoit des soins ou des services.", type: "Administratif", specialite: "Général", verifie: true, source: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8362919/beneficiaire" }
  ] },
  { abr: "BES", aussi: ["B.E.S."], sens: [
    { nom: "Bien-Être Social", texte: "Ancien nom courant de l'aide financière versée par l'État aux personnes sans revenu suffisant.", type: "Administratif", specialite: "Général", anglais: "Welfare", appele: "aide sociale", verifie: true, source: "https://fr.wikipedia.org/wiki/Aide_sociale_au_Qu%C3%A9bec" }
  ] },
  { abr: "BG", aussi: ["B.G."], sens: [
    { nom: "Bras Gauche", texte: "Partie du membre supérieur gauche située entre l'épaule et le coude.", type: "Anatomie", specialite: "Orthopédie", anglais: "Left Arm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bras" }
  ] },
  { abr: "Bgg", aussi: ["B.gg"], sens: [
    { nom: "Bloquant Ganglionnaire", texte: "Médicament, peu utilisé aujourd'hui, qui bloque des relais nerveux et abaisse la pression artérielle.", type: "Médication", specialite: "Cardiologie", anglais: "Ganglionic Blocker", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gangliopl%C3%A9gique" }
  ] },
  { abr: "BH", aussi: ["B.H."], sens: [
    { nom: "Bilan Hépatique", texte: "Prise de sang qui renseigne sur l'état du foie.", type: "Labos", specialite: "Gastrologie", anglais: "Liver Function Tests (LFTs)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tests%20h%C3%A9patiques" }
  ] },
  { abr: "BHE", aussi: ["BHC"], sens: [
    { nom: "Barrière Hémato-Encéphalique", texte: "Barrière qui filtre ce qui passe du sang vers le cerveau.", type: "Anatomie", specialite: "Neurologie", anglais: "Blood-Brain Barrier (BBB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=barri%C3%A8re%20h%C3%A9matoenc%C3%A9phalique" }
  ] },
  { abr: "BI", aussi: ["B.I."], sens: [
    { nom: "Bilirubine Indirecte", texte: "Bilirubine qui n'a pas encore été transformée par le foie, mesurée dans le sang.", type: "Labos", specialite: "Gastrologie", anglais: "Indirect Bilirubin", appelee: "bilirubine non conjuguée", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bilirubine%20indirecte" }
  ] },
  { abr: "BID", aussi: ["B.I.D.", "b.d."], sens: [
    { nom: "Deux Fois par Jour", texte: "Indique qu'un médicament se prend deux fois par jour (du latin « bis in die »).", type: "Médication", specialite: "Général", anglais: "Twice Daily", verifie: true, source: "https://fr.wikipedia.org/wiki/Liste_d'abr%C3%A9viations_en_sant%C3%A9" }
  ] },
  { abr: "BIL", aussi: ["Bil."], sens: [
    { nom: "Bilatéral", texte: "Des deux côtés du corps.", type: "Général", specialite: "Général", anglais: "Bilateral", verifie: true, source: "https://www.dictionnaire-academie.fr/article/A9B1108" }
  ] },
  { abr: "Bili", aussi: ["Bili."], sens: [
    { nom: "Bilirubine", texte: "Pigment jaune du sang, qui peut causer une jaunisse quand il y en a trop.", type: "Labos", specialite: "Gastrologie", anglais: "Bilirubin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bilirubine" }
  ] },
  { abr: "BIO", sens: [
    { nom: "BIOmicroscopie", texte: "Examen de l'œil au microscope, avec une lampe à fente.", type: "Examen", specialite: "Ophtalmologie", anglais: "Slit-Lamp Examination", verifie: true, source: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17070629/biomicroscopie" }
  ] },
  { abr: "BiPAP", sens: [
    { nom: "Bilevel Positive Airway Pressure", texte: "Nom anglais d'un appareil qui aide à respirer par un masque, avec une pression d'air plus forte à l'inspiration qu'à l'expiration.", type: "Intervention", specialite: "Pneumologie", langue: "Anglais", appele: "ventilation à deux niveaux de pression", verifie: true, source: "https://www.msdmanuals.com/fr/professional/r%C3%A9animation/insuffisance-respiratoire-et-ventilation-m%C3%A9canique/ventilation-non-invasive-en-pression-positive" }
  ] },
  { abr: "Bis", aussi: ["BIS"], sens: [
    { nom: "Deux Fois", texte: "Mot latin qui indique qu'une chose est faite ou répétée deux fois.", type: "Général", specialite: "Général", anglais: "Twice", verifie: true, source: "https://fr.wiktionary.org/wiki/bis" }
  ] },
  { abr: "BIS", sens: [
    { nom: "Index BISpectral", texte: "Nombre calculé à partir de l'activité du cerveau, qui indique la profondeur de l'anesthésie.", type: "Examen", specialite: "Anesthésie", anglais: "Bispectral Index (BIS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=index%20bispectral" }
  ] },
  { abr: "B/K", sens: [
    { nom: "Sous le Genou", texte: "Se dit surtout d'une amputation de la jambe faite sous le genou.", type: "Anatomie", specialite: "Orthopédie", anglais: "Below Knee (BK)", verifie: true, source: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/10422151/amputation-tibiale" }
  ] },
  { abr: "BK", aussi: ["B.K."], sens: [
    { nom: "Bacille de Koch", texte: "Bactérie qui cause la tuberculose.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Mycobacterium tuberculosis", appele: "Mycobacterium tuberculosis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Mycobacterium%20tuberculosis" }
  ] },
  { abr: "Bloc AV", sens: [
    { nom: "Bloc AuriculoVentriculaire", texte: "Signal électrique ralenti ou bloqué entre les oreillettes et les ventricules du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrioventricular Block (AVB)", appele: "BAV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20atrioventriculaire" }
  ] },
  { abr: "BM", aussi: ["B.M."], sens: [
    { nom: "Bain-Marie", texte: "Chauffage doux d'un récipient placé dans l'eau chaude.", type: "Général", specialite: "Général", anglais: "Water Bath", verifie: true, source: "https://fr.wikipedia.org/wiki/Bain-marie" },
    { nom: "Balance Musculaire", texte: "Évaluation de la force des muscles ; autre nom du bilan musculaire.", type: "Examen", specialite: "Physiatrie", anglais: "Muscle Testing", appelee: "bilan musculaire", verifie: true },
    { nom: "Bilan Musculaire", texte: "Évaluation de la force des muscles.", type: "Examen", specialite: "Physiatrie", anglais: "Muscle Testing", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bilan%20musculaire" },
    { nom: "Bonne Mobilité", texte: "La personne ou l'articulation bouge bien.", type: "Examen", specialite: "Physiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mobilit%C3%A9%20articulaire" }
  ] },
  { abr: "BMR", sens: [
    { nom: "Bactérie MultiRésistante", texte: "Bactérie contre laquelle plusieurs antibiotiques ne fonctionnent plus.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Multidrug-Resistant Bacteria", verifie: true, source: "https://fr.wikipedia.org/wiki/Bact%C3%A9rie_multir%C3%A9sistante" }
  ] },
  { abr: "BNM", aussi: ["B.N.M."], sens: [
    { nom: "Bloquant NeuroMusculaire", texte: "Médicament qui paralyse temporairement les muscles, utilisé surtout en anesthésie.", type: "Médication", specialite: "Anesthésie", anglais: "Neuromuscular Blocker", appele: "curare", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=curare" }
  ] },
  { abr: "BO", aussi: ["B.O."], sens: [
    { nom: "Biopsie Osseuse", texte: "Prélèvement d'un petit morceau d'os pour l'analyser.", type: "Intervention", specialite: "Orthopédie", anglais: "Bone Biopsy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=biopsie%20osseuse" }
  ] },
  { abr: "BOADICEA", sens: [
    { nom: "Outil de Calcul du Risque de Cancer du Sein et de l'Ovaire", texte: "Utilisé par les professionnels de la santé ; il tient compte notamment des gènes et de l'histoire familiale.", type: "Examen", specialite: "Génétique", anglais: "Breast and Ovarian Analysis of Disease Incidence and Carrier Estimation Algorithm", verifie: true, source: "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/canrisk/" }
  ] },
  { abr: "BOM", aussi: ["B.O.M."], sens: [
    { nom: "Biopsie Ostéo-Médullaire", texte: "Prélèvement d'un petit morceau d'os avec sa moelle, pour l'analyser.", type: "Intervention", specialite: "Hémato-Onco", anglais: "Bone Marrow Biopsy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=biopsie%20m%C3%A9dullaire" }
  ] },
  { abr: "Bouf", aussi: ["Bouf."], sens: [
    { nom: "Bouffée", texte: "Quantité de médicament libérée d'un coup par une pompe à inhaler.", type: "Médication", specialite: "Pneumologie", anglais: "Puff", verifie: true, source: "https://fr.wikipedia.org/wiki/A%C3%A9rosol-doseur" }
  ] },
  { abr: "Bq", sens: [
    { nom: "Becquerel", texte: "Unité qui mesure la radioactivité.", type: "Général", specialite: "Général", anglais: "Becquerel (Bq)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=becquerel" }
  ] },
  { abr: "BR", aussi: ["B.R."], sens: [
    { nom: "Bilirubine", texte: "Pigment jaune du sang, qui peut causer une jaunisse quand il y en a trop.", type: "Labos", specialite: "Gastrologie", anglais: "Bilirubin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bilirubine" }
  ] },
  { abr: "Brady", sens: [
    { nom: "Bradycardie", texte: "Cœur qui bat plus lentement que la normale, souvent sous 60 battements par minute.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Bradycardia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bradycardie" }
  ] },
  { abr: "BRCA", sens: [
    { nom: "Gènes BRCA1 et BRCA2", texte: "Gènes qui protègent contre le cancer ; une anomalie de l'un d'eux augmente surtout le risque de cancer du sein et de l'ovaire.", type: "Labos", specialite: "Génétique", anglais: "BReast CAncer", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=BRCA" }
  ] },
  { abr: "BS", aussi: ["B.S."], sens: [
    { nom: "Bonne Santé", texte: "La personne n'a pas de problème de santé particulier.", type: "Général", specialite: "Général", anglais: "Good Health", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sant%C3%A9" }
  ] },
  { abr: "BT", aussi: ["B.T."], sens: [
    { nom: "Bain Tourbillon", texte: "Bain d'eau en mouvement, utilisé comme soin ou en réadaptation.", type: "Intervention", specialite: "Physiatrie", anglais: "Whirlpool Bath", verifie: true, source: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26503120/baignoire-dhydromassage" },
    { nom: "Bilirubine Totale", texte: "Toute la bilirubine du sang : directe et indirecte ensemble.", type: "Labos", specialite: "Gastrologie", anglais: "Total Bilirubin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bilirubin%C3%A9mie" }
  ] },
  { abr: "BTB", aussi: ["B.T.B."], sens: [
    { nom: "Biopsie TransBronchique", texte: "Prélèvement d'un petit morceau de poumon en passant par les bronches.", type: "Intervention", specialite: "Pneumologie", anglais: "Transbronchial Biopsy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=biopsie%20transbronchique" }
  ] },
  { abr: "BTT", aussi: ["B.T.T."], sens: [
    { nom: "Biopsie TransThoracique", texte: "Prélèvement fait avec une aiguille à travers la paroi du thorax, souvent dans le poumon.", type: "Intervention", specialite: "Pneumologie", anglais: "Transthoracic Biopsy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=biopsie%20transthoracique" }
  ] },
  { abr: "BUN", aussi: ["B.U.N."], sens: [
    { nom: "Azote Uréique Sérique", texte: "Mesure d'un déchet dans le sang, qui aide à évaluer le travail des reins.", type: "Labos", specialite: "Néphrologie", anglais: "Blood Urea Nitrogen (BUN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=azote%20ur%C3%A9ique" }
  ] },
  { abr: "BW", aussi: ["B.W."], sens: [
    { nom: "Réaction de Bordet-Wassermann", texte: "Ancien test sanguin pour dépister la syphilis.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Wassermann Test", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9action%20de%20Bordet%20et%20Wassermann" },
    { nom: "Radiographie Dentaire Inter-Proximale", texte: "Petite radiographie qui montre les caries entre les dents.", type: "Examen", specialite: "ORL", anglais: "Bitewing", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bitewing" }
  ] },
  { abr: "Bx", aussi: ["B.x"], sens: [
    { nom: "Biopsie", texte: "Prélèvement d'un petit morceau de tissu ou d'organe pour l'analyser.", type: "Intervention", specialite: "Général", anglais: "Biopsy (Bx)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=biopsie" }
  ] },
  { abr: "BZD", aussi: ["B.Z.D."], sens: [
    { nom: "Benzodiazépine", texte: "Médicament qui calme l'anxiété, aide à dormir ou arrête des convulsions.", type: "Médication", specialite: "Neurologie", anglais: "Benzodiazepine (BZD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=benzodiaz%C3%A9pine" }
  ] },

  /* ----- Les mots de la lettre B : des termes qui ne sont pas des abréviations ----- */

  { abr: "Bacille", sens: [
    { nom: "Microbe", texte: "Bactérie en forme de bâtonnet.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bacille" }
  ] },
  { abr: "Bactéricide", sens: [
    { nom: "Qui Tue les Bactéries", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bact%C3%A9ricide" }
  ] },
  { abr: "Bactérie", sens: [
    { nom: "Microbe Fait d'une Seule Cellule", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bact%C3%A9rie" }
  ] },
  { abr: "Baro-", aussi: ["Bar-"], sens: [
    { nom: "Pesanteur, Pression, Poids", texte: "Exemple : barotraumatisme, une blessure causée par des changements de pression.", type: "Général", specialite: "Général", verifie: true, source: "https://fr.wiktionary.org/wiki/baro-" }
  ] },
  { abr: "Bariatrie", sens: [
    { nom: "Médecine de l'Obésité", texte: "Domaine de la médecine qui s'occupe des personnes vivant avec l'obésité.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bariatrie" }
  ] },
  { abr: "Basophile", sens: [
    { nom: "Sorte de Globule Blanc", texte: "Peu nombreux, il participe aux réactions allergiques.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polynucl%C3%A9aire%20basophile" }
  ] },
  { abr: "Bénin", sens: [
    { nom: "Sans Danger, Pas Grave", type: "Général", specialite: "Général", verifie: true, source: "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17030324/benin" }
  ] },
  { abr: "Bicytopénie", sens: [
    { nom: "Baisse de Deux Sortes de Cellules du Sang", texte: "Touche deux des trois sortes : globules rouges, globules blancs ou plaquettes.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://fr.wikipedia.org/wiki/Bicytop%C3%A9nie" }
  ] },
  { abr: "Bilan lipidique", sens: [
    { nom: "Mesure du Gras et du Cholestérol", texte: "Se fait par une prise de sang.", type: "Labos", specialite: "Med Interne", verifie: true, source: "https://fr.wikipedia.org/wiki/Exploration_d'une_anomalie_lipidique" }
  ] },
  { abr: "Bilatéral", sens: [
    { nom: "Des Deux Côtés du Corps", type: "Général", specialite: "Général", verifie: true, source: "https://www.dictionnaire-academie.fr/article/A9B1108" }
  ] },
  { abr: "Biopsie", sens: [
    { nom: "Prélèvement pour Analyse", texte: "Prélèvement d'un petit morceau d'un organe pour l'analyser.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=biopsie" }
  ] },
  { abr: "Biopsie stéréotaxique", sens: [
    { nom: "Prélèvement Très Précis Guidé par des Images", texte: "Se fait surtout dans le cerveau ou le sein, pour analyser le morceau prélevé.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.chuv.ch/fr/neurochirurgie/nch-home/patients-et-familles/lexique" }
  ] },
  { abr: "Blaste", sens: [
    { nom: "Cellule du Sang Encore Très Jeune", texte: "En trouver beaucoup peut être un signe de leucémie.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=blaste" }
  ] },
  { abr: "Blépharite", sens: [
    { nom: "Inflammation du Bord des Paupières", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bl%C3%A9pharite" }
  ] },
  { abr: "Blépharospasme", sens: [
    { nom: "Contraction Involontaire des Paupières", texte: "Les paupières se ferment toutes seules.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bl%C3%A9pharospasme" }
  ] },
  { abr: "Bloc de branche", sens: [
    { nom: "Signal Électrique Ralenti ou Bloqué", texte: "Se produit dans une partie du cœur.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bloc%20de%20branche" }
  ] },
  { abr: "Borréliose", sens: [
    { nom: "Infection Transmise Surtout par les Tiques", texte: "Causée par une bactérie, comme la maladie de Lyme.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=borr%C3%A9liose" }
  ] },
  { abr: "Boue biliaire", sens: [
    { nom: "Bile Épaissie", texte: "Se dépose dans la vésicule biliaire.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://fr.wikipedia.org/wiki/Boue_biliaire" }
  ] },
  { abr: "Boulimie", sens: [
    { nom: "Trouble de l'Alimentation", texte: "Crises où l'on mange beaucoup, suivies de gestes pour éviter de prendre du poids.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=boulimie" }
  ] },
  { abr: "Brachio-", aussi: ["Brachi-"], sens: [
    { nom: "Bras", texte: "Exemple : brachialgie, une douleur dans le bras.", type: "Anatomie", specialite: "Orthopédie", verifie: true, source: "https://fr.wiktionary.org/wiki/brachio-" }
  ] },
  { abr: "Brady-", sens: [
    { nom: "Lent", texte: "Exemple : bradycardie, un cœur qui bat lentement.", type: "Général", specialite: "Général", verifie: true, source: "https://fr.wiktionary.org/wiki/brady-" }
  ] },
  { abr: "Bradypnée", sens: [
    { nom: "Respiration Plus Lente que la Normale", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bradypn%C3%A9e" }
  ] },
  { abr: "Broncho-", aussi: ["Bronch-"], sens: [
    { nom: "Bronche", texte: "Exemples : bronchite, bronchospasme.", type: "Anatomie", specialite: "Pneumologie", verifie: true, source: "https://fr.wiktionary.org/wiki/broncho-" }
  ] },
  { abr: "Bronchodilatateur", sens: [
    { nom: "Médicament qui Ouvre les Bronches", texte: "Aide à respirer.", type: "Médication", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchodilatateur" }
  ] },
  { abr: "Bronchospasme", sens: [
    { nom: "Resserrement Soudain des Bronches", texte: "Rend la respiration difficile.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchospasme" }
  ] },
  { abr: "Brûlure chimique", sens: [
    { nom: "Brûlure Causée par un Produit", texte: "Par exemple, un acide ou un nettoyant puissant.", type: "Diagnostic", specialite: "Plastie", verifie: true, source: "https://fr.wikipedia.org/wiki/Br%C3%BBlure_chimique" }
  ] },
  { abr: "Brûlure d'épaisseur partielle", sens: [
    { nom: "Brûlure du Deuxième Degré", texte: "Elle atteint une partie de l'épaisseur de la peau, souvent avec des cloques.", type: "Diagnostic", specialite: "Plastie", verifie: true, source: "https://www.msdmanuals.com/fr/professional/blessures-empoisonnement/br%C3%BBlures/br%C3%BBlures" }
  ] },
  { abr: "Bucc-", sens: [
    { nom: "Bouche", texte: "Exemple : buccal.", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://fr.wiktionary.org/wiki/bucco-" }
  ] },
  { abr: "Buccal", sens: [
    { nom: "Qui Concerne la Bouche", texte: "Peut aussi vouloir dire : qui passe par la bouche.", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=buccal" }
  ] },


  /* ===== 03 — LETTRE C ===== */

  { abr: "C", aussi: ["c.", "°C"], sens: [
    { nom: "Carbone", texte: "Élément chimique présent dans tous les êtres vivants.", type: "Général", specialite: "Général", anglais: "Carbon (C)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carbone" },
    { nom: "Cent", texte: "Nombre 100, en chiffres romains.", type: "Général", specialite: "Général", anglais: "Hundred", verifie: true },
    { nom: "Centigrade", texte: "Unité de température. On dit maintenant « degré Celsius ».", type: "Général", specialite: "Général", anglais: "Celsius", appele: "degré Celsius", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/centigrade/14111" }
  ] },
  { abr: "CA", aussi: ["C.A."], sens: [
    { nom: "Candida Albicans", texte: "Champignon microscopique qui cause le muguet et des infections vaginales.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Candida albicans", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=candida%20albicans" },
    { nom: "CArcinome", texte: "Cancer qui se développe à partir du tissu qui recouvre les organes ou la peau.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Carcinoma (CA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carcinome" },
    { nom: "Centre d'Accueil", texte: "Ancien nom d'un établissement qui héberge des personnes.", type: "Administratif", specialite: "Général", verifie: true },
    { nom: "Chambre Antérieure", texte: "Espace rempli de liquide à l'avant de l'œil, entre la cornée et l'iris.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Anterior Chamber (AC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chambre%20ant%C3%A9rieure" },
    { nom: "Cirrhose Alcoolique", texte: "Foie très abîmé et durci par l'alcool.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Alcoholic Cirrhosis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cirrhose%20alcoolique" },
    { nom: "Colporraphie Antérieure", texte: "Opération qui répare la paroi avant du vagin, souvent pour une descente de vessie.", type: "Intervention", specialite: "Gynécologie", anglais: "Anterior Colporrhaphy", verifie: true },
    { nom: "Conditions Associées", texte: "Autres problèmes de santé présents en même temps.", type: "Général", specialite: "Général", anglais: "Associated Conditions", verifie: true },
    { nom: "Culture et Antibiogramme", texte: "Test qui cherche une bactérie, puis les antibiotiques efficaces contre elle.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Culture and Sensitivity (C&S)", appelee: "culture et analyse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antibiogramme" }
  ] },
  { abr: "Ca", sens: [
    { nom: "CAlcium", texte: "Minéral important pour les os, les muscles et le cœur.", type: "Labos", specialite: "Med Interne", anglais: "Calcium (Ca)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/calcium/12270" }
  ] },
  { abr: "CAD", aussi: ["c.-à-d."], sens: [
    { nom: "C'est-À-Dire", texte: "Annonce une explication.", type: "Général", specialite: "Général", anglais: "That is (i.e.)", verifie: true }
  ] },
  { abr: "CAI", aussi: ["C.A.I."], sens: [
    { nom: "Conduit Auditif Interne", texte: "Petit canal dans l'os du crâne, où passent les nerfs de l'audition et du visage.", type: "Anatomie", specialite: "ORL", anglais: "Internal Auditory Canal (IAC)", appele: "méat acoustique interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9at%20acoustique%20interne" }
  ] },
  { abr: "Cal", sens: [
    { nom: "Calorie", texte: "Unité qui mesure l'énergie des aliments.", type: "Général", specialite: "Med Interne", anglais: "Calorie (cal)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=calorie" }
  ] },
  { abr: "CAN", aussi: ["C.A.N."], sens: [
    { nom: "Cirrhose AlcooloNutritionnelle", texte: "Foie très abîmé par l'alcool et une mauvaise alimentation.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cirrhose%20alcoolique" }
  ] },
  { abr: "CAP", aussi: ["caps."], sens: [
    { nom: "Capsule", texte: "Petite enveloppe qui contient un médicament à avaler.", type: "Médication", specialite: "Général", anglais: "Capsule (cap)", appelee: "gélule", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capsule" }
  ] },
  { abr: "CAPU", aussi: ["C.A.P.U."], sens: [
    { nom: "Comité d'Action Pour l'Urgence", texte: "Comité qui s'occupe de l'organisation de l'urgence.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "Carc.", sens: [
    { nom: "Carcinome", texte: "Cancer qui se développe à partir du tissu qui recouvre les organes ou la peau.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Carcinoma", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carcinome" }
  ] },
  { abr: "Carto.", sens: [
    { nom: "Cartographie", texte: "Examen qui dresse une carte d'un organe, comme le trajet électrique du cœur.", type: "Examen", specialite: "Général", anglais: "Mapping", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cartographie" }
  ] },
  { abr: "CAS", aussi: ["c. à s."], sens: [
    { nom: "Cuillère À Soupe", texte: "Mesure de 15 ml.", type: "Médication", specialite: "Général", anglais: "Tablespoon (tbsp)", appelee: "cuillère à table", verifie: true }
  ] },
  { abr: "CAT", sens: [
    { nom: "Conduite À Tenir", texte: "Ce qu'il faut faire dans une situation donnée.", type: "Général", specialite: "Général", anglais: "Management Plan", verifie: true }
  ] },
  { abr: "c. à t.", sens: [
    { nom: "Cuillère À Table", texte: "Mesure de 15 ml. Attention : ne pas confondre avec la cuillère à thé, de 5 ml.", type: "Médication", specialite: "Général", anglais: "Tablespoon (tbsp)", appelee: "cuillère à soupe", verifie: true }
  ] },
  { abr: "Cath", sens: [
    { nom: "Cathéter", texte: "Petit tube souple placé dans un vaisseau ou dans un organe.", type: "Intervention", specialite: "Général", anglais: "Catheter", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cath%C3%A9ter" }
  ] },
  { abr: "CBP", aussi: ["C.B.P."], sens: [
    { nom: "Cirrhose Biliaire Primitive", texte: "Maladie auto-immune qui détruit peu à peu les petits canaux de la bile, dans le foie.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Primary Biliary Cholangitis (PBC)", appelee: "cholangite biliaire primitive", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cirrhose%20biliaire%20primitive" }
  ] },
  { abr: "CC", aussi: ["C.C.", "c.c."], sens: [
    { nom: "Avec Correction", texte: "Vision mesurée avec les lunettes ou les verres de contact. Du latin « cum correctione ».", type: "Examen", specialite: "Ophtalmologie", anglais: "With Correction (cc)", appele: "avec lunettes", verifie: true },
    { nom: "Corps Cétonique", texte: "Substance acide fabriquée quand le corps brûle des graisses, par manque de sucre ou d'insuline.", type: "Labos", specialite: "Endocrinologie", anglais: "Ketone Body", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=corps%20c%C3%A9tonique" }
  ] },
  { abr: "CCMH", aussi: ["CGMH", "CHGM"], sens: [
    { nom: "Concentration Corpusculaire Moyenne en Hémoglobine", texte: "Quantité moyenne d'hémoglobine dans les globules rouges. Elle aide à trouver la cause d'une anémie.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Hemoglobin Concentration (MCHC)", appelee: "concentration globulaire moyenne en hémoglobine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=concentration%20corpusculaire%20moyenne%20en%20h%C3%A9moglobine" }
  ] },
  { abr: "CCMHb", sens: [
    { nom: "Concentration Corpusculaire Moyenne en Hémoglobine", texte: "Concentration d'hémoglobine dans les globules rouges. Aide à trouver la cause d'une anémie.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Hemoglobin Concentration (MCHC)", appelee: "CCMH", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=concentration%20corpusculaire%20moyenne%20en%20h%C3%A9moglobine" }
  ] },
  { abr: "CCVT", aussi: ["C.C.V.T."], sens: [
    { nom: "Chirurgie CardioVasculaire et Thoracique", texte: "Spécialité qui opère le cœur, les gros vaisseaux et les poumons.", type: "Général", specialite: "CCVT", anglais: "Cardiovascular and Thoracic Surgery", verifie: true }
  ] },
  { abr: "CD", aussi: ["C.D."], sens: [
    { nom: "Côlon Droit", texte: "Partie droite du gros intestin, du côté de l'appendice.", type: "Anatomie", specialite: "Gastrologie", anglais: "Right Colon", appele: "côlon ascendant", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%B4lon" },
    { nom: "Coronaire Droite", texte: "Artère qui nourrit surtout le côté droit du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Right Coronary Artery (RCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20coronaire%20droite" }
  ] },
  { abr: "CDA", aussi: ["c.d.a."], sens: [
    { nom: "Couche de Demi-Atténuation", texte: "Épaisseur de matériau qui arrête la moitié des rayons X.", type: "Examen", specialite: "Général", anglais: "Half-Value Layer (HVL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=couche%20de%20demi-absorption" }
  ] },
  { abr: "CE", aussi: ["C.E."], sens: [
    { nom: "Clinique Externe", texte: "Endroit de l'hôpital où l'on voit un médecin sans être hospitalisé.", type: "Administratif", specialite: "Général", anglais: "Outpatient Clinic", appelee: "consultation externe", verifie: true },
    { nom: "Corps Étranger", texte: "Objet qui se trouve dans le corps et ne devrait pas y être.", type: "Diagnostic", specialite: "Général", anglais: "Foreign Body (FB)", verifie: true }
  ] },
  { abr: "CEC", aussi: ["C.E.C."], sens: [
    { nom: "Circulation ExtraCorporelle", texte: "Machine qui remplace le cœur et les poumons pendant une opération.", type: "Intervention", specialite: "CCVT", anglais: "Cardiopulmonary Bypass (CPB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=circulation%20extracorporelle" },
    { nom: "Curetage EndoCervical", texte: "Prélèvement de cellules à l'intérieur du col de l'utérus, en grattant doucement.", type: "Intervention", specialite: "Gynécologie", anglais: "Endocervical Curettage (ECC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=curetage" }
  ] },
  { abr: "CEIO", aussi: ["C.E.I.O."], sens: [
    { nom: "Corps Étranger IntraOculaire", texte: "Objet ou fragment entré à l'intérieur de l'œil.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Intraocular Foreign Body (IOFB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=corps%20%C3%A9tranger%20intraoculaire" }
  ] },
  { abr: "Cerv.", sens: [
    { nom: "Cervical", texte: "Qui concerne le cou, ou parfois le col de l'utérus.", type: "Anatomie", specialite: "Général", anglais: "Cervical", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cervical" }
  ] },
  { abr: "César.", aussi: ["C/S"], sens: [
    { nom: "Césarienne", texte: "Opération qui permet la naissance du bébé en ouvrant le ventre et l'utérus.", type: "Intervention", specialite: "Gynécologie", anglais: "Cesarean Section (C-section)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%A9sarienne" }
  ] },
  { abr: "Cf", aussi: ["cf."], sens: [
    { nom: "Reportez-Vous à", texte: "Du latin « confer ». Invite à comparer ou à aller lire autre chose.", type: "Général", specialite: "Général", anglais: "Refer to", appele: "voir, comparer avec", verifie: true }
  ] },
  { abr: "CF", aussi: ["C.F."], sens: [
    { nom: "Cœur Fœtal", texte: "Cœur du bébé, écouté pendant la grossesse et l'accouchement.", type: "Examen", specialite: "Gynécologie", anglais: "Fetal Heart (FH)", verifie: true }
  ] },
  { abr: "CG", aussi: ["C.G."], sens: [
    { nom: "Côlon Gauche", texte: "Partie gauche du gros intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Left Colon", appele: "côlon descendant", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%B4lon" },
    { nom: "Coronaire Gauche", texte: "Artère qui nourrit surtout le côté gauche du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Coronary Artery (LCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20coronaire%20gauche" }
  ] },
  { abr: "CH", aussi: ["C.H."], sens: [
    { nom: "Centre Hospitalier", texte: "Hôpital.", type: "Administratif", specialite: "Général", anglais: "Hospital", verifie: true }
  ] },
  { abr: "Ch.", aussi: ["CH"], sens: [
    { nom: "CHambre", texte: "Chambre d'hôpital.", type: "Administratif", specialite: "Général", anglais: "Room", verifie: true }
  ] },
  { abr: "Chap.", sens: [
    { nom: "Chapitre", texte: "Partie d'un livre ou d'un document.", type: "Général", specialite: "Général", anglais: "Chapter", verifie: true }
  ] },
  { abr: "Chir.", sens: [
    { nom: "Chirurgie", texte: "Traitement par une opération.", type: "Intervention", specialite: "Général", anglais: "Surgery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chirurgie" }
  ] },
  { abr: "Ch. N.", aussi: ["CVN", "C.V.N."], sens: [
    { nom: "Champ Visuel Nasal", texte: "Partie de la vision située du côté du nez.", type: "Examen", specialite: "Ophtalmologie", anglais: "Nasal Visual Field", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=champ%20visuel" }
  ] },
  { abr: "Chol.", sens: [
    { nom: "Cholestérol", texte: "Graisse présente dans le sang. Un taux trop élevé abîme les artères.", type: "Labos", specialite: "Med Interne", anglais: "Cholesterol", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cholest%C3%A9rol" }
  ] },
  { abr: "Cholangio.", sens: [
    { nom: "Cholangiographie", texte: "Examen en images des canaux de la bile.", type: "Examen", specialite: "Gastrologie", anglais: "Cholangiography", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cholangiographie" }
  ] },
  { abr: "CHSLD", aussi: ["C.H.S.L.D."], sens: [
    { nom: "Centre d'Hébergement et de Soins de Longue Durée", texte: "Milieu de vie pour les personnes qui ne peuvent plus vivre chez elles et qui ont besoin de beaucoup de soins.", type: "Administratif", specialite: "Gériatrie", anglais: "Long-Term Care Facility", verifie: true }
  ] },
  { abr: "CHSP", aussi: ["C.H.S.P."], sens: [
    { nom: "Centre Hospitalier de Soins Prolongés", texte: "Ancien nom d'un établissement de soins de longue durée.", type: "Administratif", specialite: "Gériatrie", verifie: true }
  ] },
  { abr: "Ch. T.", aussi: ["CVT", "C.V.T."], sens: [
    { nom: "Champ Visuel Temporal", texte: "Partie de la vision située du côté de la tempe.", type: "Examen", specialite: "Ophtalmologie", anglais: "Temporal Visual Field", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=champ%20visuel" }
  ] },
  { abr: "CI", aussi: ["C.I."], sens: [
    { nom: "Capacité Inspiratoire", texte: "Plus grande quantité d'air qu'on peut inspirer après une expiration normale.", type: "Examen", specialite: "Pneumologie", anglais: "Inspiratory Capacity (IC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capacit%C3%A9%20inspiratoire" },
    { nom: "Contre-Indication", texte: "Raison pour laquelle un traitement ne doit pas être donné.", type: "Médication", specialite: "Général", anglais: "Contraindication", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/contre-indication/18803" }
  ] },
  { abr: "CIA", aussi: ["C.I.A."], sens: [
    { nom: "Communication InterAuriculaire", texte: "Trou entre les deux oreillettes du cœur, présent dès la naissance.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrial Septal Defect (ASD)", appelee: "communication interatriale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=communication%20interatriale" }
  ] },
  { abr: "C. difficile", sens: [
    { nom: "Clostridioides Difficile", texte: "Bactérie qui cause de fortes diarrhées, souvent après la prise d'antibiotiques.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Clostridioides difficile", appelee: "Clostridium difficile", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=clostridium%20difficile" }
  ] },
  { abr: "CIC", sens: [
    { nom: "Constipation Idiopathique Chronique", texte: "Constipation qui dure, sans cause connue.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Chronic Idiopathic Constipation (CIC)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-digestifs/sympt%C3%B4mes-des-troubles-digestifs/constipation-chez-l-adulte" }
  ] },
  { abr: "CIN", sens: [
    { nom: "Néoplasie Intraépithéliale Cervicale", texte: "Cellules anormales au col de l'utérus, qui peuvent devenir un cancer sans suivi.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Cervical Intraepithelial Neoplasia (CIN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9oplasie%20cervicale%20intra-%C3%A9pith%C3%A9liale" }
  ] },
  { abr: "CINQ", sens: [
    { nom: "Comité sur les Infections Nosocomiales du Québec", texte: "Groupe d'experts qui conseille les hôpitaux pour prévenir les infections.", type: "Administratif", specialite: "Microbio-Infectiologie", verifie: true }
  ] },
  { abr: "CIPD", aussi: ["C.I.P.D."], sens: [
    { nom: "Polyneuropathie Démyélinisante Inflammatoire Chronique", texte: "Maladie où le système de défense attaque les nerfs, ce qui cause une faiblesse et des engourdissements.", type: "Diagnostic", specialite: "Neurologie", anglais: "Chronic Inflammatory Demyelinating Polyneuropathy (CIDP)", appelee: "PDIC", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/maladies-des-nerfs-p%C3%A9riph%C3%A9riques-et-maladies-apparent%C3%A9es/polyneuropathie-inflammatoire-d%C3%A9my%C3%A9linisante-chronique-pidc" }
  ] },
  { abr: "CIS", sens: [
    { nom: "Carcinome In Situ", texte: "Cancer très précoce, qui n'a pas encore envahi les tissus voisins.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Carcinoma In Situ (CIS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carcinome%20in%20situ" }
  ] },
  { abr: "CIV", aussi: ["C.I.V."], sens: [
    { nom: "Communication InterVentriculaire", texte: "Trou entre les deux ventricules du cœur, le plus souvent présent dès la naissance.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Ventricular Septal Defect (VSD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=communication%20interventriculaire" }
  ] },
  { abr: "CIVD", aussi: ["C.I.V.D."], sens: [
    { nom: "Coagulation IntraVasculaire Disséminée", texte: "Trouble grave où des caillots se forment partout, puis des saignements apparaissent.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Disseminated Intravascular Coagulation (DIC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coagulation%20intravasculaire%20diss%C3%A9min%C3%A9e" }
  ] },
  { abr: "CK", aussi: ["C.K."], sens: [
    { nom: "Créatine Kinase", texte: "Enzyme des muscles. Son taux monte dans le sang quand un muscle ou le cœur est abîmé.", type: "Labos", specialite: "Cardiologie", anglais: "Creatine Kinase (CK)", appelee: "créatine phosphokinase (CPK)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cr%C3%A9atine%20kinase" }
  ] },
  { abr: "CK-MB", sens: [
    { nom: "Créatine Kinase MB", texte: "Partie de la créatine kinase qui vient surtout du cœur.", type: "Labos", specialite: "Cardiologie", anglais: "Creatine Kinase-MB (CK-MB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cr%C3%A9atine%20kinase" }
  ] },
  { abr: "Cl", sens: [
    { nom: "Chlore", texte: "Sel minéral du sang (chlorure), qui aide à garder l'équilibre de l'eau et des acides.", type: "Labos", specialite: "Néphrologie", anglais: "Chloride (Cl)", appele: "chlorure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chlore" }
  ] },
  { abr: "ClCr", aussi: ["Cl Cr"], sens: [
    { nom: "Clairance de la Créatinine", texte: "Test qui mesure la capacité des reins à nettoyer le sang.", type: "Labos", specialite: "Néphrologie", anglais: "Creatinine Clearance (CrCl)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=clairance%20de%20la%20cr%C3%A9atinine" }
  ] },
  { abr: "CLSC", aussi: ["C.L.S.C."], sens: [
    { nom: "Centre Local de Services Communautaires", texte: "Établissement public qui offre des soins et des services de santé près de chez soi.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "CM", aussi: ["C.M."], sens: [
    { nom: "Conseil Multidisciplinaire", texte: "Conseil qui réunit les professionnels de la santé d'un établissement et s'occupe de la qualité des services.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "cm", sens: [
    { nom: "Centimètre", texte: "Unité de longueur : dix millimètres.", type: "Général", specialite: "Général", anglais: "Centimetre (cm)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/centim%c3%a8tre/14117" }
  ] },
  { abr: "CMDP", aussi: ["C.M.D.P."], sens: [
    { nom: "Conseil des Médecins, Dentistes et Pharmaciens", texte: "Conseil qui veille à la qualité des soins donnés par ces professionnels dans un établissement.", type: "Administratif", specialite: "Général", anglais: "Council of Physicians, Dentists and Pharmacists", verifie: true }
  ] },
  { abr: "CMI", aussi: ["C.M.I."], sens: [
    { nom: "Concentration Minimale Inhibitrice", texte: "Plus petite quantité d'antibiotique qui empêche une bactérie de se multiplier.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Minimum Inhibitory Concentration (MIC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=concentration%20minimale%20inhibitrice" }
  ] },
  { abr: "CMQ", sens: [
    { nom: "Collège des Médecins du Québec", texte: "Ordre professionnel qui encadre les médecins du Québec et protège le public.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "CMV", aussi: ["C.M.V."], sens: [
    { nom: "CytoMégaloVirus", texte: "Virus très fréquent, dangereux surtout pour le fœtus et les personnes aux défenses faibles.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Cytomegalovirus (CMV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cytom%C3%A9galovirus" }
  ] },
  { abr: "CNESST", aussi: ["C.N.E.S.S.T."], sens: [
    { nom: "Commission des Normes, de l'Équité, de la Santé et de la Sécurité du Travail", texte: "Organisme du Québec qui s'occupe entre autres des accidents du travail.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "CO", aussi: ["C.O."], sens: [
    { nom: "Monoxyde de Carbone", texte: "Gaz toxique, sans odeur ni couleur.", type: "Labos", specialite: "Pneumologie", anglais: "Carbon Monoxide (CO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=monoxyde%20de%20carbone" },
    { nom: "Cardiac Output", texte: "Nom anglais du débit cardiaque : quantité de sang que le cœur pompe chaque minute.", type: "Examen", specialite: "Cardiologie", appele: "débit cardiaque", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20cardiaque" },
    { nom: "Conduction Osseuse", texte: "Transmission du son par les os du crâne, mesurée pendant un test d'audition.", type: "Examen", specialite: "ORL", anglais: "Bone Conduction (BC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=conduction%20osseuse" },
    { nom: "Contraception Orale", texte: "Pilule qui empêche une grossesse.", type: "Médication", specialite: "Gynécologie", anglais: "Oral Contraceptive (OC)", appelee: "contraceptif oral", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=contraception%20orale" },
    { nom: "Cordon Ombilical", texte: "Cordon qui relie le bébé au placenta.", type: "Anatomie", specialite: "Gynécologie", anglais: "Umbilical Cord", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cordon%20ombilical" }
  ] },
  { abr: "Co", sens: [
    { nom: "Cobalt", texte: "Métal présent dans la vitamine B12.", type: "Général", specialite: "Général", anglais: "Cobalt (Co)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cobalt" }
  ] },
  { abr: "co.", aussi: ["cp", "CP"], sens: [
    { nom: "COmprimé", texte: "Médicament en petite pastille à avaler.", type: "Médication", specialite: "Général", anglais: "Tablet (tab)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=comprim%C3%A9" }
  ] },
  { abr: "CO2", aussi: ["CO₂"], sens: [
    { nom: "Dioxyde de Carbone", texte: "Gaz que le corps produit et rejette en expirant.", type: "Labos", specialite: "Pneumologie", anglais: "Carbon Dioxide (CO2)", appele: "gaz carbonique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dioxyde%20de%20carbone" }
  ] },
  { abr: "Coag.", sens: [
    { nom: "Coagulation", texte: "Transformation du sang liquide en caillot, pour arrêter un saignement.", type: "Labos", specialite: "Hémato-Onco", anglais: "Coagulation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coagulation" },
    { nom: "Coagulogramme", texte: "Analyses de sang qui vérifient si le sang coagule bien.", type: "Labos", specialite: "Hémato-Onco", anglais: "Coagulation Panel", verifie: true }
  ] },
  { abr: "COM", aussi: ["C.O.M."], sens: [
    { nom: "Claquement d'Ouverture Mitrale", texte: "Bruit du cœur entendu quand la valve mitrale rétrécie s'ouvre.", type: "Examen", specialite: "Cardiologie", anglais: "Opening Snap", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=claquement%20d%27ouverture%20mitrale" }
  ] },
  { abr: "Cons. ext.", sens: [
    { nom: "Consultation Externe", texte: "Rendez-vous à l'hôpital sans y être hospitalisé.", type: "Administratif", specialite: "Général", anglais: "Outpatient Visit", verifie: true }
  ] },
  { abr: "COPD", aussi: ["C.O.P.D."], sens: [
    { nom: "Chronic Obstructive Pulmonary Disease", texte: "Nom anglais de la MPOC : maladie durable des poumons qui gêne le passage de l'air.", type: "Diagnostic", specialite: "Pneumologie", appelee: "maladie pulmonaire obstructive chronique (MPOC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchopneumopathie%20chronique%20obstructive" }
  ] },
  { abr: "Coq.", sens: [
    { nom: "Coqueluche", texte: "Infection très contagieuse des voies respiratoires, avec de fortes quintes de toux.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Pertussis (Whooping Cough)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coqueluche" }
  ] },
  { abr: "Coronaro", sens: [
    { nom: "Coronarographie", texte: "Radiographie des artères du cœur, après l'injection d'un produit.", type: "Examen", specialite: "Cardiologie", anglais: "Coronary Angiography", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coronarographie" }
  ] },
  { abr: "CP", aussi: ["C.P."], sens: [
    { nom: "Chambre Postérieure", texte: "Petit espace de l'œil situé entre l'iris et le cristallin.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Posterior Chamber (PC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chambre%20post%C3%A9rieure" },
    { nom: "Colporraphie Postérieure", texte: "Opération qui répare la paroi arrière du vagin.", type: "Intervention", specialite: "Gynécologie", anglais: "Posterior Colporrhaphy", verifie: true }
  ] },
  { abr: "CPA", aussi: ["C.P.A."], sens: [
    { nom: "Cœur Pulmonaire Aigu", texte: "Côté droit du cœur soudainement surchargé, souvent à cause d'un caillot dans le poumon.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Acute Cor Pulmonale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coeur%20pulmonaire" }
  ] },
  { abr: "CPAP", aussi: ["C.P.A.P."], sens: [
    { nom: "Continuous Positive Airway Pressure", texte: "Nom anglais de la pression positive continue : de l'air envoyé par un masque garde les voies respiratoires ouvertes.", type: "Intervention", specialite: "Pneumologie", appelee: "pression positive continue (PPC)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/apn%C3%A9e-du-sommeil/apn%C3%A9e-du-sommeil" }
  ] },
  { abr: "CPC", aussi: ["C.P.C."], sens: [
    { nom: "Cœur Pulmonaire Chronique", texte: "Côté droit du cœur grossi et affaibli par une maladie durable des poumons.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Chronic Cor Pulmonale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coeur%20pulmonaire" }
  ] },
  { abr: "CPK", aussi: ["C.P.K."], sens: [
    { nom: "Créatine PhosphoKinase", texte: "Ancien nom de la créatine kinase, une enzyme des muscles.", type: "Labos", specialite: "Cardiologie", anglais: "Creatine Phosphokinase (CPK)", appelee: "créatine kinase (CK)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cr%C3%A9atine%20kinase" }
  ] },
  { abr: "CPM", aussi: ["C.P.M."], sens: [
    { nom: "Colite PseudoMembraneuse", texte: "Inflammation grave du gros intestin, causée le plus souvent par la bactérie C. difficile.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Pseudomembranous Colitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=colite%20pseudomembraneuse" }
  ] },
  { abr: "CPP", aussi: ["C.P.P."], sens: [
    { nom: "Coagulogramme Simple", texte: "Trois analyses de la coagulation : céphaline, temps de prothrombine et plaquettes.", type: "Labos", specialite: "Hémato-Onco", anglais: "Basic Coagulation Panel", appele: "céphaline, prothrombine, plaquettes", verifie: true }
  ] },
  { abr: "CPPB", aussi: ["C.P.P.B."], sens: [
    { nom: "Continuous Positive Pressure Breathing", texte: "Nom anglais d'une respiration aidée par une pression d'air continue.", type: "Intervention", specialite: "Pneumologie", appelee: "respiration en pression positive continue", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/apn%C3%A9e-du-sommeil/apn%C3%A9e-du-sommeil" }
  ] },
  { abr: "CPRE", aussi: ["C.P.R.E."], sens: [
    { nom: "CholangioPancréatographie Rétrograde Endoscopique", texte: "Examen des canaux de la bile et du pancréas, fait avec une caméra passée par la bouche. Il permet aussi de retirer des pierres.", type: "Examen", specialite: "Gastrologie", anglais: "Endoscopic Retrograde Cholangiopancreatography (ERCP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cholangiopancr%C3%A9atographie%20r%C3%A9trograde%20endoscopique" }
  ] },
  { abr: "CPRM", sens: [
    { nom: "CholangioPancréatographie par Résonance Magnétique", texte: "IRM qui montre les canaux du foie et du pancréas.", type: "Examen", specialite: "Gastrologie", anglais: "Magnetic Resonance Cholangiopancreatography (MRCP)", appelee: "bili-IRM", verifie: true }
  ] },
  { abr: "CPS", sens: [
    { nom: "Centre de Prévention du Suicide", texte: "Organisme qui offre de l'aide aux personnes en détresse et à leurs proches.", type: "Général", specialite: "Psychiatrie", anglais: "Suicide Prevention Centre", verifie: true },
    { nom: "Compendium des Produits et Spécialités Pharmaceutiques", texte: "Répertoire canadien des médicaments.", type: "Médication", specialite: "Général", anglais: "Compendium of Pharmaceuticals and Specialties (CPS)", appele: "compendium des produits pharmaceutiques", verifie: true }
  ] },
  { abr: "CPSC", sens: [
    { nom: "Cancer de la Prostate Sensible à la Castration", texte: "Cancer de la prostate qui ralentit quand on diminue la testostérone.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Castration-Sensitive Prostate Cancer (CSPC)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/cancer/cancers-du-rein-et-des-voies-g%C3%A9nitales-et-urinaires/cancer-de-la-prostate" }
  ] },
  { abr: "CPZ", aussi: ["C.P.Z."], sens: [
    { nom: "ChlorPromaZine", texte: "Médicament antipsychotique, utilisé aussi contre les nausées graves.", type: "Médication", specialite: "Psychiatrie", anglais: "Chlorpromazine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chlorpromazine" }
  ] },
  { abr: "C/R", sens: [
    { nom: "Chaise Roulante", texte: "Fauteuil roulant.", type: "Général", specialite: "Physiatrie", anglais: "Wheelchair", appelee: "fauteuil roulant", verifie: true }
  ] },
  { abr: "CR", aussi: ["C.R."], sens: [
    { nom: "Capacité Résiduelle", texte: "Air qui reste dans les poumons après avoir expiré le plus possible.", type: "Examen", specialite: "Pneumologie", anglais: "Residual Capacity", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20r%C3%A9siduel" },
    { nom: "Correspondance Rétinienne", texte: "Façon dont les deux yeux travaillent ensemble pour former une seule image.", type: "Examen", specialite: "Ophtalmologie", anglais: "Retinal Correspondence", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=correspondance%20r%C3%A9tinienne" }
  ] },
  { abr: "Cr", sens: [
    { nom: "Créatinine", texte: "Déchet des muscles éliminé par les reins. Sa mesure montre si les reins fonctionnent bien.", type: "Labos", specialite: "Néphrologie", anglais: "Creatinine (Cr)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cr%C3%A9atinine" }
  ] },
  { abr: "Cr Ac", sens: [
    { nom: "Croupette avec Air Comprimé", texte: "Petite tente humide placée au-dessus du lit d'un enfant, alimentée en air.", type: "Intervention", specialite: "Pédiatrie", anglais: "Croup Tent with Compressed Air", verifie: true }
  ] },
  { abr: "CRAO", sens: [
    { nom: "Occlusion de l'Artère Centrale de la Rétine", texte: "Blocage soudain de l'artère de la rétine, avec perte de vision d'un œil. C'est une urgence.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Central Retinal Artery Occlusion (CRAO)", appelee: "OACR", verifie: true }
  ] },
  { abr: "CRD", sens: [
    { nom: "Centre de Réadaptation en Dépendance", texte: "Centre qui aide les personnes ayant un problème d'alcool, de drogue ou de jeu.", type: "Administratif", specialite: "Psychiatrie", verifie: true }
  ] },
  { abr: "Cr O2", sens: [
    { nom: "Croupette avec Oxygène", texte: "Petite tente humide placée au-dessus du lit d'un enfant, alimentée en oxygène.", type: "Intervention", specialite: "Pédiatrie", anglais: "Croup Tent with Oxygen", verifie: true }
  ] },
  { abr: "Cr O2S + Hs", sens: [
    { nom: "Croupette avec Oxygène à la Sieste et au Coucher", texte: "Petite tente avec oxygène, utilisée seulement quand l'enfant dort.", type: "Intervention", specialite: "Pédiatrie", verifie: true }
  ] },
  { abr: "CREST", aussi: ["C.R.E.S.T."], sens: [
    { nom: "Calcinose, Raynaud, Atteinte Œsophagienne (Esophagus), Sclérodactylie, Télangiectasie", texte: "Forme limitée de la sclérodermie, une maladie qui durcit la peau. Le nom réunit ses cinq signes.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "CREST Syndrome", appele: "syndrome CREST", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20CREST" }
  ] },
  { abr: "CRF", aussi: ["C.R.F."], sens: [
    { nom: "Capacité Résiduelle Fonctionnelle", texte: "Air qui reste dans les poumons après une expiration normale.", type: "Examen", specialite: "Pneumologie", anglais: "Functional Residual Capacity (FRC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capacit%C3%A9%20r%C3%A9siduelle%20fonctionnelle" }
  ] },
  { abr: "CRP", aussi: ["C.R.P."], sens: [
    { nom: "Protéine C Réactive", texte: "Protéine du sang qui augmente quand il y a une inflammation ou une infection.", type: "Labos", specialite: "Med Interne", anglais: "C-Reactive Protein (CRP)", verifie: true }
  ] },
  { abr: "CS", aussi: ["C.S."], sens: [
    { nom: "CétoStéroïdes", texte: "Produits de certaines hormones, mesurés surtout dans l'urine.", type: "Labos", specialite: "Endocrinologie", anglais: "Ketosteroids", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%A9tost%C3%A9ro%C3%AFde" }
  ] },
  { abr: "CSS", aussi: ["C.S.S."], sens: [
    { nom: "Centre des Services Sociaux", texte: "Ancien établissement du Québec qui offrait des services sociaux.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "Cst", aussi: ["Cste"], sens: [
    { nom: "Constant, Constante", texte: "Qui ne change pas.", type: "Général", specialite: "Général", anglais: "Constant", verifie: true }
  ] },
  { abr: "CT", aussi: ["C.T."], sens: [
    { nom: "Cholestérol Total", texte: "Quantité de tout le cholestérol présent dans le sang.", type: "Labos", specialite: "Med Interne", anglais: "Total Cholesterol (TC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cholest%C3%A9rol" },
    { nom: "Côlon Transverse", texte: "Partie du gros intestin qui traverse le haut du ventre.", type: "Anatomie", specialite: "Gastrologie", anglais: "Transverse Colon", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%B4lon%20transverse" },
    { nom: "Corps Thyroïde", texte: "Glande située à l'avant du cou, qui règle la vitesse du corps.", type: "Anatomie", specialite: "Endocrinologie", anglais: "Thyroid Gland", appele: "glande thyroïde", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glande%20thyro%C3%AFde" },
    { nom: "Tomodensitométrie", texte: "Examen aux rayons X qui montre l'intérieur du corps en tranches.", type: "Examen", specialite: "Général", anglais: "Computed Tomography (CT)", appelee: "scanner, TDM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" }
  ] },
  { abr: "CTF", aussi: ["C.T.F.", "CTT"], sens: [
    { nom: "Capacité Totale de Fixation du Fer", texte: "Analyse de sang qui aide à savoir si le corps manque de fer.", type: "Labos", specialite: "Hémato-Onco", anglais: "Total Iron-Binding Capacity (TIBC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capacit%C3%A9%20totale%20de%20fixation%20du%20fer" }
  ] },
  { abr: "CTS", aussi: ["C.T.S."], sens: [
    { nom: "Lecture avec Règle Trouée", texte: "Vision mesurée à travers de petits trous, pour savoir si des lunettes aideraient.", type: "Examen", specialite: "Ophtalmologie", anglais: "Pinhole Visual Acuity", appelee: "trou sténopéique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trou%20st%C3%A9nop%C3%A9ique" }
  ] },
  { abr: "CU", aussi: ["C.U."], sens: [
    { nom: "Colite Ulcéreuse", texte: "Maladie qui cause une inflammation et des plaies dans le gros intestin.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Ulcerative Colitis (UC)", appelee: "rectocolite hémorragique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rectocolite%20h%C3%A9morragique" },
    { nom: "Contractions Utérines", texte: "Muscle de l'utérus qui se serre, surtout pendant l'accouchement.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Uterine Contractions", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=contraction%20ut%C3%A9rine" }
  ] },
  { abr: "Cu", sens: [
    { nom: "Cuivre", texte: "Métal dont le corps a besoin en très petite quantité.", type: "Labos", specialite: "Med Interne", anglais: "Copper (Cu)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cuivre" }
  ] },
  { abr: "CUI", aussi: ["C.U.I."], sens: [
    { nom: "Colite Ulcéreuse Idiopathique", texte: "Autre nom de la colite ulcéreuse. « Idiopathique » veut dire que la cause n'est pas connue.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Ulcerative Colitis (UC)", appelee: "colite ulcéreuse (CU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rectocolite%20h%C3%A9morragique" }
  ] },
  { abr: "Cult.", sens: [
    { nom: "Culture", texte: "Test de laboratoire qui fait pousser les microbes d'un échantillon pour les identifier.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Culture", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=culture" }
  ] },
  { abr: "CV", aussi: ["C.V."], sens: [
    { nom: "Capacité Vitale", texte: "Plus grande quantité d'air qu'on peut expirer après avoir rempli ses poumons.", type: "Examen", specialite: "Pneumologie", anglais: "Vital Capacity (VC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capacit%C3%A9%20vitale" },
    { nom: "CardioVasculaire", texte: "Qui concerne le cœur et les vaisseaux.", type: "Anatomie", specialite: "Cardiologie", anglais: "Cardiovascular (CV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cardiovasculaire" },
    { nom: "Champ Visuel", texte: "Tout ce que l'œil voit sans bouger.", type: "Examen", specialite: "Ophtalmologie", anglais: "Visual Field (VF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=champ%20visuel" },
    { nom: "Charge Virale", texte: "Quantité de virus présente dans le sang.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Viral Load (VL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=charge%20virale" },
    { nom: "Closing Volume", texte: "Nom anglais du volume de fermeture : air encore dans les poumons quand les petites bronches commencent à se fermer.", type: "Examen", specialite: "Pneumologie", appele: "volume de fermeture", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20de%20fermeture" }
  ] },
  { abr: "CVF", aussi: ["C.V.F."], sens: [
    { nom: "Capacité Vitale Forcée", texte: "Quantité d'air expirée le plus fort et le plus vite possible.", type: "Examen", specialite: "Pneumologie", anglais: "Forced Vital Capacity (FVC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capacit%C3%A9%20vitale%20forc%C3%A9e" }
  ] },
  { abr: "CVID", sens: [
    { nom: "Déficit Immunitaire Commun Variable", texte: "Maladie où le corps fabrique trop peu d'anticorps, ce qui cause des infections à répétition.", type: "Diagnostic", specialite: "Immuno-Allergie", anglais: "Common Variable Immunodeficiency (CVID)", appele: "DICV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9ficit%20immunitaire%20commun%20variable" }
  ] },
  { abr: "Cx", aussi: ["C.X."], sens: [
    { nom: "Artère CirconfleXe", texte: "Branche de l'artère coronaire gauche, qui fait le tour du côté gauche du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Circumflex Artery (LCx)", appelee: "circonflexe", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20circonflexe" },
    { nom: "Col de l'Utérus", texte: "Partie basse de l'utérus, qui s'ouvre dans le vagin.", type: "Anatomie", specialite: "Gynécologie", anglais: "Cervix", appele: "col cervical utérin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=col%20de%20l%27ut%C3%A9rus" },
    { nom: "CorteX", texte: "Couche extérieure d'un organe, surtout du cerveau.", type: "Anatomie", specialite: "Neurologie", anglais: "Cortex", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cortex%20c%C3%A9r%C3%A9bral" }
  ] },
  { abr: "Cysto.", sens: [
    { nom: "Cystogramme", texte: "Radiographie de la vessie remplie d'un produit.", type: "Examen", specialite: "Urologie", anglais: "Cystogram", appele: "cystographie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cystographie" },
    { nom: "Cystoscopie", texte: "Examen de l'intérieur de la vessie avec une petite caméra.", type: "Examen", specialite: "Urologie", anglais: "Cystoscopy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cystoscopie" }
  ] },
  { abr: "Cyto.", sens: [
    { nom: "Cytologie", texte: "Étude des cellules au microscope, pour chercher une maladie.", type: "Labos", specialite: "Général", anglais: "Cytology", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cytologie" }
  ] },

  /* ----- Les mots de la lettre C : des termes qui ne sont pas des abréviations ----- */

  { abr: "Caillot", sens: [
    { nom: "Masse de Sang Durci", texte: "Dans un vaisseau ou sur une plaie.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=caillot" }
  ] },
  { abr: "Calcémie", sens: [
    { nom: "Quantité de Calcium dans le Sang", type: "Labos", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=calc%C3%A9mie" }
  ] },
  { abr: "Cancer", sens: [
    { nom: "Maladie où des Cellules se Multiplient Sans Contrôle", texte: "Elles peuvent se répandre dans le corps.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cancer" }
  ] },
  { abr: "Cancer de la bouche", sens: [
    { nom: "Cancer des Lèvres, de la Langue ou de l'Intérieur de la Bouche", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/cancer/cancers-de-la-bouche-du-nez-et-de-la-gorge/cancer-de-la-bouche-et-de-la-gorge" }
  ] },
  { abr: "Cancer de la vulve", sens: [
    { nom: "Cancer des Organes Génitaux Externes de la Femme", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cancer%20de%20la%20vulve" }
  ] },
  { abr: "Cancer de l'estomac", sens: [
    { nom: "Cancer qui Commence dans la Paroi de l'Estomac", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cancer%20de%20l%27estomac" }
  ] },
  { abr: "Cancer de l'œsophage", sens: [
    { nom: "Cancer du Tube qui Relie la Bouche à l'Estomac", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cancer%20de%20l%27oesophage" }
  ] },
  { abr: "Cancer du nez", sens: [
    { nom: "Cancer de l'Intérieur du Nez ou des Sinus", type: "Diagnostic", specialite: "ORL", verifie: true }
  ] },
  { abr: "Cancer du poumon", sens: [
    { nom: "Cancer qui Commence dans les Poumons ou les Bronches", texte: "Le plus souvent lié au tabac.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cancer%20bronchopulmonaire" }
  ] },
  { abr: "Cancérogenèse", sens: [
    { nom: "Étapes par Lesquelles une Cellule Normale Devient Cancéreuse", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/canc%c3%a9rogen%c3%a8se/12641" }
  ] },
  { abr: "Capillaire", sens: [
    { nom: "Vaisseau Sanguin Très Fin", texte: "Aussi : qui concerne les cheveux.", type: "Anatomie", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capillaire" }
  ] },
  { abr: "Capsulite rétractile de l'épaule", sens: [
    { nom: "Épaule Raide et Douloureuse", texte: "L'enveloppe de l'articulation s'est resserrée. Aussi appelée épaule gelée.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=capsulite%20r%C3%A9tractile" }
  ] },
  { abr: "Carcinome basocellulaire", sens: [
    { nom: "Cancer de la Peau le Plus Fréquent", texte: "Il grandit lentement et se répand rarement.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carcinome%20basocellulaire" }
  ] },
  { abr: "Carcinome épidermoïde", sens: [
    { nom: "Cancer des Cellules Plates de la Peau ou de Certains Organes", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carcinome%20%C3%A9pidermo%C3%AFde" }
  ] },
  { abr: "Cardiaque", sens: [
    { nom: "Qui Concerne le Cœur", type: "Anatomie", specialite: "Cardiologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/cardiaque/13218" }
  ] },
  { abr: "Cardio-", aussi: ["Cardi-"], sens: [
    { nom: "Cœur", texte: "Exemples : cardiopathie, cardiologie.", type: "Anatomie", specialite: "Cardiologie", verifie: true }
  ] },
  { abr: "Cardiopathie", sens: [
    { nom: "Maladie du Cœur", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cardiopathie" }
  ] },
  { abr: "Cardiovasculaire", sens: [
    { nom: "Qui Concerne le Cœur et les Vaisseaux", type: "Anatomie", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cardiovasculaire" }
  ] },
  { abr: "Carence", sens: [
    { nom: "Manque d'une Substance Nécessaire", texte: "Comme une vitamine ou le fer.", type: "Diagnostic", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carence" }
  ] },
  { abr: "Cartilage", sens: [
    { nom: "Tissu Lisse et Souple qui Recouvre le Bout des Os", texte: "Dans les articulations.", type: "Anatomie", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cartilage" }
  ] },
  { abr: "Cataplexie", sens: [
    { nom: "Perte Soudaine de la Force des Muscles", texte: "Souvent provoquée par une émotion. Associée à la narcolepsie.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/cataplexie/13737" }
  ] },
  { abr: "Cataracte", sens: [
    { nom: "Cristallin de l'Œil Devenu Opaque", texte: "La vue devient floue.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cataracte" }
  ] },
  { abr: "Catatonie", sens: [
    { nom: "État où la Personne Bouge Très Peu ou Reste Figée", texte: "Elle réagit peu.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=catatonie" }
  ] },
  { abr: "Catécholamines", sens: [
    { nom: "Hormones Comme l'Adrénaline, la Noradrénaline et la Dopamine", texte: "Elles peuvent être élevées avec certaines tumeurs.", type: "Labos", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cat%C3%A9cholamine" }
  ] },
  { abr: "Cathéter", sens: [
    { nom: "Petit Tube Souple Placé dans un Vaisseau ou un Organe", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cath%C3%A9ter" }
  ] },
  { abr: "Cathéter artériel", sens: [
    { nom: "Petit Tube Placé dans une Artère", texte: "Surtout pour surveiller la pression et faire des prises de sang.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cath%C3%A9ter%20art%C3%A9riel" }
  ] },
  { abr: "Cathéter veineux central", sens: [
    { nom: "Petit Tube Placé dans une Grosse Veine qui Mène au Cœur", texte: "Pour les prises de sang et les médicaments.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cath%C3%A9ter%20veineux%20central" }
  ] },
  { abr: "Cécité", sens: [
    { nom: "Perte Complète ou Presque Complète de la Vue", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%A9cit%C3%A9" }
  ] },
  { abr: "Cellules souches hématopoïétiques", sens: [
    { nom: "Cellules de la Moelle Osseuse qui Fabriquent les Cellules du Sang", type: "Anatomie", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cellule%20souche%20h%C3%A9matopo%C3%AF%C3%A9tique" }
  ] },
  { abr: "Céphalée", sens: [
    { nom: "Mal de Tête", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%A9phal%C3%A9e" }
  ] },
  { abr: "Céphalées sentinelles", sens: [
    { nom: "Maux de Tête Soudains et Inhabituels", texte: "Ils peuvent annoncer la rupture d'un anévrisme du cerveau. Il faut consulter d'urgence.", type: "Diagnostic", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Céphalo-", sens: [
    { nom: "Tête", texte: "Exemple : céphalée, un mal de tête.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Cérébell-", sens: [
    { nom: "Cervelet", texte: "Exemple : cérébelleux, qui concerne le cervelet.", type: "Anatomie", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Cérébral", sens: [
    { nom: "Qui Concerne le Cerveau", type: "Anatomie", specialite: "Neurologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/c%c3%a9r%c3%a9bral/14251" }
  ] },
  { abr: "Cérébro-", sens: [
    { nom: "Cerveau", texte: "Exemple : cérébrovasculaire, qui concerne les vaisseaux du cerveau.", type: "Anatomie", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Cervical", sens: [
    { nom: "Qui Concerne le Cou", texte: "Ou parfois le col de l'utérus.", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cervical" }
  ] },
  { abr: "Cervicarthrose", sens: [
    { nom: "Arthrose des Articulations du Cou", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cervicarthrose" }
  ] },
  { abr: "Cervico-", sens: [
    { nom: "Cou, Nuque ou Col de l'Utérus", texte: "Exemple : cervicarthrose, arthrose du cou.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Cervico-brachialgie", sens: [
    { nom: "Douleur qui Part du Cou et Descend dans le Bras", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9vralgie%20cervicobrachiale" }
  ] },
  { abr: "Césarienne", sens: [
    { nom: "Naissance par une Ouverture du Ventre et de l'Utérus", type: "Intervention", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%A9sarienne" }
  ] },
  { abr: "Chalazion", sens: [
    { nom: "Petite Bosse sur la Paupière", texte: "Causée par une glande bouchée.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chalazion" }
  ] },
  { abr: "Chambre implantable", sens: [
    { nom: "Petit Boîtier Placé Sous la Peau et Relié à une Veine", texte: "Pour donner des médicaments et faire des prises de sang.", type: "Intervention", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Chimiothérapie", sens: [
    { nom: "Traitement par des Médicaments qui Détruisent les Cellules Cancéreuses", type: "Médication", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chimioth%C3%A9rapie" }
  ] },
  { abr: "Chiro-", aussi: ["Chir-"], sens: [
    { nom: "Main", texte: "Exemple : chiromégalie, des mains trop grosses.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Chirurgie curative de l'épilepsie", sens: [
    { nom: "Opération qui Enlève la Zone du Cerveau à l'Origine des Crises", texte: "Le but est de les faire disparaître.", type: "Intervention", specialite: "Neurochirurgie", verifie: true }
  ] },
  { abr: "Chirurgie palliative de l'épilepsie", sens: [
    { nom: "Opération qui Rend les Crises Moins Fréquentes ou Moins Fortes", texte: "Sans les faire disparaître.", type: "Intervention", specialite: "Neurochirurgie", verifie: true }
  ] },
  { abr: "Chlamydia", sens: [
    { nom: "Bactérie Transmise par les Relations Sexuelles", texte: "Elle cause une infection souvent sans symptômes.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chlamydia%20trachomatis" }
  ] },
  { abr: "Choc anaphylactique", sens: [
    { nom: "Réaction Allergique Très Grave", texte: "Avec une chute de la pression artérielle. C'est une urgence.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=choc%20anaphylactique" }
  ] },
  { abr: "Choc cardiogénique", sens: [
    { nom: "Le Cœur n'Arrive Plus à Pomper Assez de Sang", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=choc%20cardiog%C3%A9nique" }
  ] },
  { abr: "Choc cytokinique", sens: [
    { nom: "Réaction Excessive du Système de Défense", texte: "Il libère trop de substances inflammatoires.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true }
  ] },
  { abr: "Choc hémorragique", sens: [
    { nom: "Chute Grave de la Circulation Causée par une Perte de Sang", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=choc%20h%C3%A9morragique" }
  ] },
  { abr: "Choc obstructif", sens: [
    { nom: "Chute Grave de la Circulation, Parce que Quelque Chose Bloque le Sang", texte: "Comme un gros caillot dans le poumon.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9tat%20de%20choc" }
  ] },
  { abr: "Choc septique", sens: [
    { nom: "Infection Très Grave qui Fait Chuter la Pression Artérielle", texte: "Elle menace les organes.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=choc%20septique" }
  ] },
  { abr: "Cholangiocarcinome", sens: [
    { nom: "Cancer des Canaux de la Bile", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cholangiocarcinome" }
  ] },
  { abr: "Cholécyst-", sens: [
    { nom: "Vésicule Biliaire", texte: "Exemple : cholécystectomie, opération qui enlève la vésicule biliaire.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Cholestérol sanguin", sens: [
    { nom: "Graisse Présente dans le Sang", type: "Labos", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cholest%C3%A9rol" }
  ] },
  { abr: "Chondro-", sens: [
    { nom: "Cartilage", texte: "Exemple : chondromalacie, un ramollissement du cartilage.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Chondrosarcome", sens: [
    { nom: "Cancer Formé de Cellules de Cartilage", texte: "Il touche surtout les os.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chondrosarcome" }
  ] },
  { abr: "Chorioamniotite", sens: [
    { nom: "Infection des Membranes et du Liquide qui Entourent le Bébé", texte: "Pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chorioamniotite" }
  ] },
  { abr: "Chronique", sens: [
    { nom: "Qui Dure Longtemps", texte: "Contrairement à « aigu ».", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/chronique/15835" }
  ] },
  { abr: "Cinétose", sens: [
    { nom: "Mal des Transports", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cin%C3%A9tose" }
  ] },
  { abr: "Cirrhose", sens: [
    { nom: "Foie Devenu Dur et Plein de Cicatrices", texte: "C'est une maladie grave.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-foie-et-de-la-v%C3%A9sicule-biliaire/fibrose-et-cirrhose-du-foie/cirrhose-du-foie" }
  ] },
  { abr: "Claustrophobie", sens: [
    { nom: "Peur des Endroits Fermés", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=claustrophobie" }
  ] },
  { abr: "Clavicule", sens: [
    { nom: "Os Entre l'Épaule et le Haut du Thorax", type: "Anatomie", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=clavicule" }
  ] },
  { abr: "Clinodactylie", sens: [
    { nom: "Doigt Courbé sur le Côté", texte: "Souvent le petit doigt.", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=clinodactylie" }
  ] },
  { abr: "Cloque", sens: [
    { nom: "Ampoule sur la Peau", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/cloque/16652" }
  ] },
  { abr: "Clostridium", sens: [
    { nom: "Famille de Bactéries", texte: "Certaines causent le tétanos ou le botulisme.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=clostridium" }
  ] },
  { abr: "Coagulation", sens: [
    { nom: "Transformation du Sang Liquide en Caillot", texte: "Pour arrêter un saignement.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coagulation" }
  ] },
  { abr: "Colo-", aussi: ["Col-"], sens: [
    { nom: "Côlon", texte: "Exemples : coloscopie, colite.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Col de l'utérus", sens: [
    { nom: "Partie Basse de l'Utérus, qui s'Ouvre dans le Vagin", type: "Anatomie", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=col%20de%20l%27ut%C3%A9rus" }
  ] },
  { abr: "Colique hépatique", sens: [
    { nom: "Forte Douleur Sous les Côtes à Droite", texte: "Une pierre bloque la sortie de la vésicule biliaire.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=colique%20h%C3%A9patique" }
  ] },
  { abr: "Côlon", sens: [
    { nom: "Gros Intestin", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%B4lon" }
  ] },
  { abr: "Colonisation bactérienne chronique de l'intestin grêle", sens: [
    { nom: "Trop de Bactéries dans le Petit Intestin", texte: "Cela cause des ballonnements et de la diarrhée.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-digestifs/malabsorption/prolif%C3%A9ration-bact%C3%A9rienne-dans-l-intestin-gr%C3%AAle-small-intestinal-bacterial-overgrowth-sibo" }
  ] },
  { abr: "Coma", sens: [
    { nom: "Perte de Conscience Profonde", texte: "On ne peut pas réveiller la personne.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coma" }
  ] },
  { abr: "Comorbidité", sens: [
    { nom: "Autre Maladie Présente en Même Temps que la Maladie Principale", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=comorbidit%C3%A9" }
  ] },
  { abr: "Complication", sens: [
    { nom: "Nouveau Problème Causé par une Maladie ou un Traitement", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/complication/17704" }
  ] },
  { abr: "Confluence", sens: [
    { nom: "Endroit où Deux Vaisseaux ou Deux Lésions se Rejoignent", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/confluence/18128" }
  ] },
  { abr: "Confusion", sens: [
    { nom: "État où la Personne Est Mêlée et Désorientée", texte: "Elle a de la difficulté à penser clairement.", type: "Diagnostic", specialite: "Gériatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=confusion%20mentale" }
  ] },
  { abr: "Congénital", sens: [
    { nom: "Présent à la Naissance", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cong%C3%A9nital" }
  ] },
  { abr: "Congestion", sens: [
    { nom: "Accumulation de Sang ou de Liquide dans une Partie du Corps", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=congestion" }
  ] },
  { abr: "Congestion nasale", sens: [
    { nom: "Nez Bouché", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=obstruction%20nasale" }
  ] },
  { abr: "Connectivite", sens: [
    { nom: "Maladie Auto-Immune du Tissu de Soutien du Corps", texte: "Comme le lupus.", type: "Diagnostic", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=connectivite" }
  ] },
  { abr: "Contagieux", sens: [
    { nom: "Qui se Transmet d'une Personne à l'Autre", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=contagieux" }
  ] },
  { abr: "Contraception", sens: [
    { nom: "Moyen d'Éviter une Grossesse", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=contraception" }
  ] },
  { abr: "Contre-indication", sens: [
    { nom: "Raison de Ne Pas Donner un Traitement", type: "Médication", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/contre-indication/18803" }
  ] },
  { abr: "Contusion", sens: [
    { nom: "Blessure Causée par un Coup", texte: "Le plus souvent sans coupure de la peau. Un bleu en est un exemple.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=contusion" }
  ] },
  { abr: "Convulsion", sens: [
    { nom: "Secousses Involontaires des Muscles", texte: "Souvent avec une perte de conscience.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=convulsion" }
  ] },
  { abr: "Convulsion hyperthermique", sens: [
    { nom: "Convulsion Causée par la Fièvre", texte: "Surtout chez les enfants de 6 mois à 5 ans. Aussi appelée convulsion fébrile.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-infantiles/troubles-neurologiques-chez-l-enfant/convulsions-f%C3%A9briles" }
  ] },
  { abr: "Coproculture", sens: [
    { nom: "Analyse des Selles Pour Trouver une Bactérie", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coproculture" }
  ] },
  { abr: "Coprologie", sens: [
    { nom: "Étude des Selles au Laboratoire", type: "Labos", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coprologie" }
  ] },
  { abr: "Coproscopie", sens: [
    { nom: "Examen des Selles", texte: "Au microscope ou à l'œil nu.", type: "Labos", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/coproscopie/19152" }
  ] },
  { abr: "Coqueluche", sens: [
    { nom: "Infection Très Contagieuse des Voies Respiratoires", texte: "Avec de fortes quintes de toux.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coqueluche" }
  ] },
  { abr: "Coronarien", sens: [
    { nom: "Qui Concerne les Artères du Cœur", type: "Anatomie", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coronarien" }
  ] },
  { abr: "Corps étranger", sens: [
    { nom: "Objet qui Ne Devrait Pas se Trouver dans le Corps", type: "Diagnostic", specialite: "Général", verifie: true }
  ] },
  { abr: "Cortico-", sens: [
    { nom: "Cortex", texte: "La couche extérieure du cerveau ou de la glande surrénale. Exemples : cortical, corticostéroïde.", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cortex%20c%C3%A9r%C3%A9bral" }
  ] },
  { abr: "Corticostéroïde", sens: [
    { nom: "Hormone qui Diminue Fortement l'Inflammation", texte: "Fabriquée par les glandes surrénales, ou médicament semblable.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cortico%C3%AFde" }
  ] },
  { abr: "Costo-", aussi: ["Cost-"], sens: [
    { nom: "Côte", texte: "Exemple : costal, qui concerne les côtes.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Coxo-", aussi: ["Cox-"], sens: [
    { nom: "Hanche", texte: "Exemple : coxarthrose, arthrose de la hanche.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Crampe abdominale", sens: [
    { nom: "Douleur au Ventre qui Serre", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/crampe/20164" }
  ] },
  { abr: "Craniectomie", sens: [
    { nom: "Opération qui Enlève un Morceau de l'Os du Crâne", type: "Intervention", specialite: "Neurochirurgie", verifie: true }
  ] },
  { abr: "Crânien", sens: [
    { nom: "Qui Concerne le Crâne", type: "Anatomie", specialite: "Neurologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/cr%c3%a2nien/20187" }
  ] },
  { abr: "Cranio-", sens: [
    { nom: "Crâne", texte: "Exemple : craniotomie, opération qui ouvre le crâne.", type: "Anatomie", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Craniopharyngiome", sens: [
    { nom: "Tumeur Bénigne Près de l'Hypophyse", texte: "À la base du cerveau.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=craniopharyngiome" }
  ] },
  { abr: "Craniotomie", sens: [
    { nom: "Opération qui Ouvre le Crâne", texte: "L'os est le plus souvent remis en place à la fin.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=craniotomie" }
  ] },
  { abr: "Créatorrhée", sens: [
    { nom: "Viande Mal Digérée dans les Selles", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cr%C3%A9atorrh%C3%A9e" }
  ] },
  { abr: "Crise", sens: [
    { nom: "Apparition ou Aggravation Soudaine d'une Maladie", texte: "Ou d'un symptôme.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=crise" }
  ] },
  { abr: "Croup", sens: [
    { nom: "Inflammation du Larynx Chez l'Enfant", texte: "Avec une toux qui ressemble à un aboiement.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=croup" }
  ] },
  { abr: "Cruro-", aussi: ["Crur-"], sens: [
    { nom: "Cuisse", texte: "Exemple : cruralgie, une douleur dans la cuisse.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "CT-scan", sens: [
    { nom: "Examen aux Rayons X qui Montre le Corps en Tranches", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" }
  ] },
  { abr: "Curable", sens: [
    { nom: "Qui Peut Être Guéri", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/curable/21126" }
  ] },
  { abr: "Curatif", sens: [
    { nom: "Qui Vise à Guérir", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/curatif/21138" }
  ] },
  { abr: "Cutané", sens: [
    { nom: "Qui Concerne la Peau", type: "Anatomie", specialite: "Dermatologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/cutan%c3%a9/21197" }
  ] },
  { abr: "Cyphose", sens: [
    { nom: "Courbure du Dos Vers l'Avant", texte: "Trop prononcée, elle donne un dos rond.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cyphose" }
  ] },
  { abr: "Cysto-", aussi: ["Cyst-"], sens: [
    { nom: "Vessie, Poche", texte: "Exemple : cystite, une inflammation de la vessie.", type: "Anatomie", specialite: "Urologie", verifie: true }
  ] },
  { abr: "Cytaphérèse", sens: [
    { nom: "Technique qui Retire Certaines Cellules du Sang", texte: "Le reste du sang est redonné à la personne.", type: "Intervention", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cytaph%C3%A9r%C3%A8se" }
  ] },
  { abr: "Cyto-", sens: [
    { nom: "Cellule", texte: "Exemple : cytologie, l'étude des cellules.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Cytologie cervicale", sens: [
    { nom: "Test qui Examine des Cellules du Col de l'Utérus", texte: "Aussi appelé test Pap.", type: "Examen", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=frottis%20cervicovaginal" }
  ] },


  /* ===== 04 — LETTRE D ===== */

  { abr: "d", aussi: ["D", "Drt", "dr."], sens: [
    { nom: "Droit, Droite", texte: "Côté droit du corps.", type: "Général", specialite: "Général", anglais: "Right (R)", verifie: true },
    { nom: "Jour", texte: "Du latin « dies ». Période de 24 heures.", type: "Général", specialite: "Général", anglais: "Day", verifie: true }
  ] },
  { abr: "D", sens: [
    { nom: "Dioptrie", texte: "Unité qui indique la force d'un verre de lunettes.", type: "Examen", specialite: "Ophtalmologie", anglais: "Diopter (D)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dioptrie" }
  ] },
  { abr: "D4", sens: [
    { nom: "Quatrième Doigt", texte: "Le doigt situé à côté du petit doigt.", type: "Anatomie", specialite: "Orthopédie", anglais: "Ring Finger", appele: "annulaire", verifie: true }
  ] },
  { abr: "D dose", sens: [
    { nom: "Dose", texte: "Quantité d'un médicament à prendre en une fois.", type: "Médication", specialite: "Général", anglais: "Dose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dose" }
  ] },
  { abr: "D°", sens: [
    { nom: "Diarrhée", texte: "Selles liquides et fréquentes.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Diarrhea", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diarrh%C3%A9e" }
  ] },
  { abr: "D+", aussi: ["d+", "dl", "dlr"], sens: [
    { nom: "Douleur", texte: "Sensation désagréable ou pénible dans le corps.", type: "Diagnostic", specialite: "Général", anglais: "Pain", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=douleur" }
  ] },
  { abr: "D1, D2, etc.", aussi: ["D1-D2-etc."], sens: [
    { nom: "1re Vertèbre Dorsale, 2e Vertèbre Dorsale, Etc.", texte: "Os de la colonne situés dans le haut et le milieu du dos. Il y en a douze.", type: "Anatomie", specialite: "Orthopédie", anglais: "Thoracic Vertebrae (T1, T2)", appelee: "vertèbres thoraciques", verifie: true }
  ] },
  { abr: "D5 %", aussi: ["D5%"], sens: [
    { nom: "Dextrose 5 % dans l'Eau", texte: "Liquide sucré donné dans une veine.", type: "Médication", specialite: "Général", anglais: "Dextrose 5% in Water (D5W)", appele: "soluté", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glucose" }
  ] },
  { abr: "D5 % NaCl 0,9 %", aussi: ["D5% NaCl0.9%"], sens: [
    { nom: "Dextrose 5 % avec Chlorure de Sodium 0,9 %", texte: "Liquide sucré et salé donné dans une veine.", type: "Médication", specialite: "Général", anglais: "Dextrose 5% in Normal Saline (D5NS)", appele: "soluté", verifie: true }
  ] },
  { abr: "DA", aussi: ["D.A."], sens: [
    { nom: "Descendante Antérieure", texte: "Branche de l'artère coronaire gauche qui nourrit l'avant du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Anterior Descending Artery (LAD)", appelee: "artère interventriculaire antérieure (IVA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20interventriculaire%20ant%C3%A9rieure" },
    { nom: "Dermatite Atopique", texte: "Maladie de la peau qui cause des plaques rouges, sèches et qui piquent.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Atopic Dermatitis", appelee: "eczéma atopique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermatite%20atopique" }
  ] },
  { abr: "DAD", aussi: ["D.A.D."], sens: [
    { nom: "Déviation Axiale Droite", texte: "Signe sur l'électrocardiogramme : le signal du cœur penche vers la droite.", type: "Examen", specialite: "Cardiologie", anglais: "Right Axis Deviation (RAD)", verifie: true }
  ] },
  { abr: "DAG", aussi: ["D.A.G."], sens: [
    { nom: "Déviation Axiale Gauche", texte: "Signe sur l'électrocardiogramme : le signal du cœur penche vers la gauche.", type: "Examen", specialite: "Cardiologie", anglais: "Left Axis Deviation (LAD)", verifie: true }
  ] },
  { abr: "DAPAR", aussi: ["D.A.P.A.R."], sens: [
    { nom: "Déficit Pupillaire Afférent Relatif", texte: "Une pupille réagit moins à la lumière que l'autre, signe d'un problème du nerf de l'œil.", type: "Examen", specialite: "Ophtalmologie", anglais: "Relative Afferent Pupillary Defect (RAPD)", appele: "pupille de Marcus Gunn", verifie: true }
  ] },
  { abr: "DAST", sens: [
    { nom: "Test de Dépistage de la Toxicomanie", texte: "Questionnaire qui évalue les problèmes liés aux drogues.", type: "Examen", specialite: "Psychiatrie", anglais: "Drug Abuse Screening Test (DAST)", verifie: true }
  ] },
  { abr: "DAV", aussi: ["D.A.V."], sens: [
    { nom: "Dissociation AuriculoVentriculaire", texte: "Les oreillettes et les ventricules du cœur battent chacun à leur rythme.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrioventricular Dissociation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dissociation%20auriculoventriculaire" }
  ] },
  { abr: "DB", aussi: ["D.b."], sens: [
    { nom: "DiaBète", texte: "Maladie où il y a trop de sucre dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te" }
  ] },
  { abr: "dB", sens: [
    { nom: "DéciBel", texte: "Unité qui mesure la force d'un son.", type: "Examen", specialite: "ORL", anglais: "Decibel (dB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cibel" }
  ] },
  { abr: "DBI", aussi: ["D.b.I."], sens: [
    { nom: "DiaBète Insipide", texte: "Maladie rare qui fait uriner et boire énormément, sans lien avec le sucre.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetes Insipidus (DI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20insipide" }
  ] },
  { abr: "DBS", aussi: ["D.b.S."], sens: [
    { nom: "DiaBète Sucré", texte: "Nom complet du diabète courant : trop de sucre dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetes Mellitus (DM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20sucr%C3%A9" },
    { nom: "Deep Brain Stimulation", texte: "Nom anglais de la stimulation cérébrale profonde : de petits fils placés dans le cerveau envoient un courant, par exemple contre la maladie de Parkinson.", type: "Intervention", specialite: "Neurochirurgie", appelee: "stimulation cérébrale profonde", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stimulation%20c%C3%A9r%C3%A9brale%20profonde" }
  ] },
  { abr: "DC", aussi: ["D.C.", "D & C", "D. et C."], sens: [
    { nom: "Débit Cardiaque", texte: "Quantité de sang que le cœur pompe chaque minute.", type: "Examen", specialite: "Cardiologie", anglais: "Cardiac Output (CO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20cardiaque" },
    { nom: "Dilatation et Curetage", texte: "Intervention qui ouvre le col de l'utérus et en retire le contenu.", type: "Intervention", specialite: "Gynécologie", anglais: "Dilation and Curettage (D&C)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=curetage" }
  ] },
  { abr: "DCD", aussi: ["D.C.D."], sens: [
    { nom: "Décédé", texte: "Qui est mort. Les trois lettres se lisent « dé-cé-dé ».", type: "Général", specialite: "Général", anglais: "Deceased", verifie: true }
  ] },
  { abr: "DCL", aussi: ["D.C.L."], sens: [
    { nom: "Démence à Corps de Lewy", texte: "Maladie du cerveau qui touche la pensée et les mouvements, souvent avec des hallucinations.", type: "Diagnostic", specialite: "Gériatrie", anglais: "Lewy Body Dementia (LBD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9mence%20%C3%A0%20corps%20de%20Lewy" }
  ] },
  { abr: "DCMI", aussi: ["D.C.M.I."], sens: [
    { nom: "Dysfonctionnement Cérébral MInime", texte: "Ancien nom du trouble du déficit de l'attention avec ou sans hyperactivité (TDAH).", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Minimal Brain Dysfunction (MBD)", appele: "TDAH", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperactivit%C3%A9%20avec%20d%C3%A9ficit%20de%20l%27attention" }
  ] },
  { abr: "DCP", aussi: ["D.C.P."], sens: [
    { nom: "Disproportion CéphaloPelvienne", texte: "La tête du bébé est trop grosse pour passer dans le bassin de la mère.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Cephalopelvic Disproportion (CPD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=disproportion%20foetopelvienne" },
    { nom: "Dystocie CéphaloPelvienne", texte: "Accouchement difficile, parce que la tête du bébé passe mal dans le bassin.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Cephalopelvic Dystocia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dystocie" }
  ] },
  { abr: "DCSM", aussi: ["D.C.S.M."], sens: [
    { nom: "Dégénérescence Combinée Subaiguë de la Moelle", texte: "Atteinte de la moelle épinière causée par un manque de vitamine B12.", type: "Diagnostic", specialite: "Neurologie", anglais: "Subacute Combined Degeneration", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scl%C3%A9rose%20combin%C3%A9e%20de%20la%20moelle" }
  ] },
  { abr: "DCT", aussi: ["DTC", "D.C.T.", "D.T.C."], sens: [
    { nom: "Diphtérie, Coqueluche, Tétanos", texte: "Vaccin qui protège contre ces trois maladies.", type: "Médication", specialite: "Pédiatrie", anglais: "Diphtheria, Tetanus, Pertussis (DTP)", verifie: true }
  ] },
  { abr: "DD", aussi: ["D.D."], sens: [
    { nom: "Diagnostic Différentiel", texte: "Liste des maladies qui pourraient expliquer les mêmes signes.", type: "Examen", specialite: "Général", anglais: "Differential Diagnosis (DDx)", appele: "DDx", verifie: true },
    { nom: "Décubitus Dorsal", texte: "Position couchée sur le dos.", type: "Général", specialite: "Général", anglais: "Supine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cubitus" },
    { nom: "D-Dimères", texte: "Analyse de sang qui aide à écarter la présence d'un caillot.", type: "Labos", specialite: "Hémato-Onco", anglais: "D-Dimer", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/multimedia/lab-tests/dosage-des-d-dim%C3%A8res" }
  ] },
  { abr: "DDB1", aussi: ["D.D.B.1"], sens: [
    { nom: "DéDoublement du Premier Bruit du Cœur", texte: "Le premier bruit du cœur s'entend en deux temps.", type: "Examen", specialite: "Cardiologie", anglais: "Split First Heart Sound", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9doublement%20des%20bruits%20cardiaques" }
  ] },
  { abr: "DDM", aussi: ["D.D.M.", "DDMN"], sens: [
    { nom: "Date des Dernières Menstruations", texte: "Premier jour des dernières règles. Sert à calculer le début d'une grossesse.", type: "Général", specialite: "Gynécologie", anglais: "Last Menstrual Period (LMP)", appelee: "date des dernières règles (DDR)", verifie: true },
    { nom: "Diverticule De Meckel", texte: "Petite poche sur l'intestin grêle, présente dès la naissance.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Meckel's Diverticulum", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diverticule%20de%20Meckel" }
  ] },
  { abr: "DDN", aussi: ["D.D.N."], sens: [
    { nom: "Date De Naissance", texte: "Jour, mois et année de la naissance.", type: "Administratif", specialite: "Général", anglais: "Date of Birth (DOB)", verifie: true }
  ] },
  { abr: "DDR", aussi: ["D.D.R."], sens: [
    { nom: "Date des Dernières Règles", texte: "Premier jour des dernières règles. Sert à calculer le début d'une grossesse.", type: "Général", specialite: "Gynécologie", anglais: "Last Menstrual Period (LMP)", appelee: "date des dernières menstruations (DDM)", verifie: true }
  ] },
  { abr: "DDT", sens: [
    { nom: "DichloroDiphénylTrichloroéthane", texte: "Insecticide toxique, interdit dans plusieurs pays.", type: "Général", specialite: "Général", anglais: "DDT", verifie: true }
  ] },
  { abr: "DE", aussi: ["D.E."], sens: [
    { nom: "Droit Externe", texte: "Muscle qui tourne l'œil vers l'extérieur.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Lateral Rectus Muscle", appele: "muscle droit latéral", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=muscle%20droit%20lat%C3%A9ral%20du%20bulbe%20de%20l%27%C5%93il" },
    { nom: "Dysfonction Érectile", texte: "Difficulté à avoir ou à garder une érection.", type: "Diagnostic", specialite: "Urologie", anglais: "Erectile Dysfunction (ED)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dysfonction%20%C3%A9rectile" }
  ] },
  { abr: "DEG", sens: [
    { nom: "Diminution de l'État Général", texte: "Fatigue, perte d'appétit ou perte de poids qui montrent que la santé se dégrade.", type: "Diagnostic", specialite: "Général", anglais: "General Decline", verifie: true }
  ] },
  { abr: "DEM", aussi: ["D.E.M."], sens: [
    { nom: "Débit Expiratoire Maximum", texte: "Vitesse la plus élevée de l'air expiré.", type: "Examen", specialite: "Pneumologie", anglais: "Maximal Expiratory Flow", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20expiratoire%20maximal" }
  ] },
  { abr: "DEMS", aussi: ["D.E.M.S."], sens: [
    { nom: "Débit Expiratoire Maximum Seconde", texte: "Quantité d'air expirée pendant la première seconde d'un souffle forcé. On dit surtout « VEMS ».", type: "Examen", specialite: "Pneumologie", anglais: "Forced Expiratory Volume in One Second (FEV1)", appele: "VEMS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20expiratoire%20maximal%20par%20seconde" }
  ] },
  { abr: "DEP", aussi: ["D.E.P."], sens: [
    { nom: "Débit Expiratoire de Pointe", texte: "Vitesse la plus élevée de l'air expiré, mesurée avec un petit appareil. Sert à suivre l'asthme.", type: "Examen", specialite: "Pneumologie", anglais: "Peak Expiratory Flow (PEF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20expiratoire%20de%20pointe" }
  ] },
  { abr: "Dépt.", sens: [
    { nom: "Département", texte: "Service d'un établissement.", type: "Administratif", specialite: "Général", anglais: "Department", verifie: true }
  ] },
  { abr: "Dév. cub.", aussi: ["Dev. cub."], sens: [
    { nom: "Déviation Cubitale", texte: "Main ou doigts penchés du côté du petit doigt.", type: "Examen", specialite: "Orthopédie", anglais: "Ulnar Deviation", appelee: "déviation ulnaire", verifie: true }
  ] },
  { abr: "Dév. rad.", aussi: ["Dev. rad."], sens: [
    { nom: "Déviation Radiale", texte: "Main ou doigts penchés du côté du pouce.", type: "Examen", specialite: "Orthopédie", anglais: "Radial Deviation", verifie: true }
  ] },
  { abr: "Dext. X %", aussi: ["Dext X%"], sens: [
    { nom: "Dextrose (X %)", texte: "Liquide sucré donné dans une veine. Le X indique la quantité de sucre.", type: "Médication", specialite: "Général", anglais: "Dextrose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glucose" }
  ] },
  { abr: "DFP", aussi: ["D.F.P."], sens: [
    { nom: "Disproportion FœtoPelvienne", texte: "Le bébé est trop gros pour passer dans le bassin de la mère.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Fetopelvic Disproportion", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=disproportion%20foetopelvienne" },
    { nom: "Dystocie FœtoPelvienne", texte: "Accouchement difficile, parce que le bébé passe mal dans le bassin.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Fetopelvic Dystocia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dystocie" }
  ] },
  { abr: "D/G", sens: [
    { nom: "Droit et/ou Gauche", texte: "Un côté du corps, ou les deux.", type: "Général", specialite: "Général", anglais: "Right/Left (R/L)", verifie: true }
  ] },
  { abr: "DG", aussi: ["D.G."], sens: [
    { nom: "Diabète Gestationnel", texte: "Diabète qui apparaît pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Gestational Diabetes (GDM)", appele: "diabète de grossesse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20gestationnel" },
    { nom: "Directeur Général", texte: "Personne qui dirige l'établissement.", type: "Administratif", specialite: "Général", anglais: "Chief Executive Officer (CEO)", verifie: true }
  ] },
  { abr: "DH", aussi: ["D.H."], sens: [
    { nom: "Dermatite Herpétiforme", texte: "Maladie de la peau qui cause de petites cloques et de fortes démangeaisons, liée au gluten.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Dermatitis Herpetiformis (DH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermatite%20herp%C3%A9tiforme" }
  ] },
  { abr: "DHL", aussi: ["D.H.L."], sens: [
    { nom: "Dégénérescence HépatoLenticulaire", texte: "Maladie héréditaire où le cuivre s'accumule dans le foie et le cerveau.", type: "Diagnostic", specialite: "Neurologie", anglais: "Wilson Disease", appelee: "maladie de Wilson", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9g%C3%A9n%C3%A9rescence%20h%C3%A9patolenticulaire" }
  ] },
  { abr: "DI", aussi: ["D.I."], sens: [
    { nom: "Déficience Intellectuelle", texte: "Difficulté durable à apprendre, à comprendre et à se débrouiller au quotidien, présente depuis l'enfance.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Intellectual Disability (ID)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9ficience%20intellectuelle" },
    { nom: "Détroit Inférieur", texte: "Ouverture du bas du bassin, par où sort le bébé.", type: "Anatomie", specialite: "Gynécologie", anglais: "Pelvic Outlet", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9troit%20inf%C3%A9rieur" },
    { nom: "Diabète Insipide", texte: "Maladie rare qui fait uriner et boire énormément, sans lien avec le sucre.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetes Insipidus (DI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20insipide" },
    { nom: "Dorso-Iliaque", texte: "Qui va du dos à l'os de la hanche.", type: "Anatomie", specialite: "Orthopédie", verifie: true },
    { nom: "Droit Interne", texte: "Muscle qui tourne l'œil vers le nez.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Medial Rectus Muscle", appele: "muscle droit médial", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=muscle%20droit%20m%C3%A9dial%20du%20bulbe%20de%20l%27%C5%93il" }
  ] },
  { abr: "Diab.", sens: [
    { nom: "Diabétique", texte: "Qui a le diabète, ou qui concerne le diabète.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetic", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te" }
  ] },
  { abr: "DIAST", sens: [
    { nom: "Diastolique", texte: "Qui concerne le moment où le cœur se détend. Le plus petit des deux chiffres de la pression.", type: "Examen", specialite: "Cardiologie", anglais: "Diastolic", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diastole" }
  ] },
  { abr: "DIC", aussi: ["D.I.C."], sens: [
    { nom: "Disseminated Intravascular Coagulation", texte: "Nom anglais de la coagulation intravasculaire disséminée, un trouble grave où des caillots puis des saignements apparaissent.", type: "Diagnostic", specialite: "Hémato-Onco", appelee: "coagulation intravasculaire disséminée (CIVD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coagulation%20intravasculaire%20diss%C3%A9min%C3%A9e" }
  ] },
  { abr: "DID", aussi: ["D.I.D."], sens: [
    { nom: "Diabète InsulinoDépendant", texte: "Diabète où le corps ne fabrique presque plus d'insuline. On dit maintenant « diabète de type 1 ».", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Type 1 Diabetes", appele: "diabète de type 1", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20de%20type%201" }
  ] },
  { abr: "die", aussi: ["DIE"], sens: [
    { nom: "Une Fois par Jour", texte: "Du latin « in die ». Indique de prendre un médicament chaque jour.", type: "Médication", specialite: "Général", anglais: "Once Daily", verifie: true }
  ] },
  { abr: "Diéto.", aussi: ["Dieto."], sens: [
    { nom: "Diétothérapie", texte: "Traitement par l'alimentation.", type: "Intervention", specialite: "Med Interne", anglais: "Diet Therapy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=di%C3%A9t%C3%A9tique" }
  ] },
  { abr: "Dig.", aussi: ["dig."], sens: [
    { nom: "Digestion, Digestif", texte: "Transformation des aliments par l'estomac et l'intestin.", type: "Général", specialite: "Gastrologie", anglais: "Digestion", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=digestion" },
    { nom: "Digoxine", texte: "Médicament qui ralentit et renforce les battements du cœur.", type: "Médication", specialite: "Cardiologie", anglais: "Digoxin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=digoxine" }
  ] },
  { abr: "DIH", sens: [
    { nom: "Déficit Immunitaire Héréditaire", texte: "Maladie présente dès la naissance, où le corps se défend mal contre les infections.", type: "Diagnostic", specialite: "Immuno-Allergie", anglais: "Inborn Error of Immunity (IEI)", appele: "déficit immunitaire primaire", verifie: true }
  ] },
  { abr: "Dil.", aussi: ["dil"], sens: [
    { nom: "Dilatation", texte: "Élargissement d'un conduit ou d'une ouverture, comme le col de l'utérus.", type: "Général", specialite: "Général", anglais: "Dilation", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/dilatation/25558" },
    { nom: "Diluer, Dissoudre", texte: "Mélanger un produit dans un liquide.", type: "Médication", specialite: "Général", anglais: "Dilute", verifie: true }
  ] },
  { abr: "DIM", aussi: ["dim.", "D.I.M."], sens: [
    { nom: "Diminuer", texte: "Devenir ou rendre plus petit ou moins fort.", type: "Général", specialite: "Général", anglais: "Decrease", verifie: true },
    { nom: "Dérangement Intervertébral Mineur", texte: "Petit blocage douloureux entre deux vertèbres.", type: "Diagnostic", specialite: "Physiatrie", anglais: "Minor Intervertebral Dysfunction", verifie: true }
  ] },
  { abr: "D. inf.", aussi: ["D.Inf."], sens: [
    { nom: "Droit Inférieur", texte: "Muscle qui tourne l'œil vers le bas.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Inferior Rectus Muscle", appele: "muscle droit inférieur", verifie: true }
  ] },
  { abr: "DIU", aussi: ["D.I.U."], sens: [
    { nom: "Dispositif Intra-Utérin", texte: "Petit objet placé dans l'utérus pour éviter une grossesse.", type: "Intervention", specialite: "Gynécologie", anglais: "Intrauterine Device (IUD)", appele: "stérilet", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dispositif%20intraut%C3%A9rin" }
  ] },
  { abr: "Div.", aussi: ["D.I.V."], sens: [
    { nom: "Dérangement InterVertébral", texte: "Problème d'un disque ou d'une articulation entre deux vertèbres.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Intervertebral Derangement", verifie: true },
    { nom: "Divorcé, Divorcée", texte: "État civil d'une personne dont le mariage est dissous.", type: "Administratif", specialite: "Général", anglais: "Divorced", verifie: true }
  ] },
  { abr: "DL50", aussi: ["DL-(50)"], sens: [
    { nom: "Dose Létale 50", texte: "Quantité d'une substance qui tue la moitié des animaux d'une étude.", type: "Général", specialite: "Général", anglais: "Lethal Dose 50 (LD50)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dose%20l%C3%A9tale%2050" }
  ] },
  { abr: "D. lat.", aussi: ["D.lat."], sens: [
    { nom: "Décubitus Latéral", texte: "Position couchée sur le côté.", type: "Général", specialite: "Général", anglais: "Lateral Position", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cubitus" }
  ] },
  { abr: "DLD", aussi: ["D.L.D."], sens: [
    { nom: "Décubitus Latéral Droit", texte: "Position couchée sur le côté droit.", type: "Général", specialite: "Général", anglais: "Right Lateral Position", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cubitus" }
  ] },
  { abr: "DLG", aussi: ["D.L.G."], sens: [
    { nom: "Décubitus Latéral Gauche", texte: "Position couchée sur le côté gauche.", type: "Général", specialite: "Général", anglais: "Left Lateral Position", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cubitus" }
  ] },
  { abr: "DLP", aussi: ["DLPD"], sens: [
    { nom: "DysLiPidémie", texte: "Trop de gras, ou un mauvais équilibre des gras, dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Dyslipidemia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyslipid%C3%A9mie" }
  ] },
  { abr: "Dlr", aussi: ["DLR"], sens: [
    { nom: "Douleur", texte: "Sensation désagréable ou pénible dans le corps.", type: "Diagnostic", specialite: "Général", anglais: "Pain", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=douleur" }
  ] },
  { abr: "DM", aussi: ["D.M."], sens: [
    { nom: "Débile Moyen", texte: "Terme ancien, à ne plus utiliser. On dit maintenant « déficience intellectuelle moyenne ».", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Moderate Intellectual Disability", appele: "déficience intellectuelle moyenne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9ficience%20intellectuelle" },
    { nom: "Détroit Moyen", texte: "Partie la plus étroite du bassin, où passe le bébé.", type: "Anatomie", specialite: "Gynécologie", anglais: "Midpelvis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9troit%20moyen" },
    { nom: "Diabète Mellitus", texte: "Nom latin du diabète courant : trop de sucre dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Diabetes Mellitus (DM)", appele: "diabète sucré", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20sucr%C3%A9" },
    { nom: "Dystrophie Musculaire", texte: "Maladie héréditaire qui affaiblit peu à peu les muscles.", type: "Diagnostic", specialite: "Neurologie", anglais: "Muscular Dystrophy (MD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dystrophie%20musculaire" }
  ] },
  { abr: "DMA", aussi: ["DMLA", "D.M.A."], sens: [
    { nom: "Dégénérescence Maculaire Liée à l'Âge", texte: "Maladie du centre de la rétine, qui fait perdre la vision centrale.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Age-Related Macular Degeneration (AMD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9g%C3%A9n%C3%A9rescence%20maculaire%20li%C3%A9e%20%C3%A0%20l%27%C3%A2ge" }
  ] },
  { abr: "DMC", aussi: ["D.M.C."], sens: [
    { nom: "Déficit Moteur Cérébral", texte: "Trouble du mouvement causé par une atteinte du cerveau, souvent autour de la naissance.", type: "Diagnostic", specialite: "Neurologie", anglais: "Cerebral Palsy (CP)", appele: "paralysie cérébrale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infirmit%C3%A9%20motrice%20d%27origine%20c%C3%A9r%C3%A9brale" }
  ] },
  { abr: "DMD", aussi: ["D.M.D."], sens: [
    { nom: "Docteur en Médecine Dentaire", texte: "Titre du dentiste.", type: "Général", specialite: "Général", anglais: "Doctor of Dental Medicine (DMD)", appele: "dentiste", verifie: true },
    { nom: "Dystrophie Musculaire de Duchenne", texte: "Maladie héréditaire grave des muscles, qui touche surtout les garçons dès l'enfance.", type: "Diagnostic", specialite: "Neurologie", anglais: "Duchenne Muscular Dystrophy (DMD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=myopathie%20de%20Duchenne" }
  ] },
  { abr: "DMP", aussi: ["D.M.P."], sens: [
    { nom: "Débile Mental Profond", texte: "Terme ancien, à ne plus utiliser. On dit maintenant « déficience intellectuelle profonde ».", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Profound Intellectual Disability", appele: "déficience intellectuelle profonde", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9ficience%20intellectuelle" }
  ] },
  { abr: "DMS", sens: [
    { nom: "Durée Moyenne de Séjour", texte: "Nombre moyen de jours passés à l'hôpital.", type: "Administratif", specialite: "Général", anglais: "Average Length of Stay (ALOS)", verifie: true }
  ] },
  { abr: "DNID", aussi: ["D.N.I.D."], sens: [
    { nom: "Diabète Non InsulinoDépendant", texte: "Diabète où l'insuline agit mal. On dit maintenant « diabète de type 2 ».", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Type 2 Diabetes", appele: "diabète de type 2", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20de%20type%202" }
  ] },
  { abr: "DO", aussi: ["D.O.", "D.o."], sens: [
    { nom: "Dentisterie Opératoire", texte: "Soins qui réparent les dents, comme les plombages.", type: "Intervention", specialite: "ORL", anglais: "Operative Dentistry", verifie: true },
    { nom: "DermatOse", texte: "Toute maladie de la peau.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Dermatosis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermatose" }
  ] },
  { abr: "DP", aussi: ["D.P."], sens: [
    { nom: "Déficience Physique", texte: "Perte ou limite durable du mouvement, de la vue, de l'audition ou du langage.", type: "Diagnostic", specialite: "Physiatrie", anglais: "Physical Disability", verifie: true },
    { nom: "Dialyse Péritonéale", texte: "Nettoyage du sang à l'aide d'un liquide placé dans le ventre, quand les reins ne fonctionnent plus.", type: "Intervention", specialite: "Néphrologie", anglais: "Peritoneal Dialysis (PD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dialyse%20p%C3%A9riton%C3%A9ale" },
    { nom: "Dorsalis Pedis", texte: "Artère du dessus du pied, où l'on peut prendre le pouls.", type: "Anatomie", specialite: "CCVT", anglais: "Dorsalis Pedis Artery", appelee: "artère dorsale du pied, artère pédieuse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20dorsale%20du%20pied" }
  ] },
  { abr: "DPA", aussi: ["D.P.A."], sens: [
    { nom: "Date Probable d'Accouchement", texte: "Jour où la naissance du bébé est prévue.", type: "Général", specialite: "Gynécologie", anglais: "Estimated Due Date (EDD)", verifie: true },
    { nom: "Déficit Pupillaire Afférent", texte: "La pupille réagit mal à la lumière, signe d'un problème du nerf de l'œil.", type: "Examen", specialite: "Ophtalmologie", anglais: "Afferent Pupillary Defect (APD)", verifie: true },
    { nom: "Dialyse Péritonéale Automatisée", texte: "Dialyse par le ventre, faite par une machine, surtout pendant la nuit.", type: "Intervention", specialite: "Néphrologie", anglais: "Automated Peritoneal Dialysis (APD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dialyse%20p%C3%A9riton%C3%A9ale" }
  ] },
  { abr: "DPAC", aussi: ["D.P.A.C."], sens: [
    { nom: "Dialyse Péritonéale Ambulatoire Continue", texte: "Dialyse par le ventre, que la personne fait elle-même plusieurs fois par jour, sans machine.", type: "Intervention", specialite: "Néphrologie", anglais: "Continuous Ambulatory Peritoneal Dialysis (CAPD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dialyse%20p%C3%A9riton%C3%A9ale" },
    { nom: "Double Pontage AortoCoronarien", texte: "Opération qui contourne deux artères bouchées du cœur.", type: "Intervention", specialite: "CCVT", anglais: "Double Coronary Artery Bypass", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pontage%20coronarien" }
  ] },
  { abr: "DPI", sens: [
    { nom: "Dialyse Péritonéale Intermittente", texte: "Dialyse par le ventre, faite par séances plutôt que tous les jours.", type: "Intervention", specialite: "Néphrologie", anglais: "Intermittent Peritoneal Dialysis (IPD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dialyse%20p%C3%A9riton%C3%A9ale" }
  ] },
  { abr: "DPN", aussi: ["D.P.N."], sens: [
    { nom: "Diagnostic PréNatal", texte: "Examens faits pendant la grossesse pour trouver une maladie chez le bébé.", type: "Examen", specialite: "Gynécologie", anglais: "Prenatal Diagnosis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diagnostic%20pr%C3%A9natal" },
    { nom: "Dyspnée Paroxystique Nocturne", texte: "Essoufflement soudain qui réveille la personne la nuit, souvent lié au cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Paroxysmal Nocturnal Dyspnea (PND)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyspn%C3%A9e%20paroxystique" }
  ] },
  { abr: "DPPNI", aussi: ["D.P.P.N.I."], sens: [
    { nom: "Décollement Prématuré du Placenta Normalement Inséré", texte: "Le placenta se détache avant la naissance. C'est une urgence pour la mère et le bébé.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Placental Abruption", appele: "hématome rétroplacentaire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9collement%20pr%C3%A9matur%C3%A9%20du%20placenta" }
  ] },
  { abr: "DPS", aussi: ["D.P.S."], sens: [
    { nom: "Démence PréSénile", texte: "Démence qui commence avant 65 ans.", type: "Diagnostic", specialite: "Neurologie", anglais: "Presenile Dementia", appelee: "démence précoce", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9mence%20pr%C3%A9s%C3%A9nile" }
  ] },
  { abr: "Dr", aussi: ["DR", "Dre"], sens: [
    { nom: "Docteur, Docteure", texte: "Titre d'un médecin.", type: "Général", specialite: "Général", anglais: "Doctor (Dr.)", verifie: true }
  ] },
  { abr: "DR", aussi: ["D.R."], sens: [
    { nom: "Décollement de la Rétine", texte: "La rétine se détache du fond de l'œil. Il faut consulter d'urgence.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Retinal Detachment (RD)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-oculaires/maladies-de-la-r%C3%A9tine/d%C3%A9collement-de-la-r%C3%A9tine" },
    { nom: "Dernières Règles", texte: "Dernières menstruations.", type: "Général", specialite: "Gynécologie", anglais: "Last Menstrual Period (LMP)", verifie: true }
  ] },
  { abr: "DRd", sens: [
    { nom: "Daratumumab, Lénalidomide (Revlimid) et Dexaméthasone", texte: "Combinaison de trois médicaments contre le myélome multiple, un cancer du sang.", type: "Médication", specialite: "Hémato-Onco", anglais: "Daratumumab, Lenalidomide, Dexamethasone (DRd)", verifie: true }
  ] },
  { abr: "DRN", aussi: ["D.R.N."], sens: [
    { nom: "Détresse Respiratoire du Nouveau-Né", texte: "Grande difficulté à respirer chez un bébé, souvent prématuré.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Neonatal Respiratory Distress", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9tresse%20respiratoire%20du%20nouveau-n%C3%A9" }
  ] },
  { abr: "DRS", aussi: ["D.R.S."], sens: [
    { nom: "Douleur RétroSternale", texte: "Douleur derrière l'os du milieu de la poitrine. Peut venir du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Retrosternal Chest Pain", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/sympt%C3%B4mes-des-maladies-cardiovasculaires/douleur-thoracique" }
  ] },
  { abr: "ds", aussi: ["DS"], sens: [
    { nom: "Dans", texte: "Raccourci utilisé dans les notes.", type: "Général", specialite: "Général", anglais: "In", verifie: true }
  ] },
  { abr: "DS", aussi: ["D.S."], sens: [
    { nom: "Dermatite Séborrhéique", texte: "Plaques rouges et grasses avec des pellicules, surtout au visage et au cuir chevelu.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Seborrheic Dermatitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermite%20s%C3%A9borrh%C3%A9ique" },
    { nom: "Détroit Supérieur", texte: "Ouverture du haut du bassin, où la tête du bébé s'engage.", type: "Anatomie", specialite: "Gynécologie", anglais: "Pelvic Inlet", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9troit%20sup%C3%A9rieur" },
    { nom: "Déviation Standard", texte: "Mesure qui indique à quel point les résultats s'éloignent en général de la moyenne.", type: "Général", specialite: "Général", anglais: "Standard Deviation (SD)", appelee: "écart-type", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/%c3%a9cart-type/27350" },
    { nom: "Droit Supérieur", texte: "Muscle qui tourne l'œil vers le haut.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Superior Rectus Muscle", appele: "muscle droit supérieur", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=muscle%20droit%20sup%C3%A9rieur%20de%20l%27oeil" }
  ] },
  { abr: "DSA", aussi: ["D.S.A."], sens: [
    { nom: "Défibrillateur Semi-Automatique", texte: "Appareil qui peut donner un choc électrique pour faire repartir le cœur.", type: "Intervention", specialite: "Cardiologie", anglais: "Automated External Defibrillator (AED)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9fibrillateur" },
    { nom: "Distance Source-Axe", texte: "En radiothérapie : distance entre la source des rayons et l'axe de l'appareil.", type: "Examen", specialite: "Hémato-Onco", anglais: "Source-Axis Distance (SAD)", verifie: true }
  ] },
  { abr: "DSI", aussi: ["D.S.I."], sens: [
    { nom: "Directeur des Soins Infirmiers", texte: "Personne responsable des soins infirmiers d'un établissement.", type: "Administratif", specialite: "Général", anglais: "Director of Nursing", verifie: true }
  ] },
  { abr: "DSID", aussi: ["D.S.I.D."], sens: [
    { nom: "Diabète Sucré InsulinoDépendant", texte: "Autre nom du diabète de type 1.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Type 1 Diabetes", appele: "diabète de type 1", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te%20de%20type%201" }
  ] },
  { abr: "DSP", aussi: ["D.S.P."], sens: [
    { nom: "Directeur des Services Professionnels", texte: "Médecin gestionnaire responsable des services médicaux d'un établissement.", type: "Administratif", specialite: "Général", anglais: "Director of Professional Services", verifie: true },
    { nom: "Distance Source-Peau", texte: "En radiothérapie : distance entre la source des rayons et la peau.", type: "Examen", specialite: "Hémato-Onco", anglais: "Source-Skin Distance (SSD)", verifie: true }
  ] },
  { abr: "DSQ", sens: [
    { nom: "Dossier Santé Québec", texte: "Dossier informatique qui réunit les médicaments, les prises de sang et les examens d'imagerie d'une personne.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "DSS", aussi: ["d.s.s."], sens: [
    { nom: "Décompte des Serviettes Sanitaires", texte: "Compte des serviettes utilisées, pour évaluer l'importance d'un saignement.", type: "Examen", specialite: "Gynécologie", anglais: "Pad Count", verifie: true }
  ] },
  { abr: "DST", aussi: ["D.S.T."], sens: [
    { nom: "Distance Source-Tumeur", texte: "En radiothérapie : distance entre la source des rayons et la tumeur.", type: "Examen", specialite: "Hémato-Onco", anglais: "Source-Tumor Distance", verifie: true }
  ] },
  { abr: "DSTA", aussi: ["D.S.T.A."], sens: [
    { nom: "Démence Sénile de Type Alzheimer", texte: "Maladie d'Alzheimer qui commence à un âge avancé.", type: "Diagnostic", specialite: "Gériatrie", anglais: "Senile Dementia of the Alzheimer Type (SDAT)", appelee: "maladie d'Alzheimer", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/syndrome-confusionnel-et-d%C3%A9mence/maladie-d-alzheimer" }
  ] },
  { abr: "DT", aussi: ["D.T."], sens: [
    { nom: "Delirium Tremens", texte: "Réaction grave au sevrage d'alcool : confusion, tremblements et hallucinations.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Delirium Tremens (DTs)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=delirium%20tremens" },
    { nom: "Douleur Thoracique", texte: "Douleur à la poitrine. Peut venir du cœur, des poumons, des muscles ou de l'estomac.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Chest Pain (CP)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/sympt%C3%B4mes-des-maladies-cardiovasculaires/douleur-thoracique" },
    { nom: "Vaccin Diphtérie et Tétanos", texte: "Vaccin qui protège contre ces deux maladies.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Diphtheria and Tetanus Vaccine (Td)", verifie: true }
  ] },
  { abr: "DTA", aussi: ["D.T.A."], sens: [
    { nom: "Démence de Type Alzheimer", texte: "Maladie du cerveau qui touche surtout la mémoire, puis l'autonomie.", type: "Diagnostic", specialite: "Gériatrie", anglais: "Alzheimer's Dementia", appelee: "maladie d'Alzheimer", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/syndrome-confusionnel-et-d%C3%A9mence/maladie-d-alzheimer" }
  ] },
  { abr: "DTAP", sens: [
    { nom: "Double Thérapie AntiPlaquettaire", texte: "Deux médicaments pris ensemble pour empêcher les caillots, souvent après la pose d'un tuteur dans une artère du cœur.", type: "Médication", specialite: "Cardiologie", anglais: "Dual Antiplatelet Therapy (DAPT)", verifie: true }
  ] },
  { abr: "DTC", aussi: ["D.T.C."], sens: [
    { nom: "Doppler TransCrânien", texte: "Échographie qui mesure la circulation du sang dans le cerveau.", type: "Examen", specialite: "Neurologie", anglais: "Transcranial Doppler (TCD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=doppler%20transcr%C3%A2nien" },
    { nom: "D-TuboCurarine", texte: "Ancien médicament qui paralysait les muscles pendant une opération.", type: "Médication", specialite: "Anesthésie", anglais: "Tubocurarine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d-tubocurarine" }
  ] },
  { abr: "DTEI", aussi: ["D.T.E.I."], sens: [
    { nom: "Douleur Thoracique d'Étiologie Indéterminée", texte: "Douleur à la poitrine dont on n'a pas trouvé la cause.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Chest Pain of Unknown Etiology", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/sympt%C3%B4mes-des-maladies-cardiovasculaires/douleur-thoracique" }
  ] },
  { abr: "DU", aussi: ["D.U."], sens: [
    { nom: "Débit Urinaire", texte: "Quantité d'urine produite pendant un temps donné.", type: "Examen", specialite: "Néphrologie", anglais: "Urine Output (UO)", appele: "diurèse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diur%C3%A8se" }
  ] },
  { abr: "DV", aussi: ["D.V."], sens: [
    { nom: "Décubitus Ventral", texte: "Position couchée sur le ventre.", type: "Général", specialite: "Général", anglais: "Prone", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cubitus" },
    { nom: "Démence Vasculaire", texte: "Démence causée par une mauvaise circulation du sang dans le cerveau.", type: "Diagnostic", specialite: "Gériatrie", anglais: "Vascular Dementia (VaD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9mence%20vasculaire" },
    { nom: "Dorso-Vertébral", texte: "Qui concerne les vertèbres du dos.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "DVL", aussi: ["D.V.L."], sens: [
    { nom: "Dilatation des Voies Lacrymales", texte: "Intervention qui ouvre les petits canaux par où s'écoulent les larmes.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Lacrimal Duct Probing", verifie: true }
  ] },
  { abr: "Dx", aussi: ["Diagn.", "Diag."], sens: [
    { nom: "Diagnostic", texte: "Nom de la maladie ou du problème trouvé.", type: "Examen", specialite: "Général", anglais: "Diagnosis (Dx)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/diagnostic/25154" }
  ] },

  /* ----- Les mots de la lettre D : des termes qui ne sont pas des abréviations ----- */

  { abr: "Dactylo-", sens: [
    { nom: "Doigt", texte: "Exemple : dactyloscopie, l'examen des empreintes digitales.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Décérébration", sens: [
    { nom: "Posture Raide, Bras et Jambes Tendus", texte: "Elle montre une atteinte grave du cerveau.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/d%c3%a9c%c3%a9r%c3%a9bration/22102" }
  ] },
  { abr: "Décès", sens: [
    { nom: "Mort", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9c%C3%A8s" }
  ] },
  { abr: "Décompensation aiguë sur cirrhose", sens: [
    { nom: "Aggravation Soudaine d'une Cirrhose", texte: "Avec par exemple de l'eau dans le ventre, de la confusion ou un saignement.", type: "Diagnostic", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Décompression", sens: [
    { nom: "Opération qui Diminue la Pression sur une Partie du Corps", texte: "Comme le cerveau ou un nerf.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9compression" }
  ] },
  { abr: "Décortication", sens: [
    { nom: "Posture Raide, Bras Pliés et Jambes Tendues", texte: "Elle montre une atteinte grave du cerveau.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cortication" },
    { nom: "Opération qui Enlève l'Enveloppe Épaissie d'un Organe", texte: "Surtout autour du poumon.", type: "Intervention", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cortication%20pulmonaire" }
  ] },
  { abr: "Décubitus", sens: [
    { nom: "Position Couchée", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9cubitus" }
  ] },
  { abr: "Défaillance cardiaque", sens: [
    { nom: "Le Cœur n'Arrive Plus à Pomper Assez de Sang", texte: "Aussi appelée insuffisance cardiaque.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" }
  ] },
  { abr: "Déficit cognitif", sens: [
    { nom: "Difficulté de Mémoire, d'Attention, de Langage ou de Raisonnement", type: "Diagnostic", specialite: "Gériatrie", verifie: true }
  ] },
  { abr: "Dégénératif", sens: [
    { nom: "Qui se Détériore avec le Temps", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/d%c3%a9g%c3%a9n%c3%a9ratif/22818" }
  ] },
  { abr: "Dégénérescence", sens: [
    { nom: "Détérioration d'un Tissu ou d'un Organe", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9g%C3%A9n%C3%A9rescence" }
  ] },
  { abr: "Déglutition", sens: [
    { nom: "Action d'Avaler", type: "Général", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9glutition" }
  ] },
  { abr: "Démangeaison", sens: [
    { nom: "Envie de se Gratter", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prurit" }
  ] },
  { abr: "Démence", sens: [
    { nom: "Perte Progressive de la Mémoire et du Raisonnement", texte: "Elle nuit à la vie de tous les jours.", type: "Diagnostic", specialite: "Gériatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9mence" }
  ] },
  { abr: "Dengue", sens: [
    { nom: "Infection Tropicale Transmise par un Moustique", texte: "Avec une forte fièvre et des douleurs.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dengue" }
  ] },
  { abr: "Dentaire", sens: [
    { nom: "Qui Concerne les Dents", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/dentaire/23623" }
  ] },
  { abr: "Dépendance", sens: [
    { nom: "Besoin Difficile à Arrêter", texte: "D'une substance ou d'un comportement. Aussi : besoin d'aide au quotidien.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9pendance" }
  ] },
  { abr: "Dépistage", sens: [
    { nom: "Test qui Cherche une Maladie Avant les Symptômes", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9pistage" }
  ] },
  { abr: "Dérivation", sens: [
    { nom: "Opération qui Crée un Nouveau Passage Pour un Liquide", texte: "Comme celui qui entoure le cerveau.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9rivation" }
  ] },
  { abr: "Dermat-", aussi: ["Derm-"], sens: [
    { nom: "Peau", texte: "Exemple : dermatose, une maladie de la peau.", type: "Anatomie", specialite: "Dermatologie", verifie: true }
  ] },
  { abr: "Dermatite à Paederus", sens: [
    { nom: "Irritation de la Peau Causée par un Petit Insecte Écrasé", type: "Diagnostic", specialite: "Dermatologie", verifie: true }
  ] },
  { abr: "Dermatose", sens: [
    { nom: "Maladie de la Peau", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermatose" }
  ] },
  { abr: "Dermite ocre", sens: [
    { nom: "Taches Brunes sur les Jambes", texte: "Causées par une mauvaise circulation dans les veines.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermite%20ocre" }
  ] },
  { abr: "Dermohypodermite bactérienne nécrosante", sens: [
    { nom: "Infection Très Grave qui Détruit la Peau et les Tissus en Dessous", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermohypodermite" }
  ] },
  { abr: "Déshydratation", sens: [
    { nom: "Manque d'Eau dans le Corps", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9shydratation" }
  ] },
  { abr: "Desquamation", sens: [
    { nom: "Peau qui se Détache en Pellicules ou en Lambeaux", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=desquamation" }
  ] },
  { abr: "Diabète", sens: [
    { nom: "Trop de Sucre dans le Sang", texte: "C'est une maladie de longue durée.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diab%C3%A8te" }
  ] },
  { abr: "Diagnostic", sens: [
    { nom: "Nom de la Maladie ou du Problème Trouvé", type: "Examen", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/diagnostic/25154" }
  ] },
  { abr: "Diagnostic différentiel", sens: [
    { nom: "Liste des Maladies qui Pourraient Expliquer les Mêmes Signes", type: "Examen", specialite: "Général", verifie: true }
  ] },
  { abr: "Dialyse", sens: [
    { nom: "Traitement qui Nettoie le Sang", texte: "Quand les reins ne peuvent plus le faire.", type: "Intervention", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dialyse" }
  ] },
  { abr: "Diarrhée", sens: [
    { nom: "Selles Liquides, Plus Souvent que d'Habitude", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diarrh%C3%A9e" }
  ] },
  { abr: "Digit-", sens: [
    { nom: "Doigt ou Orteil", texte: "Exemple : digital, qui concerne les doigts.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Diphtérie", sens: [
    { nom: "Infection Contagieuse et Grave de la Gorge", texte: "Un vaccin la prévient.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dipht%C3%A9rie" }
  ] },
  { abr: "Diplo-", aussi: ["Dipl-"], sens: [
    { nom: "Double", texte: "Exemple : diplopie, voir double.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Disco-", aussi: ["Disc-"], sens: [
    { nom: "Disque Entre Deux Vertèbres", texte: "Exemple : discopathie, une maladie du disque.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Disque articulaire", sens: [
    { nom: "Petit Coussin de Tissu Entre les Os de Certaines Articulations", texte: "Comme celle de la mâchoire.", type: "Anatomie", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=disque%20articulaire" }
  ] },
  { abr: "Distension abdominale", sens: [
    { nom: "Ventre Gonflé", type: "Diagnostic", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Distorsion", sens: [
    { nom: "Entorse Légère", texte: "Au Québec : un ligament étiré après un faux mouvement. Ailleurs : déformation ou torsion d'une partie du corps.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=distorsion" }
  ] },
  { abr: "Diurétique", sens: [
    { nom: "Médicament qui Fait Uriner Davantage", type: "Médication", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diur%C3%A9tique" }
  ] },
  { abr: "Diverticule", sens: [
    { nom: "Petite Poche sur la Paroi d'un Organe Creux", texte: "Surtout le gros intestin.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=diverticule" }
  ] },
  { abr: "Dorso-", aussi: ["Dors-"], sens: [
    { nom: "Dos", texte: "Exemple : dorsalgie, une douleur au dos.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Drépanocytose", sens: [
    { nom: "Maladie Héréditaire du Sang", texte: "Les globules rouges prennent une forme de faucille et circulent mal. Aussi appelée anémie falciforme.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dr%C3%A9panocytose" }
  ] },
  { abr: "Drusen", sens: [
    { nom: "Petits Dépôts Jaunes Sous la Rétine", texte: "Souvent liés à l'âge.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=drusen" }
  ] },
  { abr: "Duodénum", sens: [
    { nom: "Première Partie de l'Intestin Grêle", texte: "Juste après l'estomac.", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=duod%C3%A9num" }
  ] },
  { abr: "Dys-", sens: [
    { nom: "Difficulté, Mauvais Fonctionnement", texte: "Exemple : dyspnée, de la difficulté à respirer.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Dysbiose", sens: [
    { nom: "Déséquilibre des Bactéries de l'Intestin", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dysbiose" }
  ] },
  { abr: "Dysfonction", sens: [
    { nom: "Mauvais Fonctionnement", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dysfonctionnement" }
  ] },
  { abr: "Dysfonction érectile", sens: [
    { nom: "Difficulté à Avoir ou à Garder une Érection", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dysfonction%20%C3%A9rectile" }
  ] },
  { abr: "Dysgénésie anorectale", sens: [
    { nom: "Malformation de l'Anus ou du Rectum", texte: "Présente à la naissance.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true }
  ] },
  { abr: "Dysgueusie", sens: [
    { nom: "Goût Modifié ou Désagréable", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dysgueusie" }
  ] },
  { abr: "Dyshidrose", sens: [
    { nom: "Eczéma avec de Petites Cloques aux Mains ou aux Pieds", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyshidrose" }
  ] },
  { abr: "Dyslexie", sens: [
    { nom: "Difficulté Durable à Lire et à Reconnaître les Mots", texte: "Sans lien avec l'intelligence.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyslexie" }
  ] },
  { abr: "Dyslipidémie", sens: [
    { nom: "Trop de Gras, ou Mauvais Équilibre des Gras, dans le Sang", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyslipid%C3%A9mie" }
  ] },
  { abr: "Dysmorphie", sens: [
    { nom: "Forme Inhabituelle d'une Partie du Corps", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dysmorphie" }
  ] },
  { abr: "Dyspareunie", sens: [
    { nom: "Douleur Pendant les Relations Sexuelles", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyspareunie" }
  ] },
  { abr: "Dyspepsie", sens: [
    { nom: "Digestion Difficile", texte: "Douleur ou lourdeur dans le haut du ventre.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyspepsie" }
  ] },
  { abr: "Dysphagie", sens: [
    { nom: "Difficulté à Avaler", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dysphagie" }
  ] },
  { abr: "Dyspnée", sens: [
    { nom: "Difficulté à Respirer", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyspn%C3%A9e" }
  ] },
  { abr: "Dyspnée de Kussmaul", sens: [
    { nom: "Respiration Profonde et Ample", texte: "Surtout en cas d'acidocétose diabétique.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=respiration%20de%20Kussmaul" }
  ] },
  { abr: "Dyssomnie", sens: [
    { nom: "Trouble de la Durée ou de la Qualité du Sommeil", type: "Diagnostic", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Dystonie", sens: [
    { nom: "Contractions Involontaires des Muscles", texte: "Elles causent des postures ou des mouvements anormaux.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dystonie" }
  ] },
  { abr: "Dystrophie", sens: [
    { nom: "Développement Anormal ou Détérioration d'un Tissu", texte: "Comme un muscle.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dystrophie" }
  ] },
  { abr: "Dystrophie musculaire", sens: [
    { nom: "Maladie Héréditaire qui Affaiblit Peu à Peu les Muscles", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dystrophie%20musculaire" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-dèse", sens: [
    { nom: "Fixer, Souder", texte: "Exemple : arthrodèse, une opération qui soude une articulation pour la bloquer.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 05 — LETTRE E ===== */

  { abr: "E", aussi: ["E."], sens: [
    { nom: "Épilepsie", texte: "Maladie du cerveau qui cause des crises à répétition.", type: "Diagnostic", specialite: "Neurologie", anglais: "Epilepsy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pilepsie" },
    { nom: "Enfant", texte: "Personne qui n'a pas encore l'âge adulte.", type: "Général", specialite: "Pédiatrie", anglais: "Child", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/enfant/29439" },
    { nom: "Ésophorie", texte: "Tendance d'un œil à dévier vers le nez, visible surtout quand on couvre un œil.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Esophoria", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9sophorie" }
  ] },
  { abr: "E1", sens: [
    { nom: "Estrone", texte: "Une des hormones féminines, présente surtout après la ménopause.", type: "Labos", specialite: "Endocrinologie", anglais: "Estrone (E1)", appelee: "œstrone", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=estrone" }
  ] },
  { abr: "E2", sens: [
    { nom: "Estradiol", texte: "Principale hormone féminine, fabriquée surtout par les ovaires.", type: "Labos", specialite: "Endocrinologie", anglais: "Estradiol (E2)", appele: "œstradiol", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=estradiol" }
  ] },
  { abr: "E3", sens: [
    { nom: "Estriol", texte: "Hormone féminine fabriquée surtout pendant la grossesse.", type: "Labos", specialite: "Endocrinologie", anglais: "Estriol (E3)", appele: "œstriol", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=estriol" }
  ] },
  { abr: "Ea", aussi: ["Eao"], sens: [
    { nom: "Épithélioma", texte: "Ancien nom du carcinome, un cancer qui commence dans la peau ou le revêtement d'un organe.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Epithelioma", appele: "carcinome", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pith%C3%A9lioma" }
  ] },
  { abr: "EABC", sens: [
    { nom: "Exacerbation Aiguë de la Bronchite Chronique", texte: "Aggravation soudaine d'une bronchite chronique : plus de toux, de crachats ou d'essoufflement.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Acute Exacerbation of Chronic Bronchitis (AECB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchite%20chronique" }
  ] },
  { abr: "EAC", aussi: ["E.A.C."], sens: [
    { nom: "EndArtériectomie Carotidienne", texte: "Opération qui enlève la plaque de gras à l'intérieur d'une artère du cou, pour prévenir un AVC.", type: "Intervention", specialite: "CCVT", anglais: "Carotid Endarterectomy (CEA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=endart%C3%A9riectomie" }
  ] },
  { abr: "EAMPOC", sens: [
    { nom: "Exacerbation Aiguë d'une Maladie Pulmonaire Obstructive Chronique", texte: "Aggravation soudaine de la MPOC : plus d'essoufflement, de toux ou de crachats.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Acute Exacerbation of COPD (AECOPD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchopneumopathie%20chronique%20obstructive" }
  ] },
  { abr: "EBC", sens: [
    { nom: "Épithélioma BasoCellulaire", texte: "Cancer de la peau le plus fréquent. Il grossit lentement et se propage très rarement.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Basal Cell Carcinoma (BCC)", appele: "carcinome basocellulaire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=carcinome%20basocellulaire" }
  ] },
  { abr: "EBV", aussi: ["E.B.V."], sens: [
    { nom: "Virus d'Epstein-Barr", texte: "Virus qui cause la mononucléose.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Epstein-Barr Virus (EBV)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/virus_d_Epstein-Barr/10910589" }
  ] },
  { abr: "ECEC", aussi: ["E.C.E.C."], sens: [
    { nom: "Extraction ExtraCapsulaire de la Cataracte", texte: "Opération de la cataracte qui laisse en place l'enveloppe arrière du cristallin.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Extracapsular Cataract Extraction (ECCE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extraction%20extracapsulaire%20de%20la%20cataracte" }
  ] },
  { abr: "ECG", aussi: ["E.C.G."], sens: [
    { nom: "ÉlectroCardioGramme", texte: "Examen qui enregistre l'activité électrique du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Electrocardiogram (ECG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectrocardiogramme" }
  ] },
  { abr: "ECG c. E.", aussi: ["E.C.G. c.E."], sens: [
    { nom: "ÉlectroCardioGramme avec Effort", texte: "Enregistrement du cœur pendant que la personne marche ou pédale.", type: "Examen", specialite: "Cardiologie", anglais: "Exercise ECG", appele: "épreuve d'effort (EE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9preuve%20d%27effort" }
  ] },
  { abr: "Écho", sens: [
    { nom: "Échographie", texte: "Examen qui montre l'intérieur du corps à l'aide d'ultrasons, sans rayons X.", type: "Examen", specialite: "Général", anglais: "Ultrasound (US)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9chographie" }
  ] },
  { abr: "Échoca", sens: [
    { nom: "Échocardiographie", texte: "Échographie du cœur, qui montre ses cavités, ses valves et ses mouvements.", type: "Examen", specialite: "Cardiologie", anglais: "Echocardiography (Echo)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9chocardiographie" }
  ] },
  { abr: "ECIC", aussi: ["E.C.I.C."], sens: [
    { nom: "Extraction IntraCapsulaire de la Cataracte", texte: "Ancienne opération de la cataracte, qui enlève le cristallin avec toute son enveloppe.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Intracapsular Cataract Extraction (ICCE)", appelee: "EICC", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extraction%20intracapsulaire%20de%20la%20cataracte" }
  ] },
  { abr: "ECMO", sens: [
    { nom: "Oxygénation ExtraCorporelle par Membrane", texte: "Machine qui ajoute de l'oxygène au sang hors du corps, quand le cœur ou les poumons ne suffisent plus.", type: "Intervention", specialite: "Pneumologie", anglais: "Extracorporeal Membrane Oxygenation (ECMO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oxyg%C3%A9nation%20par%20membrane%20extracorporelle" }
  ] },
  { abr: "ECN", sens: [
    { nom: "EntéroColite Nécrosante", texte: "Maladie grave de l'intestin, surtout chez le bébé prématuré.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Necrotizing Enterocolitis (NEC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ent%C3%A9rocolite%20n%C3%A9crosante" }
  ] },
  { abr: "E. coli", sens: [
    { nom: "Escherichia Coli", texte: "Bactérie présente dans l'intestin. Certaines causent des infections, surtout urinaires ou intestinales.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Escherichia coli (E. coli)", appelee: "colibacille", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=escherichia%20coli" }
  ] },
  { abr: "ECT", aussi: ["E.C.T."], sens: [
    { nom: "ÉlectroCautérisation des Trompes", texte: "Opération qui ferme les trompes par la chaleur, pour empêcher une grossesse.", type: "Intervention", specialite: "Gynécologie", anglais: "Tubal Electrocautery", appelee: "ligature des trompes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=st%C3%A9rilisation%20tubaire" },
    { nom: "ÉlectroConvulsivoThérapie", texte: "Traitement qui utilise un courant électrique sous anesthésie, surtout pour une dépression grave.", type: "Intervention", specialite: "Psychiatrie", anglais: "Electroconvulsive Therapy (ECT)", appelee: "électrochocs", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectroconvulsivoth%C3%A9rapie" }
  ] },
  { abr: "ECY", sens: [
    { nom: "Excyclophorie", texte: "Tendance de l'œil à tourner sur lui-même, vers l'extérieur.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Excyclophoria", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cyclophorie" }
  ] },
  { abr: "ED", aussi: ["E.D."], sens: [
    { nom: "EntreDose", texte: "Dose de médicament contre la douleur, prise au besoin entre les doses régulières.", type: "Médication", specialite: "Général", anglais: "Breakthrough Dose", appelee: "dose de secours", verifie: true }
  ] },
  { abr: "EDSS", aussi: ["E.D.S.S."], sens: [
    { nom: "Échelle de Handicap pour la Sclérose en Plaques", texte: "Échelle de 0 à 10 qui mesure les effets de la sclérose en plaques, surtout sur la marche.", type: "Examen", specialite: "Neurologie", anglais: "Expanded Disability Status Scale (EDSS)", verifie: true }
  ] },
  { abr: "EdT", sens: [
    { nom: "Essai de Travail", texte: "Tentative d'accoucher par le vagin, surtout après une césarienne.", type: "Général", specialite: "Gynécologie", anglais: "Trial of Labour (TOL)", appele: "épreuve de travail", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9preuve%20du%20travail" }
  ] },
  { abr: "EE", aussi: ["E.E.", "ee"], sens: [
    { nom: "Examen Externe", texte: "Examen de l'extérieur du corps, sans instrument ni examen interne.", type: "Examen", specialite: "Général", anglais: "External Examination", verifie: true },
    { nom: "Épreuve d'Effort", texte: "Examen qui vérifie la réaction du cœur pendant un exercice.", type: "Examen", specialite: "Cardiologie", anglais: "Stress Test", appelee: "tapis roulant", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9preuve%20d%27effort" }
  ] },
  { abr: "EEG", aussi: ["E.E.G."], sens: [
    { nom: "ÉlectroEncéphaloGramme", texte: "Examen qui enregistre l'activité électrique du cerveau, avec de petits capteurs sur la tête.", type: "Examen", specialite: "Neurologie", anglais: "Electroencephalogram (EEG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectroenc%C3%A9phalogramme" }
  ] },
  { abr: "EES", aussi: ["E.E.S."], sens: [
    { nom: "Entraîneur ÉlectroSystolique", texte: "Petit appareil qui envoie des signaux électriques pour régler les battements du cœur.", type: "Intervention", specialite: "Cardiologie", anglais: "Pacemaker", appele: "stimulateur cardiaque", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stimulateur%20cardiaque" }
  ] },
  { abr: "Eff.", sens: [
    { nom: "Effacement du Col", texte: "Amincissement du col de l'utérus pendant l'accouchement.", type: "Examen", specialite: "Gynécologie", anglais: "Cervical Effacement", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=effacement%20du%20col%20ut%C3%A9rin" }
  ] },
  { abr: "EFR", aussi: ["E.F.R."], sens: [
    { nom: "Épreuves de Fonction Respiratoire", texte: "Examens qui mesurent la capacité des poumons et la vitesse du souffle.", type: "Examen", specialite: "Pneumologie", anglais: "Pulmonary Function Tests (PFT)", appelee: "tests de fonction respiratoire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=exploration%20fonctionnelle%20respiratoire" }
  ] },
  { abr: "e.g.", sens: [
    { nom: "Par Exemple", texte: "Du latin « exempli gratia ».", type: "Général", specialite: "Général", anglais: "For Example (e.g.)", appele: "p. ex.", verifie: true }
  ] },
  { abr: "EG", aussi: ["E.G."], sens: [
    { nom: "État Général", texte: "Condition globale de la personne : énergie, appétit, poids.", type: "Examen", specialite: "Général", anglais: "General Condition", verifie: true }
  ] },
  { abr: "EIAS", aussi: ["E.I.A.S."], sens: [
    { nom: "Épine Iliaque Antéro-Supérieure", texte: "Os saillant que l'on sent à l'avant de la hanche.", type: "Anatomie", specialite: "Orthopédie", anglais: "Anterior Superior Iliac Spine (ASIS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pine%20iliaque%20ant%C3%A9rieure%20et%20sup%C3%A9rieure" }
  ] },
  { abr: "EIC", aussi: ["E.I.C."], sens: [
    { nom: "Espace InterCostal", texte: "Espace situé entre deux côtes.", type: "Anatomie", specialite: "Pneumologie", anglais: "Intercostal Space (ICS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=espace%20intercostal" }
  ] },
  { abr: "EICC", aussi: ["E.I.C.C."], sens: [
    { nom: "Extraction IntraCapsulaire de la Cataracte", texte: "Ancienne opération de la cataracte, qui enlève le cristallin avec toute son enveloppe.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Intracapsular Cataract Extraction (ICCE)", appelee: "ECIC", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extraction%20intracapsulaire%20de%20la%20cataracte" }
  ] },
  { abr: "EICD", aussi: ["E.I.C.D."], sens: [
    { nom: "Espace InterCostal Droit", texte: "Espace situé entre deux côtes, du côté droit.", type: "Anatomie", specialite: "Pneumologie", anglais: "Right Intercostal Space", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=espace%20intercostal" }
  ] },
  { abr: "EICG", aussi: ["E.I.C.G."], sens: [
    { nom: "Espace InterCostal Gauche", texte: "Espace situé entre deux côtes, du côté gauche.", type: "Anatomie", specialite: "Pneumologie", anglais: "Left Intercostal Space", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=espace%20intercostal" }
  ] },
  { abr: "EIPS", aussi: ["E.I.P.S."], sens: [
    { nom: "Épine Iliaque Postéro-Supérieure", texte: "Os saillant que l'on sent dans le bas du dos, de chaque côté, au-dessus des fesses.", type: "Anatomie", specialite: "Orthopédie", anglais: "Posterior Superior Iliac Spine (PSIS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pine%20iliaque%20post%C3%A9rieure%20et%20sup%C3%A9rieure" }
  ] },
  { abr: "EJT", aussi: ["E.J.T."], sens: [
    { nom: "Élévation de la Jambe Tendue", texte: "Test fait couché sur le dos : une douleur dans la jambe peut indiquer une sciatique.", type: "Examen", specialite: "Orthopédie", anglais: "Straight Leg Raise (SLR)", appelee: "signe de Lasègue", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Las%C3%A8gue%20%28signe%20de%29" }
  ] },
  { abr: "Elix", sens: [
    { nom: "Élixir", texte: "Médicament liquide, sucré et souvent à base d'alcool.", type: "Médication", specialite: "Général", anglais: "Elixir", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/%c3%a9lixir/28432" }
  ] },
  { abr: "EM", aussi: ["E.M.", "E/M"], sens: [
    { nom: "Examen Mental", texte: "Évaluation de l'humeur, des pensées, de l'attention et du comportement.", type: "Examen", specialite: "Psychiatrie", anglais: "Mental Status Examination (MSE)", verifie: true },
    { nom: "Encéphalomyélite Myalgique", texte: "Maladie durable qui cause un épuisement important, aggravé par l'effort.", type: "Diagnostic", specialite: "Med Interne", anglais: "Myalgic Encephalomyelitis (ME)", appelee: "syndrome de fatigue chronique", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/sujets-particuliers/syndrome-de-fatigue-chronique/syndrome-de-fatigue-chronique" }
  ] },
  { abr: "EMG", aussi: ["E.M.G."], sens: [
    { nom: "ÉlectroMyoGramme", texte: "Examen qui enregistre l'activité électrique des muscles.", type: "Examen", specialite: "Neurologie", anglais: "Electromyogram (EMG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectromyogramme" }
  ] },
  { abr: "EN", aussi: ["E.N."], sens: [
    { nom: "Éveil Nocturne", texte: "Réveil pendant la nuit.", type: "Général", specialite: "Général", anglais: "Night Waking", verifie: true },
    { nom: "Érythème Noueux", texte: "Bosses rouges et douloureuses sous la peau, surtout sur les jambes.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Erythema Nodosum (EN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9ryth%C3%A8me%20noueux" }
  ] },
  { abr: "endosc.", sens: [
    { nom: "Endoscopie", texte: "Examen de l'intérieur du corps avec un tube muni d'une caméra.", type: "Examen", specialite: "Gastrologie", anglais: "Endoscopy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=endoscopie" }
  ] },
  { abr: "ENG", aussi: ["E.N.G."], sens: [
    { nom: "ÉlectroNystagmoGramme", texte: "Examen qui enregistre les mouvements des yeux, surtout pour chercher la cause de vertiges.", type: "Examen", specialite: "ORL", anglais: "Electronystagmography (ENG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectronystagmographie" }
  ] },
  { abr: "env.", aussi: ["Env."], sens: [
    { nom: "Enveloppement", texte: "Application d'un tissu humide, chaud ou froid, autour d'une partie du corps.", type: "Intervention", specialite: "Général", anglais: "Wrap", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=enveloppement" },
    { nom: "Environ", texte: "À peu près.", type: "Général", specialite: "Général", anglais: "Approximately (approx.)", verifie: true }
  ] },
  { abr: "envir.", sens: [
    { nom: "Environnement", texte: "Ce qui entoure la personne : logement, travail, entourage.", type: "Général", specialite: "Général", anglais: "Environment", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=environnement" }
  ] },
  { abr: "EODA", sens: [
    { nom: "Éveillé, Ordres, Douleur, Aucune Réponse", texte: "Échelle rapide de l'état de conscience : la personne est éveillée, répond aux ordres, répond à la douleur ou ne répond pas.", type: "Examen", specialite: "Général", anglais: "Alert, Voice, Pain, Unresponsive (AVPU)", verifie: true }
  ] },
  { abr: "EoE", sens: [
    { nom: "Œsophagite à Éosinophiles", texte: "Inflammation de l'œsophage, souvent liée à une allergie, qui peut bloquer les aliments.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Eosinophilic Esophagitis (EoE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oesophagite%20%C3%A0%20%C3%A9osinophiles" }
  ] },
  { abr: "EOG", aussi: ["E.O.G."], sens: [
    { nom: "Électro-OculoGramme", texte: "Examen qui enregistre l'activité électrique de l'œil et ses mouvements.", type: "Examen", specialite: "Ophtalmologie", anglais: "Electro-oculogram (EOG)", appele: "électro-oculographie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectrooculogramme" }
  ] },
  { abr: "Éosino.", aussi: ["Eosino."], sens: [
    { nom: "Éosinophile", texte: "Globule blanc qui augmente surtout lors d'une allergie ou d'une infection par un parasite.", type: "Labos", specialite: "Hémato-Onco", anglais: "Eosinophil (Eos)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polynucl%C3%A9aire%20%C3%A9osinophile" }
  ] },
  { abr: "EP", aussi: ["E.P.", "Ep.", "E/P"], sens: [
    { nom: "Embolie Pulmonaire", texte: "Caillot qui bloque une artère des poumons. C'est une urgence.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Pulmonary Embolism (PE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=embolie%20pulmonaire" },
    { nom: "Examen Physique", texte: "Examen du corps par un professionnel : regarder, toucher, écouter.", type: "Examen", specialite: "Général", anglais: "Physical Examination (PE)", appele: "examen clinique", verifie: true }
  ] },
  { abr: "Ép.", aussi: ["Ep."], sens: [
    { nom: "Épaule", texte: "Articulation entre le bras et le tronc.", type: "Anatomie", specialite: "Orthopédie", anglais: "Shoulder", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9paule" }
  ] },
  { abr: "Épisio", aussi: ["Episio", "Épisio."], sens: [
    { nom: "Épisiotomie", texte: "Petite coupure à l'entrée du vagin, faite parfois pendant l'accouchement pour aider la sortie du bébé.", type: "Intervention", specialite: "Gynécologie", anglais: "Episiotomy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pisiotomie" }
  ] },
  { abr: "Épith.", aussi: ["Epith."], sens: [
    { nom: "Épithélial", texte: "Qui concerne l'épithélium, le tissu qui recouvre la peau et l'intérieur des organes.", type: "Anatomie", specialite: "Général", anglais: "Epithelial", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pith%C3%A9lium" }
  ] },
  { abr: "EPM", aussi: ["E.P.M."], sens: [
    { nom: "ÉlectroPhysiologie Médicale", texte: "Ensemble des examens qui mesurent l'activité électrique du corps, comme l'ECG et l'EEG.", type: "Examen", specialite: "Général", anglais: "Medical Electrophysiology", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/%c3%a9lectrophysiologie/28323" }
  ] },
  { abr: "Éq.", aussi: ["Eq.", "EQ"], sens: [
    { nom: "Équivalent", texte: "Qui a la même valeur ou le même effet.", type: "Général", specialite: "Général", anglais: "Equivalent (Eq)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/%c3%a9quivalent/30714" }
  ] },
  { abr: "EQMF", sens: [
    { nom: "Enregistrement Quotidien des Mouvements Fœtaux", texte: "Compter chaque jour les mouvements du bébé, pendant la grossesse.", type: "Examen", specialite: "Gynécologie", anglais: "Fetal Movement Counting", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=compte%20des%20mouvements%20f%C5%93taux" }
  ] },
  { abr: "EQTPT", sens: [
    { nom: "Échelle Québécoise de Triage Préhospitalier en Traumatologie", texte: "Outil des ambulanciers pour choisir l'hôpital où amener une personne blessée.", type: "Examen", specialite: "Général", verifie: true }
  ] },
  { abr: "ER", sens: [
    { nom: "Récepteur d'Œstrogène", texte: "Protéine recherchée dans un cancer du sein, pour savoir si les hormones le font grossir.", type: "Labos", specialite: "Hémato-Onco", anglais: "Estrogen Receptor (ER)", appele: "RE", verifie: true }
  ] },
  { abr: "ERCP", aussi: ["E.R.C.P."], sens: [
    { nom: "CholangioPancréatographie Rétrograde Endoscopique", texte: "Examen des canaux du foie et du pancréas, avec un tube passé par la bouche. Il permet aussi d'enlever des pierres.", type: "Examen", specialite: "Gastrologie", anglais: "Endoscopic Retrograde Cholangiopancreatography (ERCP)", appelee: "CPRE", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cholangiopancr%C3%A9atographie%20r%C3%A9trograde%20endoscopique" }
  ] },
  { abr: "ERG", aussi: ["E.R.G."], sens: [
    { nom: "ÉlectroRétinoGramme", texte: "Examen qui mesure la réaction électrique de la rétine à la lumière.", type: "Examen", specialite: "Ophtalmologie", anglais: "Electroretinogram (ERG)", appele: "électrorétinographie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectror%C3%A9tinogramme" }
  ] },
  { abr: "Ergo", aussi: ["Ergoth."], sens: [
    { nom: "Ergothérapie", texte: "Aide à refaire les activités de tous les jours, malgré une maladie ou une blessure.", type: "Intervention", specialite: "Physiatrie", anglais: "Occupational Therapy (OT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ergoth%C3%A9rapie" }
  ] },
  { abr: "ERV", aussi: ["E.R.V."], sens: [
    { nom: "Entérocoque Résistant à la Vancomycine", texte: "Bactérie de l'intestin qui résiste à un antibiotique puissant. Il faut des précautions pour éviter sa transmission.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Vancomycin-Resistant Enterococcus (VRE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ent%C3%A9rocoque" }
  ] },
  { abr: "ES", aussi: ["E.S."], sens: [
    { nom: "Eczéma Séborrhéique", texte: "Plaques rouges avec des pellicules grasses, surtout sur le cuir chevelu et le visage.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Seborrheic Dermatitis", appele: "dermatite séborrhéique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dermatite%20s%C3%A9borrh%C3%A9ique" },
    { nom: "Effets Secondaires", texte: "Effets non voulus d'un médicament ou d'un traitement.", type: "Médication", specialite: "Général", anglais: "Side Effects (SE)", appele: "effets indésirables", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=effet%20ind%C3%A9sirable" },
    { nom: "ExtraSystoles", texte: "Battements du cœur qui arrivent trop tôt.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Premature Beats", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole" }
  ] },
  { abr: "ESA", aussi: ["E.S.A."], sens: [
    { nom: "ExtraSystole Auriculaire", texte: "Battement trop tôt, qui part des oreillettes du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Premature Atrial Contraction (PAC)", appelee: "extrasystole atriale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole%20atriale" }
  ] },
  { abr: "ESAG", aussi: ["E.S.A.G."], sens: [
    { nom: "Examen Sous Anesthésie Générale", texte: "Examen fait pendant que la personne est endormie.", type: "Examen", specialite: "Anesthésie", anglais: "Examination Under Anesthesia (EUA)", verifie: true }
  ] },
  { abr: "ESJ", aussi: ["E.S.J."], sens: [
    { nom: "ExtraSystoles Jonctionnelles", texte: "Battements trop tôt, qui partent de la zone entre les oreillettes et les ventricules du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Premature Junctional Contractions (PJC)", appelee: "extrasystoles nodales (ESN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole" }
  ] },
  { abr: "ESN", aussi: ["E.S.N."], sens: [
    { nom: "ExtraSystoles Nodales", texte: "Battements trop tôt, qui partent de la zone entre les oreillettes et les ventricules du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Premature Junctional Contractions (PJC)", appelee: "extrasystoles jonctionnelles (ESJ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole" }
  ] },
  { abr: "ESR", aussi: ["E.S.R."], sens: [
    { nom: "Vitesse de Sédimentation", texte: "Prise de sang qui aide à détecter une inflammation.", type: "Labos", specialite: "Hémato-Onco", anglais: "Erythrocyte Sedimentation Rate (ESR)", appelee: "VS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitesse%20de%20s%C3%A9dimentation" }
  ] },
  { abr: "ESSV", aussi: ["E.S.S.V."], sens: [
    { nom: "ExtraSystole SupraVentriculaire", texte: "Battement trop tôt, qui part du haut du cœur, au-dessus des ventricules.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Premature Supraventricular Contraction (PSVC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole%20supraventriculaire" }
  ] },
  { abr: "ESV", aussi: ["E.S.V."], sens: [
    { nom: "ExtraSystole Ventriculaire", texte: "Battement trop tôt, qui part des ventricules du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Premature Ventricular Contraction (PVC)", appelee: "EV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole%20ventriculaire" }
  ] },
  { abr: "ET", aussi: ["E.T.", "Et"], sens: [
    { nom: "EndoTrachéal", texte: "À l'intérieur de la trachée. Se dit surtout d'un tube qui aide à respirer.", type: "Anatomie", specialite: "Anesthésie", anglais: "Endotracheal (ET)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" },
    { nom: "Temps Écoulé", texte: "Temps passé depuis le début d'un événement.", type: "Général", specialite: "Général", anglais: "Elapsed Time (ET)", verifie: true },
    { nom: "Épilepsie Temporale", texte: "Épilepsie qui commence dans le côté du cerveau, près de la tempe.", type: "Diagnostic", specialite: "Neurologie", anglais: "Temporal Lobe Epilepsy (TLE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pilepsie%20temporale" },
    { nom: "Ésotropie", texte: "Strabisme où un œil est tourné vers le nez.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Esotropia (ET)", appelee: "strabisme convergent", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9sotropie" }
  ] },
  { abr: "etc.", sens: [
    { nom: "Et Cetera", texte: "Et ainsi de suite.", type: "Général", specialite: "Général", anglais: "Et Cetera (etc.)", verifie: true }
  ] },
  { abr: "ETC", aussi: ["E.T.C."], sens: [
    { nom: "Électrochocs", texte: "Traitement qui utilise un courant électrique sous anesthésie, surtout pour une dépression grave. On écrit plus souvent « ECT ».", type: "Intervention", specialite: "Psychiatrie", anglais: "Electroconvulsive Therapy (ECT)", appele: "électroconvulsivothérapie (ECT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectroconvulsivoth%C3%A9rapie" }
  ] },
  { abr: "ETG", aussi: ["E.T.G."], sens: [
    { nom: "Épreuve de Tolérance au Glucose", texte: "Prises de sang avant et après une boisson sucrée, pour dépister le diabète.", type: "Labos", specialite: "Endocrinologie", anglais: "Glucose Tolerance Test (GTT)", appelee: "HGPO", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperglyc%C3%A9mie%20provoqu%C3%A9e" },
    { nom: "Échelle Canadienne de Triage et de Gravité", texte: "Échelle de 1 à 5 utilisée à l'urgence : 1 est le cas le plus urgent.", type: "Examen", specialite: "Général", anglais: "Canadian Triage and Acuity Scale (CTAS)", verifie: true }
  ] },
  { abr: "ETO", aussi: ["E.T.O."], sens: [
    { nom: "Échographie TransŒsophagienne", texte: "Échographie du cœur faite avec une sonde passée dans l'œsophage.", type: "Examen", specialite: "Cardiologie", anglais: "Transesophageal Echocardiography (TEE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9chocardiographie%20transoesophagienne" }
  ] },
  { abr: "EtOH", sens: [
    { nom: "Éthanol", texte: "Alcool des boissons. Se dit aussi d'un problème de consommation d'alcool.", type: "Général", specialite: "Psychiatrie", anglais: "Ethanol (EtOH)", appele: "alcool, éthylisme", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9thanol" }
  ] },
  { abr: "ETP", sens: [
    { nom: "Équivalent Temps Plein", texte: "Façon de compter le personnel : deux personnes à mi-temps font un ETP.", type: "Administratif", specialite: "Général", anglais: "Full-Time Equivalent (FTE)", verifie: true }
  ] },
  { abr: "ETV", sens: [
    { nom: "Échographie TransVaginale", texte: "Échographie de l'utérus et des ovaires, avec une petite sonde dans le vagin.", type: "Examen", specialite: "Gynécologie", anglais: "Transvaginal Ultrasound (TVUS)", appelee: "échographie endovaginale", verifie: true }
  ] },
  { abr: "EU", aussi: ["E.U."], sens: [
    { nom: "Extra-Utérin", texte: "Hors de l'utérus. Se dit surtout d'une grossesse.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Ectopic", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-de-la-femme/troubles-en-d%C3%A9but-de-grossesse/grossesse-extra-ut%C3%A9rine" }
  ] },
  { abr: "EV", aussi: ["E.V."], sens: [
    { nom: "Extrasystole Ventriculaire", texte: "Battement trop tôt, qui part des ventricules du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Premature Ventricular Contraction (PVC)", appelee: "ESV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole%20ventriculaire" }
  ] },
  { abr: "EVAQ", sens: [
    { nom: "Évacuations Aéromédicales du Québec", texte: "Service d'avions qui transporte les personnes malades des régions éloignées vers un hôpital.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "EVDG", aussi: ["E.V.D.G.", "Evdg."], sens: [
    { nom: "En Voie De Guérison", texte: "Dont l'état s'améliore.", type: "Général", specialite: "Général", anglais: "Healing", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gu%C3%A9rison" }
  ] },
  { abr: "Ex.", aussi: ["Ex", "ex."], sens: [
    { nom: "Examen", texte: "Observation ou test fait pour connaître l'état de santé.", type: "Examen", specialite: "Général", anglais: "Examination (Exam)", verifie: true },
    { nom: "Exemple", texte: "Cas qui sert à expliquer.", type: "Général", specialite: "Général", anglais: "Example (Ex.)", verifie: true }
  ] },
  { abr: "ex. aq.", sens: [
    { nom: "Dans l'Eau", texte: "Du latin « ex aqua ». Indique de prendre un médicament avec de l'eau.", type: "Médication", specialite: "Général", anglais: "In Water", verifie: true }
  ] },
  { abr: "exc.", sens: [
    { nom: "Excreta", texte: "Ce que le corps élimine : urine, selles, vomissements, sueur.", type: "Examen", specialite: "Général", anglais: "Excreta", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=excreta" }
  ] },
  { abr: "Exer.", sens: [
    { nom: "Exercice", texte: "Activité physique, parfois recommandée comme traitement.", type: "Général", specialite: "Physiatrie", anglais: "Exercise", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=exercice" }
  ] },
  { abr: "EXO", sens: [
    { nom: "Extraction Dentaire", texte: "Opération qui enlève une dent.", type: "Intervention", specialite: "ORL", anglais: "Tooth Extraction", verifie: true }
  ] },
  { abr: "ex. phys.", aussi: ["Ex. phys."], sens: [
    { nom: "Examen Physique", texte: "Examen du corps par un professionnel : regarder, toucher, écouter.", type: "Examen", specialite: "Général", anglais: "Physical Examination (PE)", appele: "examen clinique", verifie: true }
  ] },
  { abr: "Ex's", sens: [
    { nom: "Exercices", texte: "Mouvements à répéter, souvent en réadaptation.", type: "Général", specialite: "Physiatrie", anglais: "Exercises", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=exercice" }
  ] },
  { abr: "ext.", aussi: ["Ext."], sens: [
    { nom: "Extenseur", texte: "Muscle qui sert à déplier une articulation.", type: "Anatomie", specialite: "Orthopédie", anglais: "Extensor", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extenseur" },
    { nom: "Externe", texte: "Situé vers l'extérieur du corps.", type: "Général", specialite: "Général", anglais: "External", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=externe" },
    { nom: "Externe en Soins Infirmiers", texte: "Étudiante ou étudiant en soins infirmiers qui travaille à l'hôpital, souvent l'été.", type: "Administratif", specialite: "Général", anglais: "Nursing Extern", verifie: true }
  ] },

  /* ----- Les mots de la lettre E : des termes qui ne sont pas des abréviations ----- */

  { abr: "Ecchymose", sens: [
    { nom: "Bleu sur la Peau", texte: "Causé par du sang sous la surface.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ecchymose" }
  ] },
  { abr: "Échographie", sens: [
    { nom: "Examen qui Montre l'Intérieur du Corps avec des Ultrasons", texte: "Il ne fait pas mal ; il faut parfois être à jeun.", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9chographie" }
  ] },
  { abr: "Écoute électrophysiologique", sens: [
    { nom: "Écoute de l'Activité des Neurones Pendant une Opération du Cerveau", texte: "Avec une sonde très fine, pour trouver un endroit précis.", type: "Examen", specialite: "Neurochirurgie", verifie: true }
  ] },
  { abr: "Eczéma", sens: [
    { nom: "Peau Rouge, Sèche et qui Pique", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ecz%C3%A9ma" }
  ] },
  { abr: "Effet secondaire", sens: [
    { nom: "Effet Non Voulu d'un Médicament ou d'un Traitement", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=effet%20ind%C3%A9sirable" }
  ] },
  { abr: "Éjaculation rétrograde", sens: [
    { nom: "Le Sperme Va Vers la Vessie au Lieu de Sortir", texte: "Ce n'est pas dangereux, mais peut nuire à la fertilité.", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9jaculation%20r%C3%A9trograde" }
  ] },
  { abr: "Électrocardiogramme", sens: [
    { nom: "Examen qui Enregistre l'Activité Électrique du Cœur", type: "Examen", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectrocardiogramme" }
  ] },
  { abr: "Électrode", sens: [
    { nom: "Petit Capteur ou Fil de Métal qui Reçoit ou Envoie un Courant", texte: "Sur la peau ou dans le corps.", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectrode" }
  ] },
  { abr: "Électroencéphalogramme", sens: [
    { nom: "Examen qui Enregistre l'Activité Électrique du Cerveau", texte: "Avec de petits capteurs sur la tête. Il aide à reconnaître l'épilepsie.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectroenc%C3%A9phalogramme" }
  ] },
  { abr: "Embolie", sens: [
    { nom: "Vaisseau Bloqué Soudainement", texte: "Par un caillot ou un autre corps qui a voyagé dans le sang.", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=embolie" }
  ] },
  { abr: "Embolie pulmonaire", sens: [
    { nom: "Caillot qui Bloque une Artère des Poumons", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=embolie%20pulmonaire" }
  ] },
  { abr: "Embryon", sens: [
    { nom: "Bébé en Formation, au Tout Début de la Grossesse", type: "Anatomie", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=embryon" }
  ] },
  { abr: "Emphysème", sens: [
    { nom: "Petits Sacs d'Air des Poumons Détruits", texte: "Cela cause de l'essoufflement.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=emphys%C3%A8me%20pulmonaire" }
  ] },
  { abr: "Empyème", sens: [
    { nom: "Amas de Pus dans un Espace Naturel du Corps", texte: "Le plus souvent autour d'un poumon.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=empy%C3%A8me" }
  ] },
  { abr: "Émondage", sens: [
    { nom: "Enlever la Peau Épaissie d'un Cor ou d'une Callosité", type: "Intervention", specialite: "Dermatologie", verifie: true }
  ] },
  { abr: "Encéphalopathie", sens: [
    { nom: "Maladie qui Touche Tout le Fonctionnement du Cerveau", texte: "Elle cause, par exemple, de la confusion.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=enc%C3%A9phalopathie" }
  ] },
  { abr: "Endémie", sens: [
    { nom: "Présence Habituelle d'une Maladie dans une Région", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=end%C3%A9mie" }
  ] },
  { abr: "Endoprothèse", sens: [
    { nom: "Pièce Placée à l'Intérieur du Corps", texte: "Pour remplacer ou soutenir une partie. Exemples : prothèse de hanche, petit tube dans une artère.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=endoproth%C3%A8se" }
  ] },
  { abr: "Endorphine", sens: [
    { nom: "Substance du Cerveau qui Calme la Douleur", texte: "Elle procure du bien-être.", type: "Anatomie", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=endorphine" }
  ] },
  { abr: "Engelure", sens: [
    { nom: "Blessure de la Peau Causée par le Froid", texte: "Avec rougeur et gonflement douloureux.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=engelure" }
  ] },
  { abr: "Engourdissement", sens: [
    { nom: "Diminution de la Sensibilité d'une Partie du Corps", texte: "Parfois avec des picotements.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/sympt%C3%B4mes-des-maladies-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/engourdissement" }
  ] },
  { abr: "Énophtalmie", sens: [
    { nom: "Œil Enfoncé dans son Orbite", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9nophtalmie" }
  ] },
  { abr: "Enregistrement EEG couplé à la vidéo", sens: [
    { nom: "EEG de Longue Durée Pendant que la Personne Est Filmée", texte: "Il aide à comprendre les crises d'épilepsie.", type: "Examen", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Entéro-", sens: [
    { nom: "Intestin", texte: "Exemple : entérite, inflammation de l'intestin grêle.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Entorse", sens: [
    { nom: "Étirement ou Déchirure des Ligaments d'une Articulation", texte: "Sans déplacement des os.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=entorse" }
  ] },
  { abr: "Éosinophile", sens: [
    { nom: "Globule Blanc", texte: "Il augmente surtout lors d'une allergie ou d'une infection par un parasite.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polynucl%C3%A9aire%20%C3%A9osinophile" }
  ] },
  { abr: "Épanchement", sens: [
    { nom: "Accumulation de Liquide dans un Espace du Corps", texte: "Là où il y en a normalement très peu.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9panchement" }
  ] },
  { abr: "Épanchement péricardique", sens: [
    { nom: "Accumulation de Liquide Autour du Cœur", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9panchement%20p%C3%A9ricardique" }
  ] },
  { abr: "Épendymome", sens: [
    { nom: "Tumeur du Cerveau ou de la Moelle Épinière", texte: "Elle peut bloquer la circulation du liquide qui les entoure.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pendymome" }
  ] },
  { abr: "Épidémie", sens: [
    { nom: "Augmentation Rapide du Nombre de Personnes Atteintes d'une Maladie", texte: "Dans un lieu et une période donnés.", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pid%C3%A9mie" }
  ] },
  { abr: "Épidémiologie", sens: [
    { nom: "Étude de la Fréquence et des Causes des Maladies", texte: "Dans la population.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pid%C3%A9miologie" }
  ] },
  { abr: "Épiderme", sens: [
    { nom: "Couche Extérieure de la Peau", type: "Anatomie", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9piderme" }
  ] },
  { abr: "Épuration digestive", sens: [
    { nom: "Moyens Pour Enlever un Poison de l'Estomac et de l'Intestin", texte: "Comme le charbon activé.", type: "Intervention", specialite: "Général", verifie: true }
  ] },
  { abr: "Ergothérapeute", sens: [
    { nom: "Professionnel qui Aide à Refaire les Activités de Tous les Jours", type: "Général", specialite: "Physiatrie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ergoth%c3%a9rapeute/30788" }
  ] },
  { abr: "Érythème", sens: [
    { nom: "Rougeur de la Peau", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9ryth%C3%A8me" }
  ] },
  { abr: "Érythème fessier", sens: [
    { nom: "Rougeur et Irritation des Fesses du Bébé", texte: "Sous la couche.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9ryth%C3%A8me%20fessier" }
  ] },
  { abr: "Érythème solaire", sens: [
    { nom: "Coup de Soleil", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9ryth%C3%A8me%20actinique" }
  ] },
  { abr: "Espace mort respiratoire", sens: [
    { nom: "Air Inspiré qui Ne Sert Pas aux Échanges avec le Sang", type: "Anatomie", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=espace%20mort" }
  ] },
  { abr: "Essoufflement", sens: [
    { nom: "Difficulté à Reprendre son Souffle", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyspn%C3%A9e" }
  ] },
  { abr: "Étanercept", sens: [
    { nom: "Médicament Injecté qui Diminue l'Inflammation", texte: "Par exemple dans l'arthrite rhumatoïde et le psoriasis.", type: "Médication", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9tanercept" }
  ] },
  { abr: "État de choc circulatoire", sens: [
    { nom: "Le Sang Ne Circule Plus Assez Pour Nourrir les Organes", texte: "C'est une urgence qui met la vie en danger.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=choc" }
  ] },
  { abr: "État de conscience minimal", sens: [
    { nom: "Petits Signes de Conscience, Pas Toujours Présents", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/coma-et-%C3%A9tat-de-conscience-alt%C3%A9r%C3%A9e/%C3%A9tat-de-conscience-minimale" }
  ] },
  { abr: "Étiologie", sens: [
    { nom: "Cause d'une Maladie", texte: "Aussi : l'étude des causes.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9tiologie" }
  ] },
  { abr: "Étourdissement", sens: [
    { nom: "Impression que la Tête Tourne ou que l'On Va Tomber", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/%c3%a9tourdissement/31531" }
  ] },
  { abr: "Évanouissement", sens: [
    { nom: "Perte de Connaissance Soudaine et Courte", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syncope" }
  ] },
  { abr: "Examen clinique des seins", sens: [
    { nom: "Examen des Seins par un Professionnel", texte: "Il regarde et palpe.", type: "Examen", specialite: "Gynécologie", verifie: true }
  ] },
  { abr: "Examen médical périodique", sens: [
    { nom: "Examen de Santé Fait à Intervalles Réguliers", type: "Examen", specialite: "Général", verifie: true }
  ] },
  { abr: "Examen neuropsychologique", sens: [
    { nom: "Tests de la Mémoire, de l'Attention, du Langage et du Raisonnement", texte: "Et du comportement.", type: "Examen", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Examen sensorimoteur", sens: [
    { nom: "Examen de la Sensibilité et des Mouvements", type: "Examen", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Exanthème morbilliforme", sens: [
    { nom: "Petites Taches Rouges sur la Peau", texte: "Elles ressemblent à celles de la rougeole.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=morbilliforme" }
  ] },
  { abr: "Exanthème scarlatiniforme", sens: [
    { nom: "Rougeur Étendue de la Peau, Rude au Toucher", texte: "Elle ressemble à la scarlatine.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scarlatiniforme" }
  ] },
  { abr: "Excision", sens: [
    { nom: "Opération qui Enlève une Petite Partie de Tissu", texte: "Comme une lésion de la peau.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=excision" }
  ] },
  { abr: "Excrétion", sens: [
    { nom: "Élimination des Déchets du Corps", texte: "Comme l'urine.", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/excr%c3%a9tion/32039" }
  ] },
  { abr: "Exérèse", sens: [
    { nom: "Opération qui Enlève une Lésion ou une Partie du Corps", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ex%c3%a9r%c3%a8se/32096" }
  ] },
  { abr: "Expectoration", sens: [
    { nom: "Crachat Venant des Poumons", texte: "Aussi : le fait de tousser pour le rejeter.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=expectoration" }
  ] },
  { abr: "Extension", sens: [
    { nom: "Mouvement qui Déplie une Articulation", type: "Examen", specialite: "Physiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extension" }
  ] },
  { abr: "Extrasystole", sens: [
    { nom: "Battement du Cœur qui Arrive Trop Tôt", texte: "Souvent sans danger.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole" }
  ] },
  { abr: "Extravasation", sens: [
    { nom: "Sortie d'un Liquide Hors de son Vaisseau", texte: "Comme le sang.", type: "Diagnostic", specialite: "Général", verifie: true },
    { nom: "Fuite d'un Médicament Hors de la Veine", texte: "Pendant une perfusion. Elle peut abîmer la peau.", type: "Diagnostic", specialite: "Général", verifie: true }
  ] },
  { abr: "Effet indésirable", sens: [
    { nom: "Effet Non Voulu d'un Médicament ou d'un Traitement", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=effet%20ind%C3%A9sirable" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-ectomie", sens: [
    { nom: "Enlever par une Opération", texte: "Exemple : appendicectomie, l'opération qui enlève l'appendice.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ectomie" }
  ] },
  { abr: "-émie", sens: [
    { nom: "Dans le Sang", texte: "Exemple : glycémie, le taux de sucre dans le sang.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-esthésie", sens: [
    { nom: "Sensibilité", texte: "Exemple : anesthésie, la perte de sensibilité ; paresthésie, des picotements ou des fourmillements.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 06 — LETTRE F ===== */

  { abr: "F", aussi: ["f", "F."], sens: [
    { nom: "Fluor", texte: "Élément chimique qui protège les dents contre la carie.", type: "Général", specialite: "Général", anglais: "Fluorine (F)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fluor" },
    { nom: "Fréquence", texte: "Nombre de fois qu'un événement se produit dans un temps donné.", type: "Général", specialite: "Général", anglais: "Frequency", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fr%C3%A9quence" },
    { nom: "Fèces", texte: "Excréments, selles.", type: "Général", specialite: "Gastrologie", anglais: "Feces", appelee: "selles", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=f%C3%A8ces" },
    { nom: "Femme", texte: "Personne adulte de sexe féminin.", type: "Général", specialite: "Général", anglais: "Female (F)", verifie: true }
  ] },
  { abr: "°F", aussi: ["F°"], sens: [
    { nom: "Degré Fahrenheit", texte: "Unité de température. 98,6 °F correspond à 37 °C.", type: "Général", specialite: "Général", anglais: "Degree Fahrenheit (°F)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/degr%c3%a9_Fahrenheit/32670" }
  ] },
  { abr: "FA", aussi: ["F.A."], sens: [
    { nom: "Fibrillation Auriculaire", texte: "Battements irréguliers du cœur, causés par une activité désordonnée des oreillettes.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrial Fibrillation (AF)", appelee: "fibrillation atriale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fibrillation%20auriculaire" },
    { nom: "Foyer Aortique", texte: "Endroit de la poitrine où l'on écoute la valve aortique avec un stéthoscope.", type: "Examen", specialite: "Cardiologie", anglais: "Aortic Area", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=foyer%20d%27auscultation" }
  ] },
  { abr: "FAB", aussi: ["F.A.B."], sens: [
    { nom: "Batterie Rapide d'Efficience Frontale", texte: "Test court qui évalue l'avant du cerveau : raisonnement, attention, contrôle des gestes.", type: "Examen", specialite: "Neurologie", anglais: "Frontal Assessment Battery (FAB)", appelee: "BREF", verifie: true }
  ] },
  { abr: "FAC", aussi: ["F.A.C."], sens: [
    { nom: "Fibrillation Auriculaire Chronique", texte: "Fibrillation auriculaire qui dure et ne s'arrête pas d'elle-même.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Chronic Atrial Fibrillation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fibrillation%20auriculaire" }
  ] },
  { abr: "FADM", sens: [
    { nom: "Feuille d'Administration Des Médicaments", texte: "Feuille où l'on note chaque médicament donné à la personne, avec l'heure.", type: "Administratif", specialite: "Général", anglais: "Medication Administration Record (MAR)", verifie: true }
  ] },
  { abr: "FAN", aussi: ["F.A.N."], sens: [
    { nom: "Facteur AntiNucléaire", texte: "Anticorps dirigé contre le noyau des cellules, recherché surtout dans les maladies auto-immunes.", type: "Labos", specialite: "Rhumatologie", anglais: "Antinuclear Antibody (ANA)", appele: "anticorps antinucléaire (AAN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anticorps%20antinucl%C3%A9aires" }
  ] },
  { abr: "FAP", sens: [
    { nom: "Fibrillation Auriculaire Paroxystique", texte: "Fibrillation auriculaire qui arrive par crises et s'arrête d'elle-même.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Paroxysmal Atrial Fibrillation (PAF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fibrillation%20auriculaire" }
  ] },
  { abr: "FAV", aussi: ["F.A.V."], sens: [
    { nom: "Fistule ArtérioVeineuse", texte: "Passage direct entre une artère et une veine. Peut être créé par un chirurgien pour l'hémodialyse.", type: "Intervention", specialite: "CCVT", anglais: "Arteriovenous Fistula (AVF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fistule%20art%C3%A9rioveineuse" }
  ] },
  { abr: "FC", aussi: ["F.C."], sens: [
    { nom: "Fausse Couche", texte: "Perte naturelle d'une grossesse dans les premiers mois.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Miscarriage", appelee: "avortement spontané", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fausse%20couche" },
    { nom: "Fréquence Cardiaque", texte: "Nombre de battements du cœur par minute.", type: "Examen", specialite: "Cardiologie", anglais: "Heart Rate (HR)", appelee: "pouls", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fr%C3%A9quence%20cardiaque" }
  ] },
  { abr: "FCF", sens: [
    { nom: "Fréquence du Cœur Fœtal", texte: "Nombre de battements par minute du cœur du bébé, avant la naissance.", type: "Examen", specialite: "Gynécologie", anglais: "Fetal Heart Rate (FHR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20cardiaque%20foetal" }
  ] },
  { abr: "FCMT", aussi: ["F.C.M.T."], sens: [
    { nom: "Fréquence Cardiaque Maximale Théorique", texte: "Nombre maximal de battements par minute attendu à l'effort, calculé surtout selon l'âge.", type: "Examen", specialite: "Cardiologie", anglais: "Predicted Maximum Heart Rate", verifie: true }
  ] },
  { abr: "Fct", aussi: ["FCT"], sens: [
    { nom: "Fonction", texte: "Rôle ou fonctionnement d'un organe.", type: "Général", specialite: "Général", anglais: "Function", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/fonction/34452" }
  ] },
  { abr: "Fe", aussi: ["FE"], sens: [
    { nom: "Fer", texte: "Minéral nécessaire pour fabriquer les globules rouges.", type: "Labos", specialite: "Hémato-Onco", anglais: "Iron (Fe)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fer" }
  ] },
  { abr: "FE", aussi: ["F.E."], sens: [
    { nom: "Fraction d'Éjection", texte: "Part du sang que le cœur pousse à chaque battement.", type: "Examen", specialite: "Cardiologie", anglais: "Ejection Fraction (EF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9jection%20ventriculaire%20%28fraction%20d%27%29" }
  ] },
  { abr: "FEM", aussi: ["F.E.M."], sens: [
    { nom: "Flot Expiratoire Maximum", texte: "Vitesse maximale du souffle quand on expire très fort. Sert à suivre l'asthme.", type: "Examen", specialite: "Pneumologie", anglais: "Peak Expiratory Flow (PEF)", appele: "débit expiratoire de pointe (DEP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20expiratoire%20de%20pointe" }
  ] },
  { abr: "Fém.", sens: [
    { nom: "Féminin", texte: "De sexe féminin.", type: "Général", specialite: "Général", anglais: "Female", verifie: true }
  ] },
  { abr: "FEV", aussi: ["F.E.V."], sens: [
    { nom: "Volume Expiratoire Forcé", texte: "Quantité d'air soufflée très fort, mesurée surtout pendant la première seconde.", type: "Examen", specialite: "Pneumologie", anglais: "Forced Expiratory Volume (FEV)", appele: "VEMS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20expiratoire%20maximal%20par%20seconde" }
  ] },
  { abr: "FEVG", aussi: ["F.E.V.G."], sens: [
    { nom: "Fraction d'Éjection du Ventricule Gauche", texte: "Part du sang que le ventricule gauche pousse à chaque battement. Elle est basse dans certaines insuffisances cardiaques.", type: "Examen", specialite: "Cardiologie", anglais: "Left Ventricular Ejection Fraction (LVEF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9jection%20ventriculaire%20%28fraction%20d%27%29" }
  ] },
  { abr: "FFP", aussi: ["F.F.P.", "F.E.P."], sens: [
    { nom: "Plasma Frais Congelé", texte: "Partie liquide du sang, congelée puis donnée par transfusion pour aider la coagulation.", type: "Médication", specialite: "Hémato-Onco", anglais: "Fresh Frozen Plasma (FFP)", appele: "PFC", verifie: true }
  ] },
  { abr: "FG", aussi: ["F.G."], sens: [
    { nom: "Filtration Glomérulaire", texte: "Vitesse à laquelle les reins filtrent le sang.", type: "Labos", specialite: "Néphrologie", anglais: "Glomerular Filtration Rate (GFR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=filtration%20glom%C3%A9rulaire" }
  ] },
  { abr: "FH", aussi: ["F.H."], sens: [
    { nom: "Faisceau de His", texte: "Fibres qui transmettent le signal électrique vers les ventricules du cœur.", type: "Anatomie", specialite: "Cardiologie", anglais: "Bundle of His", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=faisceau%20de%20His" }
  ] },
  { abr: "FI", aussi: ["F.I.", "Fi"], sens: [
    { nom: "Facteur Intrinsèque", texte: "Substance de l'estomac qui permet d'absorber la vitamine B12.", type: "Labos", specialite: "Gastrologie", anglais: "Intrinsic Factor (IF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=facteur%20intrins%C3%A8que" },
    { nom: "Force Inspiratoire", texte: "Force avec laquelle la personne fait entrer l'air dans ses poumons.", type: "Examen", specialite: "Pneumologie", anglais: "Inspiratory Force", verifie: true },
    { nom: "Fronto-Iliaque", texte: "Position du bébé au moment de l'accouchement, quand le front se présente en premier.", type: "Examen", specialite: "Gynécologie", anglais: "Brow Presentation", appele: "présentation du front", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "FID", aussi: ["F.I.D."], sens: [
    { nom: "Fosse Iliaque Droite", texte: "Partie basse du ventre, du côté droit, où se trouve l'appendice.", type: "Anatomie", specialite: "Gastrologie", anglais: "Right Iliac Fossa (RIF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fosse%20iliaque" }
  ] },
  { abr: "FIDA", aussi: ["F.I.D.A."], sens: [
    { nom: "Fronto-Iliaque Droite Antérieure", texte: "Position du bébé à l'accouchement : front en premier, tourné vers l'avant et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Frontoanterior", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "FIDP", aussi: ["F.I.D.P."], sens: [
    { nom: "Fronto-Iliaque Droite Postérieure", texte: "Position du bébé à l'accouchement : front en premier, tourné vers l'arrière et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Frontoposterior", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "FIG", aussi: ["F.I.G."], sens: [
    { nom: "Fosse Iliaque Gauche", texte: "Partie basse du ventre, du côté gauche.", type: "Anatomie", specialite: "Gastrologie", anglais: "Left Iliac Fossa (LIF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fosse%20iliaque" }
  ] },
  { abr: "FIGA", aussi: ["F.I.G.A."], sens: [
    { nom: "Fronto-Iliaque Gauche Antérieure", texte: "Position du bébé à l'accouchement : front en premier, tourné vers l'avant et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Frontoanterior", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "FIGP", aussi: ["F.I.G.P."], sens: [
    { nom: "Fronto-Iliaque Gauche Postérieure", texte: "Position du bébé à l'accouchement : front en premier, tourné vers l'arrière et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Frontoposterior", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "FIGT", aussi: ["F.I.G.T."], sens: [
    { nom: "Fronto-Iliaque Gauche Transverse", texte: "Position du bébé à l'accouchement : front en premier, tourné vers le côté gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Frontotransverse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "Filshie", aussi: ["FILSHIE"], sens: [
    { nom: "Clips de Filshie", texte: "Petites pinces placées sur les trompes pour empêcher une grossesse.", type: "Intervention", specialite: "Gynécologie", anglais: "Filshie Clips", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=st%C3%A9rilisation%20tubaire" }
  ] },
  { abr: "FIM", aussi: ["F.I.M."], sens: [
    { nom: "Fixation InterMaxillaire", texte: "Attacher ensemble les mâchoires du haut et du bas, pour guérir une fracture.", type: "Intervention", specialite: "ORL", anglais: "Intermaxillary Fixation (IMF)", verifie: true }
  ] },
  { abr: "FiO2", sens: [
    { nom: "Fraction d'Oxygène Inspiré", texte: "Part d'oxygène dans l'air respiré : 21 % dans l'air normal, plus avec un masque ou un respirateur.", type: "Examen", specialite: "Pneumologie", anglais: "Fraction of Inspired Oxygen (FiO2)", verifie: true }
  ] },
  { abr: "FIU", aussi: ["F.I.U."], sens: [
    { nom: "Fécondation In Utero", texte: "Fécondation qui se fait dans le corps de la femme, contrairement à la FIV.", type: "Général", specialite: "Gynécologie", anglais: "In Utero Fertilization", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=f%C3%A9condation" }
  ] },
  { abr: "FIV", aussi: ["F.I.V."], sens: [
    { nom: "Fécondation In Vitro", texte: "Technique où l'ovule est fécondé au laboratoire, puis l'embryon est placé dans l'utérus.", type: "Intervention", specialite: "Gynécologie", anglais: "In Vitro Fertilization (IVF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=f%C3%A9condation%20in%20vitro" }
  ] },
  { abr: "FK", aussi: ["F.K."], sens: [
    { nom: "Fibrose Kystique", texte: "Maladie héréditaire qui rend le mucus trop épais, surtout dans les poumons et le pancréas.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Cystic Fibrosis (CF)", appelee: "mucoviscidose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mucoviscidose" }
  ] },
  { abr: "fl", aussi: ["FL", "fld."], sens: [
    { nom: "Fluide, Liquide", texte: "Substance qui coule, comme l'eau, le sang ou un soluté.", type: "Général", specialite: "Général", anglais: "Fluid (fl)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/fluide/34266" }
  ] },
  { abr: "Flax.", aussi: ["FLAX"], sens: [
    { nom: "Flaxédil", texte: "Ancien médicament qui relâche les muscles pendant une opération.", type: "Médication", specialite: "Anesthésie", anglais: "Flaxedil (Gallamine)", appele: "gallamine", verifie: true }
  ] },
  { abr: "Flex.", sens: [
    { nom: "Flexion", texte: "Mouvement qui plie une articulation.", type: "Examen", specialite: "Physiatrie", anglais: "Flexion", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=flexion" }
  ] },
  { abr: "Fl. lat.", aussi: ["Fl. Lat."], sens: [
    { nom: "Flexion Latérale", texte: "Mouvement qui penche le corps ou la tête sur le côté.", type: "Examen", specialite: "Physiatrie", anglais: "Lateral Flexion", verifie: true }
  ] },
  { abr: "FLP", aussi: ["F.L.P."], sens: [
    { nom: "Fissure Labio-Palatine", texte: "Fente de la lèvre et du palais, présente à la naissance.", type: "Diagnostic", specialite: "ORL", anglais: "Cleft Lip and Palate", appelee: "bec-de-lièvre (terme à éviter)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fente%20labiopalatine" }
  ] },
  { abr: "FM", aussi: ["F.M."], sens: [
    { nom: "Force Musculaire", texte: "Force d'un muscle, souvent notée de 0 à 5.", type: "Examen", specialite: "Physiatrie", anglais: "Muscle Strength", verifie: true }
  ] },
  { abr: "FMOQ", sens: [
    { nom: "Fédération des Médecins Omnipraticiens du Québec", texte: "Organisation qui représente les médecins de famille du Québec.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "FO", aussi: ["F.O."], sens: [
    { nom: "Fond d'Œil", texte: "Examen de l'arrière de l'œil : rétine, vaisseaux et nerf optique.", type: "Examen", specialite: "Ophtalmologie", anglais: "Fundoscopy", appele: "ophtalmoscopie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fond%20d%27oeil" }
  ] },
  { abr: "Follow-up", sens: [
    { nom: "Suivi", texte: "Mot anglais. Rendez-vous ou contacts prévus après une consultation ou un traitement.", type: "Général", specialite: "Général", anglais: "Follow-up (F/U)", verifie: true }
  ] },
  { abr: "FOP", aussi: ["F.O.P."], sens: [
    { nom: "Foramen Ovale Perméable", texte: "Petite ouverture entre les deux oreillettes du cœur, qui ne s'est pas refermée après la naissance.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Patent Foramen Ovale (PFO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=foramen%20ovale" }
  ] },
  { abr: "FP", aussi: ["F.P."], sens: [
    { nom: "Fonction Pulmonaire", texte: "Travail des poumons : faire entrer l'air et passer l'oxygène dans le sang.", type: "Examen", specialite: "Pneumologie", anglais: "Pulmonary Function", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=exploration%20fonctionnelle%20respiratoire" },
    { nom: "Fosse Postérieure", texte: "Partie arrière et basse du crâne, où se trouvent le cervelet et le tronc cérébral.", type: "Anatomie", specialite: "Neurochirurgie", anglais: "Posterior Fossa", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fosse%20post%C3%A9rieure" }
  ] },
  { abr: "FPIES", sens: [
    { nom: "Syndrome d'Entérocolite Induite par les Protéines Alimentaires", texte: "Réaction à un aliment, surtout chez le bébé, qui cause de gros vomissements quelques heures après le repas.", type: "Diagnostic", specialite: "Immuno-Allergie", anglais: "Food Protein-Induced Enterocolitis Syndrome (FPIES)", appele: "SEIPA", verifie: true }
  ] },
  { abr: "FR", aussi: ["F.R."], sens: [
    { nom: "Facteur Rhumatoïde", texte: "Anticorps recherché dans le sang, souvent présent dans l'arthrite rhumatoïde.", type: "Labos", specialite: "Rhumatologie", anglais: "Rheumatoid Factor (RF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=facteur%20rhumato%C3%AFde" },
    { nom: "Fauteuil Roulant", texte: "Siège monté sur des roues pour se déplacer.", type: "Général", specialite: "Physiatrie", anglais: "Wheelchair (W/C)", verifie: true },
    { nom: "Fréquence Respiratoire", texte: "Nombre de respirations par minute.", type: "Examen", specialite: "Pneumologie", anglais: "Respiratory Rate (RR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fr%C3%A9quence%20respiratoire" },
    { nom: "Facteur de Risque", texte: "Ce qui augmente la probabilité d'avoir une maladie.", type: "Général", specialite: "Général", anglais: "Risk Factor", verifie: true }
  ] },
  { abr: "fr.", sens: [
    { nom: "Frère", texte: "Se dit surtout dans les antécédents familiaux.", type: "Général", specialite: "Général", anglais: "Brother", verifie: true }
  ] },
  { abr: "FS", aussi: ["F.S."], sens: [
    { nom: "Formule Sanguine", texte: "Prise de sang qui compte les globules rouges, les globules blancs et les plaquettes.", type: "Labos", specialite: "Hémato-Onco", anglais: "Complete Blood Count (CBC)", appelee: "FSC", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mogramme" }
  ] },
  { abr: "FSC", aussi: ["F.S.C."], sens: [
    { nom: "Formule Sanguine Complète", texte: "Prise de sang qui compte les globules rouges, les globules blancs et les plaquettes.", type: "Labos", specialite: "Hémato-Onco", anglais: "Complete Blood Count (CBC)", appelee: "FS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mogramme" }
  ] },
  { abr: "FSH", aussi: ["F.S.H."], sens: [
    { nom: "Hormone FolliculoStimulante", texte: "Hormone du cerveau qui fait mûrir les ovules et aide à fabriquer les spermatozoïdes.", type: "Labos", specialite: "Endocrinologie", anglais: "Follicle-Stimulating Hormone (FSH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20folliculostimulante" }
  ] },
  { abr: "ft", aussi: ["FT"], sens: [
    { nom: "Fait, Faite", texte: "Action ou examen terminé.", type: "Général", specialite: "Général", anglais: "Done", verifie: true }
  ] },
  { abr: "FTA-ABS", aussi: ["F.T.A."], sens: [
    { nom: "Test de la Syphilis", texte: "Prise de sang qui confirme si la personne a ou a déjà eu la syphilis.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Fluorescent Treponemal Antibody Absorption (FTA-ABS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=FTA" }
  ] },
  { abr: "FTC", aussi: ["F.T.C."], sens: [
    { nom: "Faible Teneur Calorique", texte: "Se dit d'une alimentation qui contient peu de calories.", type: "Général", specialite: "Général", anglais: "Low Calorie", verifie: true }
  ] },
  { abr: "Fundus", sens: [
    { nom: "Fond de l'Œil", texte: "Arrière de l'œil. Se dit aussi du fond d'un autre organe, comme l'estomac ou l'utérus.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Fundus", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/fundus/35588" }
  ] },
  { abr: "FUO", aussi: ["F.U.O."], sens: [
    { nom: "Fièvre d'Origine Inconnue", texte: "Fièvre qui dure, sans cause trouvée malgré les examens.", type: "Diagnostic", specialite: "Med Interne", anglais: "Fever of Unknown Origin (FUO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fi%C3%A8vre%20prolong%C3%A9e" }
  ] },
  { abr: "FV", aussi: ["F.V."], sens: [
    { nom: "Fibrillation Ventriculaire", texte: "Le cœur tremble au lieu de pomper le sang. C'est un arrêt cardiaque : il faut un choc électrique rapidement.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Ventricular Fibrillation (VF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fibrillation%20ventriculaire" }
  ] },
  { abr: "Fx", aussi: ["FX", "fx", "Fract.", "fract."], sens: [
    { nom: "Fracture", texte: "Os cassé.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Fracture (Fx)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fracture" }
  ] },

  /* ----- Les mots de la lettre F : des termes qui ne sont pas des abréviations ----- */

  { abr: "Facial", sens: [
    { nom: "Qui Concerne le Visage", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/facial/32579" }
  ] },
  { abr: "Facteurs de risque", sens: [
    { nom: "Ce qui Augmente la Probabilité d'Être Malade", texte: "Par exemple, le tabac ou l'âge.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Facteurs de risque de récidive d'une crise d'épilepsie", sens: [
    { nom: "Ce qui Augmente le Risque d'une Autre Crise", texte: "Lésion du cerveau, alcool, fièvre, manque de sucre dans le sang ou crise pendant la nuit.", type: "Général", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Facteur tératogène", sens: [
    { nom: "Ce qui Peut Causer une Malformation Chez le Bébé", texte: "Pendant la grossesse. Exemples : l'alcool ou certains médicaments.", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9ratog%C3%A8ne" }
  ] },
  { abr: "Fasciculation", sens: [
    { nom: "Petite Contraction Involontaire d'un Muscle", texte: "Elle est visible sous la peau.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fasciculation" }
  ] },
  { abr: "Fasciite", sens: [
    { nom: "Inflammation d'un Fascia", texte: "Le fascia est le tissu qui enveloppe les muscles.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fasciite" }
  ] },
  { abr: "Fausse couche", sens: [
    { nom: "Perte Naturelle d'une Grossesse", texte: "Arrive dans les premiers mois.", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fausse%20couche" }
  ] },
  { abr: "Faux croup", sens: [
    { nom: "Inflammation de la Gorge et de la Trachée", texte: "Chez l'enfant, avec une toux qui ressemble à un aboiement.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=laryngite%20striduleuse" }
  ] },
  { abr: "Faux positif", sens: [
    { nom: "Résultat qui Indique une Maladie à Tort", texte: "Le test dit que la personne est malade, alors qu'elle ne l'est pas.", type: "Examen", specialite: "Général", verifie: true }
  ] },
  { abr: "Fécal", sens: [
    { nom: "Qui Concerne les Selles", type: "Général", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=f%C3%A9cal" }
  ] },
  { abr: "Fèces", sens: [
    { nom: "Selles, Excréments", type: "Général", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=f%C3%A8ces" }
  ] },
  { abr: "Fénofibrate", sens: [
    { nom: "Médicament Contre les Triglycérides Élevés", texte: "Il diminue certaines graisses dans le sang.", type: "Médication", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fibrates" }
  ] },
  { abr: "Fessier", sens: [
    { nom: "Qui Concerne les Fesses", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Fibrillation ventriculaire", sens: [
    { nom: "Arrêt Cardiaque où le Cœur Tremble", texte: "Le cœur ne pompe plus le sang. Il faut un choc électrique rapidement.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fibrillation%20ventriculaire" }
  ] },
  { abr: "Fibro-", sens: [
    { nom: "Fibreux, Fait de Fibres", texte: "Exemple : fibrocartilage, un cartilage renforcé par des fibres.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Fibrose hépatique", sens: [
    { nom: "Cicatrices dans le Foie", texte: "Elles peuvent mener à une cirrhose.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fibrose%20h%C3%A9patique" }
  ] },
  { abr: "Fistule", sens: [
    { nom: "Passage Anormal Entre Deux Organes", texte: "Peut aussi relier un organe et la peau.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fistule" }
  ] },
  { abr: "Fistule lacrymale", sens: [
    { nom: "Passage Anormal Entre le Conduit des Larmes et la Peau", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fistule%20lacrymale" }
  ] },
  { abr: "Flatulence", sens: [
    { nom: "Gaz dans l'Intestin", texte: "Donne l'impression d'avoir le ventre gonflé.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=flatulence" }
  ] },
  { abr: "Flexion", sens: [
    { nom: "Mouvement qui Plie une Articulation", type: "Examen", specialite: "Physiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=flexion" }
  ] },
  { abr: "Flore intestinale", sens: [
    { nom: "Microbes Utiles de l'Intestin", texte: "On dit aussi « microbiote ».", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=flore%20intestinale" }
  ] },
  { abr: "Flutter atrial", sens: [
    { nom: "Battements Trop Rapides des Oreillettes du Cœur", texte: "Les battements sont réguliers, contrairement à la fibrillation.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=flutter%20atrial" }
  ] },
  { abr: "Fond d'œil", sens: [
    { nom: "Examen de l'Arrière de l'Œil", texte: "Montre la rétine, les vaisseaux et le nerf optique.", type: "Examen", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fond%20d%27oeil" }
  ] },
  { abr: "Formule sanguine", sens: [
    { nom: "Prise de Sang qui Compte les Cellules du Sang", texte: "Globules rouges, globules blancs et plaquettes.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mogramme" }
  ] },
  { abr: "Fracture", sens: [
    { nom: "Os Cassé", texte: "La cassure est totale ou partielle.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fracture" }
  ] },
  { abr: "Frottis", sens: [
    { nom: "Prélèvement de Cellules Pour les Voir au Microscope", texte: "Se fait avec un petit bâton ou une brosse. Exemple : test Pap.", type: "Examen", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=frottis" }
  ] },
  { abr: "Fundoplicature de Nissen", sens: [
    { nom: "Opération Contre le Reflux", texte: "On enroule le haut de l'estomac autour de l'œsophage.", type: "Intervention", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fundoplicature" }
  ] },
  { abr: "Furoncle", sens: [
    { nom: "Bouton Profond et Douloureux, Rempli de Pus", texte: "Se forme autour d'un poil.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=furoncle" }
  ] },


  /* ===== 07 — LETTRE G ===== */

  { abr: "g", aussi: ["gr", "G", "gm", "gche"], sens: [
    { nom: "Gramme", texte: "Unité de poids. Mille grammes font un kilogramme.", type: "Général", specialite: "Général", anglais: "Gram (g)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gramme/37810" },
    { nom: "Gauche", texte: "Côté gauche du corps.", type: "Général", specialite: "Général", anglais: "Left (L)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gauche" }
  ] },
  { abr: "GA", aussi: ["G.A."], sens: [
    { nom: "Glaucome Aigu", texte: "Pression très élevée et soudaine dans l'œil, avec douleur et vision trouble. C'est une urgence.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Acute Glaucoma", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glaucome%20aigu" },
    { nom: "Gériatrie Active", texte: "Service qui aide les personnes âgées hospitalisées à retrouver leur autonomie.", type: "Administratif", specialite: "Gériatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=g%C3%A9riatrie" }
  ] },
  { abr: "GABA", aussi: ["G.A.B.A."], sens: [
    { nom: "Acide Gamma-Aminobutyrique", texte: "Messager du système nerveux qui calme l'activité du cerveau.", type: "Labos", specialite: "Neurologie", anglais: "Gamma-Aminobutyric Acid (GABA)", verifie: true }
  ] },
  { abr: "GAC", sens: [
    { nom: "Guide Alimentaire Canadien", texte: "Conseils du gouvernement du Canada pour bien manger.", type: "Général", specialite: "Général", anglais: "Canada's Food Guide", verifie: true }
  ] },
  { abr: "GARE", aussi: ["G.A.R.E."], sens: [
    { nom: "Grossesse À Risque Élevé", texte: "Grossesse qui demande un suivi plus serré, pour protéger la mère ou le bébé.", type: "Général", specialite: "Gynécologie", anglais: "High-Risk Pregnancy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=grossesse%20%C3%A0%20risque" }
  ] },
  { abr: "Gastro", aussi: ["Gastr. Ent.", "Gastr-entérol."], sens: [
    { nom: "Gastro-Entérite", texte: "Inflammation de l'estomac et de l'intestin, avec diarrhée et vomissements.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Gastroenteritis", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gastro-ent%c3%a9rite/36229" },
    { nom: "Gastro-Entérologie", texte: "Spécialité du système digestif : estomac, intestin, foie, pancréas.", type: "Général", specialite: "Gastrologie", anglais: "Gastroenterology (GI)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gastro-ent%c3%a9rologie/36230" }
  ] },
  { abr: "gaz art.", aussi: ["gaz. art."], sens: [
    { nom: "Gaz Artériel", texte: "Prise de sang dans une artère, qui mesure l'oxygène, le gaz carbonique et l'acidité.", type: "Labos", specialite: "Pneumologie", anglais: "Arterial Blood Gas (ABG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gaz%20du%20sang" }
  ] },
  { abr: "GB", aussi: ["G.B."], sens: [
    { nom: "Globule Blanc", texte: "Cellule du sang qui défend le corps contre les infections.", type: "Labos", specialite: "Hémato-Onco", anglais: "White Blood Cell (WBC)", appele: "leucocyte", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leucocyte" },
    { nom: "Guillain-Barré", texte: "Maladie où le système de défense attaque les nerfs, ce qui cause une faiblesse qui monte des jambes vers le haut.", type: "Diagnostic", specialite: "Neurologie", anglais: "Guillain-Barré Syndrome (GBS)", appele: "syndrome de Guillain-Barré", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/maladies-des-nerfs-p%C3%A9riph%C3%A9riques-et-maladies-apparent%C3%A9es/syndrome-de-guillain-barr%C3%A9-sgb" }
  ] },
  { abr: "GCAO", aussi: ["G.C.A.O."], sens: [
    { nom: "Glaucome Chronique à Angle Ouvert", texte: "Maladie lente du nerf de l'œil, souvent liée à une pression trop élevée. Elle réduit la vision sur les côtés.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Open-Angle Glaucoma (OAG)", appele: "glaucome simple", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glaucome%20primitif%20%C3%A0%20angle%20ouvert" }
  ] },
  { abr: "GCH", aussi: ["G.C.H."], sens: [
    { nom: "Réaction du Greffon Contre l'Hôte", texte: "Complication d'une greffe de moelle : les cellules du donneur attaquent le corps de la personne greffée.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Graft-Versus-Host Disease (GVHD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9action%20du%20greffon%20contre%20l%27h%C3%B4te" }
  ] },
  { abr: "GCS", aussi: ["G.C.S."], sens: [
    { nom: "Glaucome Chronique Simple", texte: "Maladie lente du nerf de l'œil, souvent liée à une pression trop élevée. Elle réduit la vision sur les côtés.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Open-Angle Glaucoma (OAG)", appele: "glaucome à angle ouvert (GCAO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glaucome%20primitif%20%C3%A0%20angle%20ouvert" },
    { nom: "Échelle de Glasgow", texte: "Score de 3 à 15 qui mesure l'état de conscience. 15 est normal.", type: "Examen", specialite: "Neurologie", anglais: "Glasgow Coma Scale (GCS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9chelle%20du%20coma%20de%20Glasgow" }
  ] },
  { abr: "Gde", sens: [
    { nom: "Garde", texte: "Infirmière ou infirmier ; période de travail où l'on reste disponible.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "GE", aussi: ["G.E."], sens: [
    { nom: "Gastro-Entérite", texte: "Inflammation de l'estomac et de l'intestin, avec diarrhée et vomissements.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Gastroenteritis", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gastro-ent%c3%a9rite/36229" }
  ] },
  { abr: "GEU", aussi: ["G.E.U."], sens: [
    { nom: "Grossesse Extra-Utérine", texte: "Grossesse qui se développe hors de l'utérus, souvent dans une trompe. C'est une urgence.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Ectopic Pregnancy", appelee: "grossesse ectopique", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-de-la-femme/troubles-en-d%C3%A9but-de-grossesse/grossesse-extra-ut%C3%A9rine" }
  ] },
  { abr: "GF", aussi: ["G.F."], sens: [
    { nom: "Grand Fessier", texte: "Gros muscle des fesses, qui sert à se lever et à monter les escaliers.", type: "Anatomie", specialite: "Orthopédie", anglais: "Gluteus Maximus", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=muscle%20grand%20glut%C3%A9al" }
  ] },
  { abr: "GG", aussi: ["gg"], sens: [
    { nom: "Ganglion", texte: "Petite glande qui filtre les microbes et aide le corps à se défendre.", type: "Anatomie", specialite: "Général", anglais: "Lymph Node", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noeud%20lymphatique" }
  ] },
  { abr: "GGT", aussi: ["G.G.T.", "γGT", "gamma-GT"], sens: [
    { nom: "Gamma-Glutamyl Transférase", texte: "Enzyme du foie. Un taux élevé peut indiquer un problème du foie ou une consommation d'alcool.", type: "Labos", specialite: "Gastrologie", anglais: "Gamma-Glutamyl Transferase (GGT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gamma-glutamyltransf%C3%A9rase" }
  ] },
  { abr: "GH", aussi: ["gh"], sens: [
    { nom: "Hormone de Croissance", texte: "Hormone de l'hypophyse qui fait grandir les enfants.", type: "Labos", specialite: "Endocrinologie", anglais: "Growth Hormone (GH)", appelee: "hormone somatotrope", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20de%20croissance" }
  ] },
  { abr: "GI", aussi: ["G.I."], sens: [
    { nom: "Gastro-Intestinal", texte: "Qui concerne l'estomac et l'intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Gastrointestinal (GI)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gastro-intestinal/36236" }
  ] },
  { abr: "gluc.", sens: [
    { nom: "Glucose", texte: "Sucre du sang, principale source d'énergie du corps.", type: "Labos", specialite: "Endocrinologie", anglais: "Glucose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glucose" }
  ] },
  { abr: "glyc.", sens: [
    { nom: "Glycémie", texte: "Quantité de sucre dans le sang.", type: "Labos", specialite: "Endocrinologie", anglais: "Blood Sugar", appelee: "taux de sucre", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glyc%C3%A9mie" }
  ] },
  { abr: "GM", aussi: ["G.M."], sens: [
    { nom: "Grand Mal", texte: "Ancien nom d'une crise d'épilepsie avec perte de connaissance et secousses de tout le corps.", type: "Diagnostic", specialite: "Neurologie", anglais: "Tonic-Clonic Seizure", appele: "crise tonicoclonique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tonicoclonique%20%28crise%29" }
  ] },
  { abr: "GMF-A", sens: [
    { nom: "Groupe de Médecine de Famille - Accès", texte: "Clinique ouverte le soir et la fin de semaine, aussi pour les personnes sans médecin de famille.", type: "Administratif", specialite: "Général", appele: "super-clinique", verifie: true }
  ] },
  { abr: "GMF-R", sens: [
    { nom: "Groupe de Médecine de Famille - Réseau", texte: "Clinique ouverte le soir et la fin de semaine, aussi pour les personnes sans médecin de famille.", type: "Administratif", specialite: "Général", appele: "super-clinique", verifie: true }
  ] },
  { abr: "GMF-U", sens: [
    { nom: "Groupe de Médecine de Famille Universitaire", texte: "Clinique où l'on forme aussi de futurs médecins de famille.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "GN", aussi: ["G.N."], sens: [
    { nom: "GloméruloNéphrite", texte: "Inflammation des filtres des reins.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Glomerulonephritis (GN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glom%C3%A9rulon%C3%A9phrite" },
    { nom: "Gram-Négatif", texte: "Groupe de bactéries, reconnu au microscope par une coloration. Aide à choisir l'antibiotique.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Gram-Negative", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coloration%20de%20Gram" }
  ] },
  { abr: "GNA", aussi: ["G.N.A."], sens: [
    { nom: "GloméruloNéphrite Aiguë", texte: "Inflammation soudaine des filtres des reins.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Acute Glomerulonephritis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glom%C3%A9rulon%C3%A9phrite%20aig%C3%BCe" }
  ] },
  { abr: "GNC", aussi: ["G.N.C."], sens: [
    { nom: "GloméruloNéphrite Chronique", texte: "Inflammation durable des filtres des reins, qui les abîme peu à peu.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Chronic Glomerulonephritis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glom%C3%A9rulon%C3%A9phrite%20chronique" }
  ] },
  { abr: "GO", aussi: ["G.O."], sens: [
    { nom: "Grand Oblique", texte: "Muscle du côté du ventre, qui aide à tourner le tronc.", type: "Anatomie", specialite: "Orthopédie", anglais: "External Oblique", appele: "oblique externe", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=muscle%20oblique%20externe%20de%20l%27abdomen" }
  ] },
  { abr: "GPA", aussi: ["G.P.A."], sens: [
    { nom: "Gravida, Para, Aborta", texte: "Trois chiffres : nombre de grossesses, d'accouchements et de grossesses interrompues.", type: "Général", specialite: "Gynécologie", anglais: "Gravida, Para, Abortus (GPA)", verifie: true }
  ] },
  { abr: "GR", aussi: ["G.R.", "gr"], sens: [
    { nom: "Globule Rouge", texte: "Cellule du sang qui transporte l'oxygène.", type: "Labos", specialite: "Hémato-Onco", anglais: "Red Blood Cell (RBC)", appele: "hématie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matie" }
  ] },
  { abr: "gr", sens: [
    { nom: "Grain", texte: "Ancienne unité de poids, d'environ 60 mg. À ne pas confondre avec « gramme ».", type: "Médication", specialite: "Général", anglais: "Grain (gr)", verifie: true }
  ] },
  { abr: "Gram -", aussi: ["Gram-", "Gram"], sens: [
    { nom: "Gram Négatif", texte: "Groupe de bactéries, reconnu au microscope par une coloration. Aide à choisir l'antibiotique.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Gram-Negative", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coloration%20de%20Gram" }
  ] },
  { abr: "Gram +", aussi: ["Gram+"], sens: [
    { nom: "Gram Positif", texte: "Groupe de bactéries, reconnu au microscope par une coloration. Aide à choisir l'antibiotique.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Gram-Positive", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=coloration%20de%20Gram" }
  ] },
  { abr: "Grav.", sens: [
    { nom: "Gravida", texte: "Nombre de grossesses.", type: "Général", specialite: "Gynécologie", anglais: "Gravida (G)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gravidit%c3%a9/38031" }
  ] },
  { abr: "GS", sens: [
    { nom: "Gestion du Sevrage", texte: "Soins pour arrêter l'alcool ou une drogue en sécurité.", type: "Intervention", specialite: "Psychiatrie", anglais: "Withdrawal Management", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sevrage" }
  ] },
  { abr: "GSC", aussi: ["G.S.C."], sens: [
    { nom: "Glaucome Simple Chronique", texte: "Maladie lente du nerf de l'œil, souvent liée à une pression trop élevée. Elle réduit la vision sur les côtés.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Open-Angle Glaucoma (OAG)", appele: "glaucome à angle ouvert (GCAO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glaucome%20primitif%20%C3%A0%20angle%20ouvert" }
  ] },
  { abr: "GT", aussi: ["G.T."], sens: [
    { nom: "Grossesse à Terme", texte: "Grossesse arrivée à sa fin normale, vers 40 semaines.", type: "Général", specialite: "Gynécologie", anglais: "Term Pregnancy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accouchement%20%C3%A0%20terme" }
  ] },
  { abr: "gtt", aussi: ["Gtt.", "gtte"], sens: [
    { nom: "Goutte", texte: "Petite quantité de liquide, par exemple pour les yeux ou un soluté.", type: "Médication", specialite: "Général", anglais: "Drop (gtt)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=goutte" }
  ] },
  { abr: "GU", aussi: ["G.U."], sens: [
    { nom: "Génito-Urinaire", texte: "Qui concerne les organes génitaux et les voies urinaires.", type: "Anatomie", specialite: "Urologie", anglais: "Genitourinary (GU)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/g%c3%a9nito-urinaire/36586" }
  ] },
  { abr: "GVO", aussi: ["G.V.O."], sens: [
    { nom: "Garder Veine Ouverte", texte: "Soluté donné très lentement, pour que la veine reste disponible.", type: "Médication", specialite: "Général", anglais: "Keep Vein Open (KVO)", verifie: true }
  ] },
  { abr: "Gy", aussi: ["gy"], sens: [
    { nom: "Gray", texte: "Unité qui mesure la dose de radiation reçue.", type: "Général", specialite: "Hémato-Onco", anglais: "Gray (Gy)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gray" }
  ] },
  { abr: "gyn.", aussi: ["gynéco."], sens: [
    { nom: "Gynécologie", texte: "Spécialité de la santé des organes génitaux de la femme.", type: "Général", specialite: "Gynécologie", anglais: "Gynecology (Gyn)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gyn%C3%A9cologie" }
  ] },

  /* ----- Les mots de la lettre G : des termes qui ne sont pas des abréviations ----- */

  { abr: "Gamma-Knife", sens: [
    { nom: "Appareil de Radiation Très Précise Pour le Cerveau", texte: "Envoie une forte dose sur une lésion, sans ouvrir le crâne.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radiochirurgie" }
  ] },
  { abr: "Ganglion", sens: [
    { nom: "Petite Glande qui Filtre les Microbes", texte: "Aide le corps à se défendre.", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noeud%20lymphatique" }
  ] },
  { abr: "Ganglion de Gasser", sens: [
    { nom: "Groupe de Cellules Nerveuses à la Base du Crâne", texte: "Responsable des sensations du visage. Son atteinte peut causer de fortes douleurs.", type: "Anatomie", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ganglion%20trig%C3%A9minal" }
  ] },
  { abr: "Gastrectomie", sens: [
    { nom: "Opération qui Enlève l'Estomac", texte: "En partie ou au complet.", type: "Intervention", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gastrectomie" }
  ] },
  { abr: "Gastro-", aussi: ["Gastr-"], sens: [
    { nom: "Estomac", texte: "Exemples : gastrite, gastroscopie.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Gastrique", sens: [
    { nom: "Qui Concerne l'Estomac", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gastrique/36225" }
  ] },
  { abr: "Gastro-entérite", sens: [
    { nom: "Inflammation de l'Estomac et de l'Intestin", texte: "Cause de la diarrhée et des vomissements.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gastro-ent%c3%a9rite/36229" }
  ] },
  { abr: "Gastrointestinal", sens: [
    { nom: "Qui Concerne l'Estomac et l'Intestin", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gastro-intestinal/36236" }
  ] },
  { abr: "Genou", sens: [
    { nom: "Articulation Entre la Cuisse et la Jambe", type: "Anatomie", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=genou" }
  ] },
  { abr: "Gériatrique", aussi: ["Gériatrie"], sens: [
    { nom: "Qui Concerne la Santé des Personnes Âgées", type: "Général", specialite: "Gériatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=g%C3%A9riatrie" }
  ] },
  { abr: "Glande gastrique", sens: [
    { nom: "Petite Glande de l'Estomac", texte: "Fabrique l'acide et les sucs pour digérer.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Glande mammaire", sens: [
    { nom: "Partie du Sein qui Fabrique le Lait", type: "Anatomie", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glande%20mammaire" }
  ] },
  { abr: "Glande salivaire", sens: [
    { nom: "Glande qui Fabrique la Salive", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Glande sublinguale", sens: [
    { nom: "Glande à Salive Située Sous la Langue", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glande%20sublinguale" }
  ] },
  { abr: "Glioblastome", sens: [
    { nom: "Cancer du Cerveau le Plus Fréquent Chez l'Adulte", texte: "Il grossit vite.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glioblastome" }
  ] },
  { abr: "Gliome", sens: [
    { nom: "Groupe de Tumeurs du Cerveau", texte: "Formées à partir des cellules qui soutiennent les neurones. Certaines sont lentes, d'autres agressives.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gliome" }
  ] },
  { abr: "Globule blanc", sens: [
    { nom: "Cellule du Sang qui Combat les Infections", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leucocyte" }
  ] },
  { abr: "Globule rouge", sens: [
    { nom: "Cellule du Sang qui Transporte l'Oxygène", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matie" }
  ] },
  { abr: "Glossodynie", sens: [
    { nom: "Sensation de Brûlure ou de Douleur à la Langue", texte: "Il n'y a pas de lésion visible.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glossodynie" }
  ] },
  { abr: "Glucose", sens: [
    { nom: "Sucre du Sang", texte: "Principale source d'énergie du corps.", type: "Labos", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glucose" }
  ] },
  { abr: "Glycémie", sens: [
    { nom: "Quantité de Sucre dans le Sang", type: "Labos", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=glyc%C3%A9mie" }
  ] },
  { abr: "Gon-", sens: [
    { nom: "Genou", texte: "Exemple : gonalgie, douleur au genou.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Gradation des tumeurs selon l'OMS", sens: [
    { nom: "Classement des Tumeurs du Cerveau de 1 à 4", texte: "Plus le chiffre est élevé, plus la tumeur est agressive.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true }
  ] },
  { abr: "Grade histologique", sens: [
    { nom: "Note Donnée à un Cancer Vu au Microscope", texte: "Plus la note est élevée, plus les cellules sont anormales.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=grade%20histopronostique" }
  ] },
  { abr: "Granulocyte basophile", sens: [
    { nom: "Globule Blanc le Plus Rare", texte: "Participe aux réactions allergiques.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polynucl%C3%A9aire%20basophile" }
  ] },
  { abr: "Gynéco-", aussi: ["Gyn-"], sens: [
    { nom: "Femme", texte: "Exemple : gynécologie.", type: "Général", specialite: "Gynécologie", verifie: true }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-gène", sens: [
    { nom: "Qui Produit, qui Cause", texte: "Exemple : pathogène, qui cause une maladie.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-graphie", sens: [
    { nom: "Examen qui Enregistre ou qui Fait une Image", texte: "Exemple : radiographie, échographie.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 08 — LETTRE H ===== */

  { abr: "H", aussi: ["h", "H.", "Hyp."], sens: [
    { nom: "Henry", texte: "Unité utilisée en électricité.", type: "Général", specialite: "Général", anglais: "Henry (H)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=henry" },
    { nom: "Hypochondre", texte: "Partie haute du ventre, sous les côtes, à droite ou à gauche.", type: "Anatomie", specialite: "Gastrologie", anglais: "Hypochondrium", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9gion%20de%20l%27hypochondre" },
    { nom: "Homme", texte: "Personne adulte de sexe masculin.", type: "Général", specialite: "Général", anglais: "Male (M)", verifie: true }
  ] },
  { abr: "h", aussi: ["H", "H.", "hr", "hor."], sens: [
    { nom: "Heure", texte: "Durée de 60 minutes.", type: "Général", specialite: "Général", anglais: "Hour (h)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/heure/39843" }
  ] },
  { abr: "H2", sens: [
    { nom: "Hydrogène", texte: "Gaz très léger, sans odeur.", type: "Général", specialite: "Général", anglais: "Hydrogen (H2)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hydrog%C3%A8ne" }
  ] },
  { abr: "H2O", sens: [
    { nom: "Eau", texte: "Formule chimique de l'eau.", type: "Général", specialite: "Général", anglais: "Water", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=eau" }
  ] },
  { abr: "H2O2", sens: [
    { nom: "Peroxyde d'Hydrogène", texte: "Liquide qui nettoie et désinfecte.", type: "Médication", specialite: "Général", anglais: "Hydrogen Peroxide", appele: "eau oxygénée", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=peroxyde%20d%27hydrog%C3%A8ne" }
  ] },
  { abr: "HA", aussi: ["H.A."], sens: [
    { nom: "Hystérectomie Abdominale", texte: "Opération qui enlève l'utérus par une ouverture dans le ventre.", type: "Intervention", specialite: "Gynécologie", anglais: "Abdominal Hysterectomy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyst%C3%A9rectomie" }
  ] },
  { abr: "HAA", aussi: ["H.A.A."], sens: [
    { nom: "Hépatite Alcoolique Aiguë", texte: "Inflammation soudaine du foie, causée par l'alcool.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Acute Alcoholic Hepatitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20alcoolique" }
  ] },
  { abr: "Hab. alim.", sens: [
    { nom: "Habitudes Alimentaires", texte: "Ce que la personne mange d'habitude, et comment.", type: "Général", specialite: "Général", anglais: "Eating Habits", verifie: true }
  ] },
  { abr: "HAD", aussi: ["H.A.D."], sens: [
    { nom: "Hormone AntiDiurétique", texte: "Hormone qui aide les reins à garder l'eau dans le corps.", type: "Labos", specialite: "Endocrinologie", anglais: "Antidiuretic Hormone (ADH)", appelee: "ADH, vasopressine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20antidiur%C3%A9tique" },
    { nom: "Hypertrophie Auriculaire Droite", texte: "Oreillette droite du cœur plus grosse que la normale.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Right Atrial Enlargement (RAE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertrophie%20auriculaire%20droite" }
  ] },
  { abr: "HAG", aussi: ["H.A.G."], sens: [
    { nom: "Hypertrophie Auriculaire Gauche", texte: "Oreillette gauche du cœur plus grosse que la normale.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Atrial Enlargement (LAE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertrophie%20auriculaire%20gauche" },
    { nom: "Hémibloc Antérieur Gauche", texte: "Signe sur l'électrocardiogramme : le signal passe mal dans une partie du côté gauche du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Anterior Fascicular Block (LAFB)", appele: "HBAG", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mibloc" }
  ] },
  { abr: "HAIV", aussi: ["H.A.I.V."], sens: [
    { nom: "HyperAlimentation IntraVeineuse", texte: "Toute l'alimentation est donnée dans une veine, sans passer par l'estomac.", type: "Intervention", specialite: "Med Interne", anglais: "Total Parenteral Nutrition (TPN)", appelee: "alimentation parentérale totale (APT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nutrition%20parent%C3%A9rale" }
  ] },
  { abr: "hall.", aussi: ["Hall."], sens: [
    { nom: "Hallucinations", texte: "Voir, entendre ou sentir quelque chose qui n'existe pas.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Hallucinations", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hallucination" }
  ] },
  { abr: "HAP", sens: [
    { nom: "Hémorragie Antepartum", texte: "Saignement du vagin dans la deuxième moitié de la grossesse, avant l'accouchement.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Antepartum Hemorrhage (APH)", verifie: true }
  ] },
  { abr: "HAPT", aussi: ["H.A.P.T."], sens: [
    { nom: "HyperAlimentation Parentérale Totale", texte: "Toute l'alimentation est donnée dans une veine, sans passer par l'estomac.", type: "Intervention", specialite: "Med Interne", anglais: "Total Parenteral Nutrition (TPN)", appelee: "alimentation parentérale totale (APT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nutrition%20parent%C3%A9rale" }
  ] },
  { abr: "HAT", aussi: ["H.A.T."], sens: [
    { nom: "Hystérectomie Abdominale Totale", texte: "Opération qui enlève l'utérus et son col, par une ouverture dans le ventre.", type: "Intervention", specialite: "Gynécologie", anglais: "Total Abdominal Hysterectomy (TAH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyst%C3%A9rectomie%20totale" }
  ] },
  { abr: "HAT-SOB", aussi: ["H.A.T. + S.O.B."], sens: [
    { nom: "Hystérectomie Abdominale Totale et Salpingo-Ovariectomie Bilatérale", texte: "Opération qui enlève l'utérus, les deux trompes et les deux ovaires, par le ventre.", type: "Intervention", specialite: "Gynécologie", anglais: "TAH-BSO", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyst%C3%A9rectomie%20totale" }
  ] },
  { abr: "HAV", aussi: ["H.A.V."], sens: [
    { nom: "Virus de l'Hépatite A", texte: "Virus du foie, transmis surtout par l'eau ou les aliments contaminés.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Hepatitis A Virus (HAV)", appele: "VHA", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20A" },
    { nom: "Hallux Valgus", texte: "Gros orteil dévié vers les autres orteils, avec une bosse sur le côté du pied.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Hallux Valgus (Bunion)", appele: "oignon", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hallux%20valgus" }
  ] },
  { abr: "Hb", aussi: ["HB"], sens: [
    { nom: "Hémoglobine", texte: "Protéine des globules rouges, qui transporte l'oxygène.", type: "Labos", specialite: "Hémato-Onco", anglais: "Hemoglobin (Hb)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9moglobine" }
  ] },
  { abr: "HBAG", aussi: ["H.B.A.G."], sens: [
    { nom: "HémiBloc Antérieur Gauche", texte: "Signe sur l'électrocardiogramme : le signal passe mal dans une partie du côté gauche du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Anterior Fascicular Block (LAFB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mibloc" }
  ] },
  { abr: "Hb-Ht", aussi: ["HB-HT"], sens: [
    { nom: "Hémoglobine et Hématocrite", texte: "Deux résultats de prise de sang qui servent à détecter une anémie ou un saignement.", type: "Labos", specialite: "Hémato-Onco", anglais: "Hemoglobin and Hematocrit (H&H)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matocrite" }
  ] },
  { abr: "HBP", aussi: ["H.B.P."], sens: [
    { nom: "Hypertrophie Bénigne de la Prostate", texte: "Prostate plus grosse avec l'âge, qui peut rendre difficile d'uriner. Ce n'est pas un cancer.", type: "Diagnostic", specialite: "Urologie", anglais: "Benign Prostatic Hyperplasia (BPH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertrophie%20b%C3%A9nigne%20de%20la%20prostate" }
  ] },
  { abr: "HBPG", aussi: ["H.B.P.G.", "HPG", "H.P.G."], sens: [
    { nom: "HémiBloc Postérieur Gauche", texte: "Signe sur l'électrocardiogramme : le signal passe mal dans une partie du côté gauche du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Posterior Fascicular Block (LPFB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mibloc" }
  ] },
  { abr: "HBPM", aussi: ["H.B.P.M."], sens: [
    { nom: "Héparine de Bas Poids Moléculaire", texte: "Médicament injecté sous la peau pour prévenir ou traiter les caillots.", type: "Médication", specialite: "Hémato-Onco", anglais: "Low Molecular Weight Heparin (LMWH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9parine%20de%20bas%20poids%20mol%C3%A9culaire" }
  ] },
  { abr: "HBsAg", aussi: ["H.B.S.Ag"], sens: [
    { nom: "Antigène de Surface de l'Hépatite B", texte: "Protéine du virus, recherchée dans le sang pour savoir si la personne est infectée.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Hepatitis B Surface Antigen (HBsAg)", appele: "antigène Australia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antig%C3%A8ne%20Australia" }
  ] },
  { abr: "HBV", aussi: ["H.B.V."], sens: [
    { nom: "Virus de l'Hépatite B", texte: "Virus du foie, transmis par le sang et les relations sexuelles. Il existe un vaccin.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Hepatitis B Virus (HBV)", appele: "VHB", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20B" }
  ] },
  { abr: "HC", aussi: ["H.C."], sens: [
    { nom: "Hernie Crurale", texte: "Partie de l'intestin qui sort par un point faible en haut de la cuisse.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Femoral Hernia", appelee: "hernie fémorale", verifie: true },
    { nom: "Hormone de Croissance", texte: "Hormone de l'hypophyse qui fait grandir les enfants.", type: "Labos", specialite: "Endocrinologie", anglais: "Growth Hormone (GH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20de%20croissance" },
    { nom: "HydroCortisone", texte: "Médicament contre l'inflammation, souvent en crème.", type: "Médication", specialite: "Endocrinologie", anglais: "Hydrocortisone", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hydrocortisone" },
    { nom: "HémoCulture", texte: "Prise de sang qui cherche des bactéries dans le sang.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Blood Culture", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9moculture" },
    { nom: "Hémorragie Cérébrale", texte: "Saignement dans le cerveau. C'est une urgence.", type: "Diagnostic", specialite: "Neurologie", anglais: "Cerebral Hemorrhage", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie%20c%C3%A9r%C3%A9brale" }
  ] },
  { abr: "HCA", aussi: ["H.C.A."], sens: [
    { nom: "Hépatite Chronique Active", texte: "Inflammation du foie qui dure et continue d'abîmer le foie.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Chronic Active Hepatitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20chronique" }
  ] },
  { abr: "HCD", aussi: ["H.C.D.", "H.D."], sens: [
    { nom: "HypoChondre Droit", texte: "Partie haute du ventre, sous les côtes, à droite. Le foie s'y trouve.", type: "Anatomie", specialite: "Gastrologie", anglais: "Right Upper Quadrant (RUQ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9gion%20de%20l%27hypochondre" }
  ] },
  { abr: "HCG", aussi: ["H.C.G.", "hCG"], sens: [
    { nom: "Hormone Gonadotrophine Chorionique", texte: "Hormone de la grossesse, mesurée dans les tests de grossesse.", type: "Labos", specialite: "Gynécologie", anglais: "Human Chorionic Gonadotropin (hCG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gonadotrophine%20chorionique" },
    { nom: "HypoChondre Gauche", texte: "Partie haute du ventre, sous les côtes, à gauche. La rate s'y trouve.", type: "Anatomie", specialite: "Gastrologie", anglais: "Left Upper Quadrant (LUQ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9gion%20de%20l%27hypochondre" }
  ] },
  { abr: "HCO3", sens: [
    { nom: "Bicarbonate", texte: "Substance du sang qui aide à garder la bonne acidité du corps.", type: "Labos", specialite: "Néphrologie", anglais: "Bicarbonate (HCO3)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bicarbonate" }
  ] },
  { abr: "HCTZ", aussi: ["H.C.T.Z."], sens: [
    { nom: "HydroChloroThiaZide", texte: "Médicament contre la haute pression, qui fait uriner davantage.", type: "Médication", specialite: "Cardiologie", anglais: "Hydrochlorothiazide (HCTZ)", verifie: true }
  ] },
  { abr: "HD", aussi: ["H.D."], sens: [
    { nom: "Hernie Discale", texte: "Disque de la colonne qui déborde et peut appuyer sur un nerf.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Herniated Disc", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20discale" },
    { nom: "Maladie de Hodgkin", texte: "Cancer du système lymphatique, qui répond souvent bien au traitement.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Hodgkin Disease (HD)", appelee: "lymphome de Hodgkin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Hodgkin%20%28maladie%20de%29" },
    { nom: "HémoDialyse", texte: "Traitement qui filtre le sang avec une machine, quand les reins ne fonctionnent plus.", type: "Intervention", specialite: "Néphrologie", anglais: "Hemodialysis (HD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9modialyse" },
    { nom: "Hémorragie Digestive", texte: "Saignement dans le tube digestif, de l'œsophage à l'anus.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Gastrointestinal Bleeding (GIB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie%20digestive" }
  ] },
  { abr: "HDB", aussi: ["H.D.B."], sens: [
    { nom: "Hémorragie Digestive Basse", texte: "Saignement dans la partie basse du tube digestif, souvent avec du sang rouge dans les selles.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Lower Gastrointestinal Bleeding (LGIB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie%20digestive" }
  ] },
  { abr: "HDH", aussi: ["H.D.H."], sens: [
    { nom: "Hémorragie Digestive Haute", texte: "Saignement de l'œsophage, de l'estomac ou du début de l'intestin. Les selles peuvent être noires.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Upper Gastrointestinal Bleeding (UGIB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie%20digestive" }
  ] },
  { abr: "HDL", sens: [
    { nom: "Lipoprotéine de Haute Densité", texte: "« Bon » cholestérol, qui aide à nettoyer les artères.", type: "Labos", specialite: "Med Interne", anglais: "High-Density Lipoprotein (HDL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipoprot%C3%A9ine%20de%20haute%20densit%C3%A9" }
  ] },
  { abr: "HE", aussi: ["H.E."], sens: [
    { nom: "Hémorroïdes Externes", texte: "Veines gonflées autour de l'anus, visibles de l'extérieur.", type: "Diagnostic", specialite: "Gastrologie", anglais: "External Hemorrhoids", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morro%C3%AFdes" }
  ] },
  { abr: "HED", aussi: ["H.E.D."], sens: [
    { nom: "Hématome ExtraDural", texte: "Sang accumulé entre le crâne et l'enveloppe du cerveau, souvent après un choc. C'est une urgence.", type: "Diagnostic", specialite: "Neurochirurgie", anglais: "Epidural Hematoma (EDH)", appele: "hématome épidural", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matome%20extradural" }
  ] },
  { abr: "Hémato.", sens: [
    { nom: "Hématologie", texte: "Spécialité des maladies du sang.", type: "Général", specialite: "Hémato-Onco", anglais: "Hematology", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matologie" }
  ] },
  { abr: "Hémo", sens: [
    { nom: "Hémoculture", texte: "Prise de sang qui cherche des bactéries dans le sang.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Blood Culture", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9moculture" }
  ] },
  { abr: "HEP", aussi: ["H.E.P."], sens: [
    { nom: "Histoire et Examen Physique", texte: "Résumé des problèmes de santé de la personne et de l'examen de son corps.", type: "Examen", specialite: "Général", anglais: "History and Physical (H&P)", verifie: true }
  ] },
  { abr: "HF", aussi: ["H.F."], sens: [
    { nom: "Hypotrophie Fœtale", texte: "Bébé plus petit que prévu pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Fetal Growth Restriction (FGR)", appele: "retard de croissance intra-utérin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypotrophie%20foetale" },
    { nom: "Hypercholestérolémie Familiale", texte: "Maladie héréditaire qui cause un cholestérol très élevé dès l'enfance.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Familial Hypercholesterolemia (FH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypercholest%C3%A9rol%C3%A9mie%20familiale" }
  ] },
  { abr: "HFS", sens: [
    { nom: "Spasme Hémifacial", texte: "Contractions involontaires d'un côté du visage.", type: "Diagnostic", specialite: "Neurologie", anglais: "Hemifacial Spasm (HFS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=spasme%20h%C3%A9mifacial" }
  ] },
  { abr: "Hg", aussi: ["HG"], sens: [
    { nom: "Mercure", texte: "Métal liquide. La pression se mesure en millimètres de mercure (mmHg).", type: "Général", specialite: "Général", anglais: "Mercury (Hg)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mercure" }
  ] },
  { abr: "Hgie", sens: [
    { nom: "Hémorragie", texte: "Saignement important.", type: "Diagnostic", specialite: "Général", anglais: "Hemorrhage", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie" }
  ] },
  { abr: "HGM", aussi: ["H.G.M."], sens: [
    { nom: "Hémoglobine Globulaire Moyenne", texte: "Quantité moyenne d'hémoglobine dans un globule rouge. Aide à trouver la cause d'une anémie.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Hemoglobin (MCH)", appelee: "TCMH", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=teneur%20corpusculaire%20moyenne%20en%20h%C3%A9moglobine" }
  ] },
  { abr: "HGO", aussi: ["H.G.O."], sens: [
    { nom: "HypoGlycémiants Oraux", texte: "Médicaments pris par la bouche contre le diabète de type 2.", type: "Médication", specialite: "Endocrinologie", anglais: "Oral Hypoglycemic Agents", verifie: true }
  ] },
  { abr: "HGOP", aussi: ["H.G.O.P."], sens: [
    { nom: "HyperGlycémie Orale Provoquée", texte: "Prises de sang avant et après une boisson sucrée, pour dépister le diabète.", type: "Labos", specialite: "Endocrinologie", anglais: "Oral Glucose Tolerance Test (OGTT)", appelee: "HGPO", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperglyc%C3%A9mie%20provoqu%C3%A9e" }
  ] },
  { abr: "HGP", aussi: ["H.G.P."], sens: [
    { nom: "HyperGlycémie Provoquée", texte: "Prises de sang avant et après avoir reçu du sucre, pour dépister le diabète.", type: "Labos", specialite: "Endocrinologie", anglais: "Glucose Tolerance Test (GTT)", appelee: "HGPO", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperglyc%C3%A9mie%20provoqu%C3%A9e" }
  ] },
  { abr: "HGPIV", aussi: ["H.G.P.I.V."], sens: [
    { nom: "HyperGlycémie Provoquée IntraVeineuse", texte: "Prises de sang après avoir reçu du sucre dans une veine, pour étudier le diabète.", type: "Labos", specialite: "Endocrinologie", anglais: "Intravenous Glucose Tolerance Test (IVGTT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperglyc%C3%A9mie%20provoqu%C3%A9e" }
  ] },
  { abr: "HGPO", aussi: ["H.G.P.O."], sens: [
    { nom: "HyperGlycémie Provoquée Orale", texte: "Prises de sang avant et après une boisson sucrée, pour dépister le diabète.", type: "Labos", specialite: "Endocrinologie", anglais: "Oral Glucose Tolerance Test (OGTT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperglyc%C3%A9mie%20provoqu%C3%A9e" }
  ] },
  { abr: "HH", aussi: ["H.H."], sens: [
    { nom: "Hernie Hiatale", texte: "Partie de l'estomac qui remonte dans le thorax. Elle peut causer des brûlures d'estomac.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Hiatal Hernia (HH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20hiatale" }
  ] },
  { abr: "HI", aussi: ["H.I."], sens: [
    { nom: "Hémorroïdes Internes", texte: "Veines gonflées à l'intérieur de l'anus, qui peuvent saigner.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Internal Hemorrhoids", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morro%C3%AFdes" },
    { nom: "Hernie Inguinale", texte: "Partie de l'intestin qui sort par un point faible dans l'aine.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Inguinal Hernia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20inguinale" }
  ] },
  { abr: "HIC", aussi: ["H.I.C."], sens: [
    { nom: "Hypertension IntraCrânienne", texte: "Pression trop élevée à l'intérieur du crâne.", type: "Diagnostic", specialite: "Neurochirurgie", anglais: "Intracranial Hypertension", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20intracr%C3%A2nienne" }
  ] },
  { abr: "HID", aussi: ["H.I.D."], sens: [
    { nom: "Hernie Inguinale Droite", texte: "Partie de l'intestin qui sort par un point faible dans l'aine, du côté droit.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Right Inguinal Hernia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20inguinale" }
  ] },
  { abr: "HIDA", aussi: ["H.I.D.A."], sens: [
    { nom: "Scintigraphie Hépatobiliaire", texte: "Images du foie et de la vésicule, après l'injection d'un produit légèrement radioactif.", type: "Examen", specialite: "Gastrologie", anglais: "HIDA Scan", verifie: true }
  ] },
  { abr: "HIG", aussi: ["H.I.G."], sens: [
    { nom: "Hernie Inguinale Gauche", texte: "Partie de l'intestin qui sort par un point faible dans l'aine, du côté gauche.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Left Inguinal Hernia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20inguinale" }
  ] },
  { abr: "HIV", aussi: ["H.I.V."], sens: [
    { nom: "Virus de l'Immunodéficience Humaine", texte: "Virus qui attaque le système de défense et peut mener au sida sans traitement.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Human Immunodeficiency Virus (HIV)", appele: "VIH", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=virus%20de%20l%27immunod%C3%A9ficience%20humaine" }
  ] },
  { abr: "HL", aussi: ["H.L."], sens: [
    { nom: "Hormone Lutéinisante", texte: "Hormone du cerveau qui déclenche l'ovulation et fait fabriquer la testostérone.", type: "Labos", specialite: "Endocrinologie", anglais: "Luteinizing Hormone (LH)", appelee: "LH", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20lut%C3%A9inisante" }
  ] },
  { abr: "HLA", aussi: ["H.L.A."], sens: [
    { nom: "Antigènes HLA", texte: "Marqueurs sur les cellules, comparés avant une greffe pour vérifier la compatibilité.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Human Leukocyte Antigen (HLA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syst%C3%A8me%20HLA" }
  ] },
  { abr: "HLP", aussi: ["H.L.P."], sens: [
    { nom: "HyperLiPidémie", texte: "Trop de graisses dans le sang.", type: "Diagnostic", specialite: "Med Interne", anglais: "Hyperlipidemia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperlipid%C3%A9mie" }
  ] },
  { abr: "HM", aussi: ["H.M."], sens: [
    { nom: "Histoire Maritale", texte: "Renseignements sur la vie de couple.", type: "Général", specialite: "Général", anglais: "Marital History", verifie: true },
    { nom: "Huile Minérale", texte: "Huile utilisée surtout contre la constipation.", type: "Médication", specialite: "Gastrologie", anglais: "Mineral Oil", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=paraffine%20liquide" }
  ] },
  { abr: "HMA", aussi: ["H.M.A."], sens: [
    { nom: "Histoire de la Maladie Actuelle", texte: "Récit du problème de santé du moment : début, évolution, symptômes.", type: "Examen", specialite: "Général", anglais: "History of Present Illness (HPI)", verifie: true }
  ] },
  { abr: "HMP", aussi: ["H.M.P."], sens: [
    { nom: "Hypertrophie Maligne de la Prostate", texte: "Ancien nom du cancer de la prostate.", type: "Diagnostic", specialite: "Urologie", anglais: "Prostate Cancer", appelee: "cancer de la prostate", verifie: true }
  ] },
  { abr: "HNP", aussi: ["H.N.P."], sens: [
    { nom: "HyperNutrition Parentérale", texte: "Alimentation donnée directement dans une veine.", type: "Intervention", specialite: "Med Interne", anglais: "Parenteral Nutrition (PN)", appelee: "alimentation parentérale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nutrition%20parent%C3%A9rale" }
  ] },
  { abr: "HNT", sens: [
    { nom: "Hydrocéphalie NormoTensive", texte: "Trop de liquide dans le cerveau, sans pression élevée. Cause des troubles de la marche, de la mémoire et de la vessie.", type: "Diagnostic", specialite: "Neurologie", anglais: "Normal Pressure Hydrocephalus (NPH)", appelee: "HPN", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hydroc%C3%A9phalie%20%C3%A0%20pression%20normale" }
  ] },
  { abr: "hosp.", aussi: ["hospit."], sens: [
    { nom: "Hospitalisation", texte: "Séjour à l'hôpital.", type: "Administratif", specialite: "Général", anglais: "Hospitalization", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hospitalisation" }
  ] },
  { abr: "HPGO", sens: [
    { nom: "HyperGlycémie Provoquée par Voie Orale", texte: "Autre écriture de « HGPO » : prises de sang avant et après une boisson sucrée, pour dépister le diabète.", type: "Labos", specialite: "Endocrinologie", anglais: "Oral Glucose Tolerance Test (OGTT)", appelee: "HGPO", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperglyc%C3%A9mie%20provoqu%C3%A9e" }
  ] },
  { abr: "HPN", aussi: ["H.P.N."], sens: [
    { nom: "Hydrocéphalie à Pression Normale", texte: "Trop de liquide dans le cerveau, sans pression élevée. Cause des troubles de la marche, de la mémoire et de la vessie.", type: "Diagnostic", specialite: "Neurologie", anglais: "Normal Pressure Hydrocephalus (NPH)", appelee: "HNT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hydroc%C3%A9phalie%20%C3%A0%20pression%20normale" },
    { nom: "Hémoglobinurie Paroxystique Nocturne", texte: "Maladie rare du sang : les globules rouges se détruisent, ce qui peut rendre l'urine foncée.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Paroxysmal Nocturnal Hemoglobinuria (PNH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Marchiafava-Micheli%20%28maladie%20de%29" }
  ] },
  { abr: "HS", aussi: ["H.S."], sens: [
    { nom: "Au Coucher", texte: "Du latin « hora somni ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "At Bedtime (HS)", verifie: true },
    { nom: "Histoire Sociale", texte: "Renseignements sur le mode de vie : travail, logement, tabac, alcool.", type: "Général", specialite: "Général", anglais: "Social History (SH)", appelee: "antécédents sociaux", verifie: true },
    { nom: "Hépatite Sérique", texte: "Ancien nom de l'hépatite B.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Hepatitis B", appelee: "hépatite B", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20B" }
  ] },
  { abr: "HSA", aussi: ["H.S.A."], sens: [
    { nom: "Hémorragie Sous-Arachnoïdienne", texte: "Saignement autour du cerveau, avec un mal de tête soudain et très fort. C'est une urgence.", type: "Diagnostic", specialite: "Neurochirurgie", anglais: "Subarachnoid Hemorrhage (SAH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie%20m%C3%A9ning%C3%A9e" }
  ] },
  { abr: "HSC", aussi: ["H.S.C."], sens: [
    { nom: "HystéroSCopie", texte: "Examen de l'intérieur de l'utérus avec une petite caméra.", type: "Examen", specialite: "Gynécologie", anglais: "Hysteroscopy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyst%C3%A9roscopie" },
    { nom: "Hémorragie Sous-Conjonctivale", texte: "Tache de sang sur le blanc de l'œil. Elle est le plus souvent sans danger.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Subconjunctival Hemorrhage", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-oculaires/maladies-de-la-conjonctive-et-de-la-scl%C3%A8re/h%C3%A9morragie-sous-conjonctivale" }
  ] },
  { abr: "HSD", aussi: ["H.S.D."], sens: [
    { nom: "Hématome Sous-Dural", texte: "Sang accumulé sous l'enveloppe du cerveau, souvent après une chute.", type: "Diagnostic", specialite: "Neurochirurgie", anglais: "Subdural Hematoma (SDH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matome%20sousdural" }
  ] },
  { abr: "HSM", aussi: ["H.S.M.", "HSMG"], sens: [
    { nom: "HépatoSplénoMégalie", texte: "Foie et rate plus gros que la normale.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Hepatosplenomegaly (HSM)", verifie: true }
  ] },
  { abr: "HSMN", sens: [
    { nom: "Neuropathie Héréditaire Sensitivo-Motrice", texte: "Maladies de famille qui abîment les nerfs : faiblesse et perte de sensibilité, surtout aux pieds.", type: "Diagnostic", specialite: "Neurologie", anglais: "Hereditary Motor and Sensory Neuropathy (HMSN)", appelee: "maladie de Charcot-Marie-Tooth", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/maladies-des-nerfs-p%C3%A9riph%C3%A9riques-et-maladies-apparent%C3%A9es/maladie-de-charcot-marie-tooth" }
  ] },
  { abr: "HSOB", aussi: ["H.S.O.B."], sens: [
    { nom: "Hystérectomie et Salpingo-Ovariectomie Bilatérale", texte: "Opération qui enlève l'utérus, les deux trompes et les deux ovaires.", type: "Intervention", specialite: "Gynécologie", anglais: "Hysterectomy with Bilateral Salpingo-Oophorectomy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyst%C3%A9rectomie%20totale" }
  ] },
  { abr: "HSV", aussi: ["H.S.V."], sens: [
    { nom: "Virus de l'Herpès Simplex", texte: "Virus qui cause les feux sauvages et l'herpès génital.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Herpes Simplex Virus (HSV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=herp%C3%A8s" }
  ] },
  { abr: "Ht", aussi: ["HT"], sens: [
    { nom: "Hématocrite", texte: "Part du sang occupée par les globules rouges.", type: "Labos", specialite: "Hémato-Onco", anglais: "Hematocrit (Hct)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matocrite" }
  ] },
  { abr: "HTA", aussi: ["H.T.A."], sens: [
    { nom: "HyperTension Artérielle", texte: "Pression du sang trop élevée dans les artères.", type: "Diagnostic", specialite: "Cardiologie", anglais: "High Blood Pressure (HBP)", appelee: "haute pression", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20art%C3%A9rielle" }
  ] },
  { abr: "HTAG", aussi: ["H.T.A.G."], sens: [
    { nom: "HyperTension Artérielle Gravidique", texte: "Haute pression qui apparaît pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Gestational Hypertension", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20art%C3%A9rielle%20gravidique" }
  ] },
  { abr: "HTAP", aussi: ["H.T.A.P."], sens: [
    { nom: "HyperTension Artérielle Pulmonaire", texte: "Pression trop élevée dans les artères des poumons, qui fatigue le cœur.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Pulmonary Arterial Hypertension (PAH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20art%C3%A9rielle%20pulmonaire" }
  ] },
  { abr: "HTIC", aussi: ["H.T.I.C."], sens: [
    { nom: "HyperTension IntraCrânienne", texte: "Pression trop élevée à l'intérieur du crâne.", type: "Diagnostic", specialite: "Neurologie", anglais: "Intracranial Hypertension", appelee: "HIC", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20intracr%C3%A2nienne" }
  ] },
  { abr: "HTO", aussi: ["H.T.O."], sens: [
    { nom: "HyperTension Oculaire", texte: "Pression trop élevée dans l'œil, qui peut mener à un glaucome.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Ocular Hypertension (OHT)", verifie: true },
    { nom: "HypoTension Orthostatique", texte: "Baisse de pression en se levant, avec étourdissement.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Orthostatic Hypotension (OH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypotension%20orthostatique" }
  ] },
  { abr: "HTP", aussi: ["H.T.P."], sens: [
    { nom: "HyperTension Portale", texte: "Pression trop élevée dans la veine qui amène le sang au foie, souvent à cause d'une cirrhose.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Portal Hypertension", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20portale" },
    { nom: "HyperTension Pulmonaire", texte: "Pression trop élevée dans les vaisseaux des poumons.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Pulmonary Hypertension (PH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20pulmonaire" }
  ] },
  { abr: "HTR", sens: [
    { nom: "HormonoThérapie de Remplacement", texte: "Hormones données surtout pour soulager les symptômes de la ménopause.", type: "Médication", specialite: "Gynécologie", anglais: "Hormone Replacement Therapy (HRT)", verifie: true }
  ] },
  { abr: "HU", aussi: ["H.U."], sens: [
    { nom: "Hauteur Utérine", texte: "Mesure du ventre de la femme enceinte, pour suivre la croissance du bébé.", type: "Examen", specialite: "Gynécologie", anglais: "Fundal Height", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hauteur%20ut%C3%A9rine" }
  ] },
  { abr: "HV", aussi: ["H.V."], sens: [
    { nom: "Hystérectomie Vaginale", texte: "Opération qui enlève l'utérus en passant par le vagin.", type: "Intervention", specialite: "Gynécologie", anglais: "Vaginal Hysterectomy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyst%C3%A9rectomie" }
  ] },
  { abr: "HVD", aussi: ["H.V.D."], sens: [
    { nom: "Hypertrophie Ventriculaire Droite", texte: "Paroi du ventricule droit du cœur plus épaisse que la normale.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Right Ventricular Hypertrophy (RVH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertrophie%20ventriculaire%20droite" }
  ] },
  { abr: "HVG", aussi: ["H.V.G."], sens: [
    { nom: "Hypertrophie Ventriculaire Gauche", texte: "Paroi du ventricule gauche du cœur plus épaisse que la normale, souvent à cause de la haute pression.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Ventricular Hypertrophy (LVH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertrophie%20ventriculaire%20gauche" }
  ] },
  { abr: "HVP", aussi: ["H.V.P."], sens: [
    { nom: "Hypertension Veineuse Pulmonaire", texte: "Pression trop élevée dans les veines des poumons, souvent à cause du côté gauche du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Pulmonary Venous Hypertension", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20pulmonaire" }
  ] },
  { abr: "HVS", aussi: ["H.V.S."], sens: [
    { nom: "Herpès Virus Simplex", texte: "Virus qui cause les feux sauvages et l'herpès génital.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Herpes Simplex Virus (HSV)", appele: "HSV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=herp%C3%A8s" }
  ] },
  { abr: "HVT", aussi: ["H.V.T."], sens: [
    { nom: "Hystérectomie Vaginale Totale", texte: "Opération qui enlève l'utérus et son col, en passant par le vagin.", type: "Intervention", specialite: "Gynécologie", anglais: "Total Vaginal Hysterectomy (TVH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyst%C3%A9rectomie%20totale" }
  ] },
  { abr: "Hx", aussi: ["HX"], sens: [
    { nom: "Histoire", texte: "Antécédents de la personne ou récit de sa maladie.", type: "Général", specialite: "Général", anglais: "History (Hx)", verifie: true }
  ] },
  { abr: "HypoT4", sens: [
    { nom: "Hypothyroïdie", texte: "Glande thyroïde trop lente : fatigue, frilosité, prise de poids.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Hypothyroidism", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypothyro%C3%AFdie" }
  ] },
  { abr: "HZ", aussi: ["H.Z."], sens: [
    { nom: "Herpès Zoster", texte: "Nom médical du zona : éruption douloureuse causée par le virus de la varicelle.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Herpes Zoster (Shingles)", appele: "zona", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=zona" }
  ] },
  { abr: "Hz", sens: [
    { nom: "Hertz", texte: "Unité de fréquence, utilisée pour les sons et l'électricité.", type: "Général", specialite: "Général", anglais: "Hertz (Hz)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hertz" }
  ] },

  /* ----- Les mots de la lettre H : des termes qui ne sont pas des abréviations ----- */

  { abr: "Hadronthérapie", sens: [
    { nom: "Radiothérapie Très Précise", texte: "Faite avec des protons ou d'autres particules.", type: "Intervention", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hadronth%C3%A9rapie" }
  ] },
  { abr: "Hallux valgus", sens: [
    { nom: "Gros Orteil Dévié Vers les Autres Orteils", texte: "Forme une bosse sur le côté du pied. Aussi appelé « oignon ».", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hallux%20valgus" }
  ] },
  { abr: "Hamartome", sens: [
    { nom: "Masse Bénigne Faite de Tissus Normaux Mal Organisés", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hamartome" }
  ] },
  { abr: "Hémangioblastome", sens: [
    { nom: "Tumeur Bénigne Riche en Vaisseaux", texte: "Située le plus souvent dans le cervelet. Elle grossit lentement.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mangioblastome" }
  ] },
  { abr: "Hématémèse", sens: [
    { nom: "Vomissement de Sang", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mat%C3%A9m%C3%A8se" }
  ] },
  { abr: "Hématochézie", sens: [
    { nom: "Sang Rouge dans les Selles", type: "Diagnostic", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Hématome", sens: [
    { nom: "Sang Accumulé dans un Tissu", texte: "Arrive souvent après un coup.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9matome" }
  ] },
  { abr: "Hémo-", aussi: ["Hém-", "Hémato-"], sens: [
    { nom: "Sang", texte: "Exemple : hémostase, arrêt d'un saignement.", type: "Général", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Hémi-", sens: [
    { nom: "Moitié", texte: "Exemple : hémiplégie, paralysie d'une moitié du corps.", type: "Général", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Héminégligence", sens: [
    { nom: "Oubli d'un Côté du Corps ou de l'Espace", texte: "La personne ignore un côté de son corps ou de ce qui l'entoure, souvent après un AVC.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9min%C3%A9gligence" }
  ] },
  { abr: "Hémiplégie", sens: [
    { nom: "Paralysie d'un Côté du Corps", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mipl%C3%A9gie" }
  ] },
  { abr: "Hémoconcentration", sens: [
    { nom: "Sang Plus Épais que la Normale", texte: "Arrive parce que le sang manque de liquide.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9moconcentration" }
  ] },
  { abr: "Hémogramme", sens: [
    { nom: "Prise de Sang qui Compte les Cellules du Sang", texte: "Globules rouges, globules blancs et plaquettes.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mogramme" }
  ] },
  { abr: "Hémopathie", sens: [
    { nom: "Maladie du Sang", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mopathie" }
  ] },
  { abr: "Hémopathie maligne", sens: [
    { nom: "Cancer du Sang", texte: "Par exemple, la leucémie ou le lymphome.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Hémorragie", sens: [
    { nom: "Saignement Important", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie" }
  ] },
  { abr: "Hémorragie digestive haute", sens: [
    { nom: "Saignement du Haut du Tube Digestif", texte: "Vient de l'œsophage, de l'estomac ou du début de l'intestin. Les selles peuvent être noires.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morragie%20digestive" }
  ] },
  { abr: "Hémorroïdes", sens: [
    { nom: "Veines Gonflées à l'Anus", texte: "Peuvent démanger, faire mal ou saigner.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9morro%C3%AFdes" }
  ] },
  { abr: "Hépato-", aussi: ["Hépat-"], sens: [
    { nom: "Foie", texte: "Exemple : hépatite, inflammation du foie.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Hépatite", sens: [
    { nom: "Inflammation du Foie", texte: "Causée surtout par un virus, l'alcool ou un médicament.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite" }
  ] },
  { abr: "Hépatite A", sens: [
    { nom: "Infection du Foie Transmise par l'Eau ou les Aliments", texte: "Guérit d'elle-même. Il existe un vaccin.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20A" }
  ] },
  { abr: "Hépatite B", sens: [
    { nom: "Infection du Foie Transmise par le Sang ou le Sexe", texte: "Elle peut durer. Il existe un vaccin.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20B" }
  ] },
  { abr: "Hépatite D", sens: [
    { nom: "Infection du Foie Liée à l'Hépatite B", texte: "Touche seulement les personnes qui ont aussi l'hépatite B.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20D" }
  ] },
  { abr: "Hépatite E", sens: [
    { nom: "Infection du Foie Transmise Surtout par l'Eau", texte: "L'eau est contaminée. Peut être grave pendant la grossesse.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20E" }
  ] },
  { abr: "Hépatite virale", sens: [
    { nom: "Inflammation du Foie Causée par un Virus", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20virale" }
  ] },
  { abr: "Hépatosplénomégalie", sens: [
    { nom: "Foie et Rate Plus Gros que la Normale", type: "Diagnostic", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Héréditaire", aussi: ["Hérédité"], sens: [
    { nom: "Transmis par les Parents, dans les Gènes", type: "Général", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9r%C3%A9ditaire" }
  ] },
  { abr: "Hernie abdominale", sens: [
    { nom: "Intestin qui Sort par la Paroi du Ventre", texte: "Une partie de l'intestin passe par un point faible.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie" }
  ] },
  { abr: "Hernie épigastrique", sens: [
    { nom: "Hernie Située Entre le Nombril et les Côtes", type: "Diagnostic", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Hernie hiatale", sens: [
    { nom: "Partie de l'Estomac qui Remonte dans le Thorax", texte: "Peut causer des brûlures d'estomac.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20hiatale" }
  ] },
  { abr: "Hernie inguinale", sens: [
    { nom: "Intestin qui Sort dans l'Aine", texte: "Une partie de l'intestin passe par un point faible.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20inguinale" }
  ] },
  { abr: "Hernie ombilicale", sens: [
    { nom: "Hernie Située au Nombril", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hernie%20ombilicale" }
  ] },
  { abr: "Hiatus", sens: [
    { nom: "Ouverture Naturelle dans un Tissu du Corps", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hiatus" }
  ] },
  { abr: "Hippocratisme digital", sens: [
    { nom: "Bout des Doigts Élargi et Ongles Bombés", texte: "Souvent à cause d'une maladie des poumons ou du cœur.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hippocratisme%20digital" }
  ] },
  { abr: "Hirsutisme", sens: [
    { nom: "Poils Trop Nombreux Chez la Femme", texte: "Ils poussent aux endroits habituels chez l'homme.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hirsutisme" }
  ] },
  { abr: "Hist-", sens: [
    { nom: "Tissu", texte: "Exemple : histologie, étude des tissus au microscope.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Histocompatibilité", sens: [
    { nom: "Ressemblance Entre les Tissus du Donneur et du Receveur", texte: "Importante pour une greffe.", type: "Labos", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=histocompatibilit%C3%A9" }
  ] },
  { abr: "Histopathologie", sens: [
    { nom: "Étude au Microscope d'un Tissu Malade", type: "Labos", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=histopathologie" }
  ] },
  { abr: "Hoquet", sens: [
    { nom: "Contractions Involontaires et Répétées du Diaphragme", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hoquet" }
  ] },
  { abr: "Hospitalisation", sens: [
    { nom: "Séjour à l'Hôpital", type: "Administratif", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hospitalisation" }
  ] },
  { abr: "Hydramnios", sens: [
    { nom: "Trop de Liquide Autour du Bébé", texte: "Se voit pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hydramnios" }
  ] },
  { abr: "Hydrocèle", sens: [
    { nom: "Liquide Accumulé Autour d'un Testicule", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hydroc%C3%A8le" }
  ] },
  { abr: "Hydrocéphalie", sens: [
    { nom: "Trop de Liquide dans le Cerveau", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hydroc%C3%A9phalie" }
  ] },
  { abr: "Hydrothérapie", sens: [
    { nom: "Traitement par l'Eau", texte: "Par exemple, des bains ou des exercices en piscine.", type: "Intervention", specialite: "Physiatrie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/hydroth%c3%a9rapie/40899" }
  ] },
  { abr: "Hygiène des mains", sens: [
    { nom: "Se Laver ou se Désinfecter les Mains", texte: "Évite de transmettre des microbes.", type: "Général", specialite: "Microbio-Infectiologie", verifie: true }
  ] },
  { abr: "Hyper-", sens: [
    { nom: "Trop, Plus que la Normale", texte: "Exemple : hypertension.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Hyperacousie", sens: [
    { nom: "Sons Normaux Perçus Comme Trop Forts", texte: "Ils peuvent même être douloureux.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/hyperacousie/40985" }
  ] },
  { abr: "Hyperalgie", sens: [
    { nom: "Douleur Plus Forte que la Normale", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/hyperalgie/40990" }
  ] },
  { abr: "Hyperbilirubinémie", sens: [
    { nom: "Trop de Bilirubine dans le Sang", texte: "Peut jaunir la peau et les yeux.", type: "Labos", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperbilirubin%C3%A9mie" }
  ] },
  { abr: "Hypercapnie", sens: [
    { nom: "Trop de Gaz Carbonique dans le Sang", type: "Labos", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypercapnie" }
  ] },
  { abr: "Hypercholestérolémie", sens: [
    { nom: "Trop de Cholestérol dans le Sang", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypercholest%C3%A9rol%C3%A9mie" }
  ] },
  { abr: "Hyperémie", sens: [
    { nom: "Trop de Sang dans une Partie du Corps", texte: "La partie touchée devient rouge.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/hyper%c3%a9mie/41020" }
  ] },
  { abr: "Hyperesthésie", sens: [
    { nom: "Sensibilité Trop Forte", texte: "Surtout au toucher.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperesth%C3%A9sie" }
  ] },
  { abr: "Hyperflexion", sens: [
    { nom: "Articulation Pliée au-Delà de la Normale", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperflexion" }
  ] },
  { abr: "Hyperhidrose", sens: [
    { nom: "Transpiration Excessive", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperhidrose" }
  ] },
  { abr: "Hyperhidrose plantaire", sens: [
    { nom: "Transpiration Excessive des Pieds", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperhidrose" }
  ] },
  { abr: "Hyperkinésie", sens: [
    { nom: "Mouvements Trop Nombreux ou Involontaires", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperkin%C3%A9sie" }
  ] },
  { abr: "Hyperlaxité", sens: [
    { nom: "Articulations Plus Souples que la Normale", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperlaxit%C3%A9" }
  ] },
  { abr: "Hyperlymphocytose", sens: [
    { nom: "Trop de Lymphocytes dans le Sang", texte: "Les lymphocytes sont un type de globules blancs.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperlymphocytose" }
  ] },
  { abr: "Hypermastie", sens: [
    { nom: "Seins Plus Gros que la Normale", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypermastie" }
  ] },
  { abr: "Hyperparathyroïdie", sens: [
    { nom: "Glandes Parathyroïdes Trop Actives", texte: "Elles font monter le calcium dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperparathyro%C3%AFdie" }
  ] },
  { abr: "Hyperparathyroïdie primaire", sens: [
    { nom: "Maladie des Glandes Parathyroïdes Elles-Mêmes", texte: "Elles sont trop actives, souvent à cause d'une tumeur bénigne.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperparathyro%C3%AFdie" }
  ] },
  { abr: "Hyperphagie", sens: [
    { nom: "Manger de Grandes Quantités", texte: "Parfois avec une perte de contrôle.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperphagie" }
  ] },
  { abr: "Hyperpnée", sens: [
    { nom: "Respiration Plus Profonde que la Normale", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperpn%C3%A9e" }
  ] },
  { abr: "Hyperpyrexie", sens: [
    { nom: "Fièvre Très Élevée", texte: "Plus de 41 °C environ.", type: "Diagnostic", specialite: "Général", verifie: true }
  ] },
  { abr: "Hypersédation", sens: [
    { nom: "Personne Trop Endormie à Cause d'un Médicament", type: "Diagnostic", specialite: "Anesthésie", verifie: true }
  ] },
  { abr: "Hypersensibilité", sens: [
    { nom: "Réaction Exagérée du Système de Défense", texte: "Par exemple, une allergie.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypersensibilit%C3%A9" }
  ] },
  { abr: "Hypertélorisme", sens: [
    { nom: "Yeux Plus Éloignés l'un de l'Autre que la Normale", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypert%C3%A9lorisme" }
  ] },
  { abr: "Hypertension artérielle", sens: [
    { nom: "Pression du Sang Trop Élevée dans les Artères", texte: "On dit aussi « haute pression ».", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20art%C3%A9rielle" }
  ] },
  { abr: "Hypertension intracrânienne", sens: [
    { nom: "Pression Trop Élevée à l'Intérieur du Crâne", texte: "Il faut la traiter rapidement.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20intracr%C3%A2nienne" }
  ] },
  { abr: "Hypertension portale", sens: [
    { nom: "Pression Trop Élevée dans la Veine du Foie", texte: "Cette veine amène le sang au foie. Souvent à cause d'une cirrhose.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20portale" }
  ] },
  { abr: "Hyperthermie", sens: [
    { nom: "Température du Corps Trop Élevée", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperthermie" }
  ] },
  { abr: "Hyperthyroïdie", sens: [
    { nom: "Glande Thyroïde Trop Active", texte: "Cause un cœur rapide, de la nervosité et une perte de poids.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperthyro%C3%AFdie" }
  ] },
  { abr: "Hypertonie musculaire", sens: [
    { nom: "Muscles Trop Tendus ou Raides", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertonie" }
  ] },
  { abr: "Hypertrophie bénigne de la prostate", sens: [
    { nom: "Prostate Plus Grosse avec l'Âge", texte: "Peut rendre difficile d'uriner. Ce n'est pas un cancer.", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertrophie%20b%C3%A9nigne%20de%20la%20prostate" }
  ] },
  { abr: "Hypertrophie ventriculaire gauche", sens: [
    { nom: "Paroi du Ventricule Gauche Trop Épaisse", texte: "Souvent à cause de la haute pression.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertrophie%20ventriculaire%20gauche" }
  ] },
  { abr: "Hyperuricémie", sens: [
    { nom: "Trop d'Acide Urique dans le Sang", texte: "Peut causer la goutte.", type: "Labos", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperuric%C3%A9mie" }
  ] },
  { abr: "Hypervitaminose", sens: [
    { nom: "Trop de Vitamines dans le Corps", texte: "Surtout à cause de suppléments.", type: "Diagnostic", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypervitaminose" }
  ] },
  { abr: "Hypervolémie", sens: [
    { nom: "Trop de Liquide dans les Vaisseaux Sanguins", type: "Diagnostic", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypervol%C3%A9mie" }
  ] },
  { abr: "Hypnose", sens: [
    { nom: "État de Détente et de Concentration Profondes", texte: "Parfois utilisée pour diminuer la douleur.", type: "Intervention", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypnose" }
  ] },
  { abr: "Hypnotique", sens: [
    { nom: "Qui Fait Dormir", texte: "Se dit d'un médicament.", type: "Médication", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypnotique" }
  ] },
  { abr: "Hypo-", sens: [
    { nom: "Trop Peu, Moins que la Normale", texte: "Exemple : hypotension.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Hypoalgésie", sens: [
    { nom: "Diminution de la Sensibilité à la Douleur", type: "Diagnostic", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Hypocapnie", sens: [
    { nom: "Pas Assez de Gaz Carbonique dans le Sang", texte: "Arrive souvent quand on respire trop vite.", type: "Labos", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypocapnie" }
  ] },
  { abr: "Hypochromie", sens: [
    { nom: "Globules Rouges Plus Pâles que la Normale", texte: "Souvent par manque de fer.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypochromie" }
  ] },
  { abr: "Hypoglycémie diabétique", sens: [
    { nom: "Sucre Trop Bas Chez une Personne Diabétique", texte: "Cause des sueurs, des tremblements et de la confusion. Il faut prendre du sucre rapidement.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypoglyc%C3%A9mie" }
  ] },
  { abr: "Hypokinésie", sens: [
    { nom: "Mouvements Plus Lents ou Plus Petits que la Normale", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypokin%C3%A9sie" }
  ] },
  { abr: "Hypomimie", sens: [
    { nom: "Visage Peu Expressif", texte: "Par exemple, dans la maladie de Parkinson.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypomimie" }
  ] },
  { abr: "Hypoparathyroïdie", sens: [
    { nom: "Glandes Parathyroïdes Pas Assez Actives", texte: "Le calcium baisse alors dans le sang.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypoparathyro%C3%AFdie" }
  ] },
  { abr: "Hypoperfusion", sens: [
    { nom: "Pas Assez de Sang dans un Organe", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypoperfusion" }
  ] },
  { abr: "Hypoplasie", sens: [
    { nom: "Organe ou Tissu Pas Assez Développé", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypoplasie" }
  ] },
  { abr: "Hypopnée", sens: [
    { nom: "Respiration Moins Profonde que la Normale", texte: "Surtout pendant le sommeil.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypopn%C3%A9e" }
  ] },
  { abr: "Hyposialie", sens: [
    { nom: "Pas Assez de Salive", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyposialie" }
  ] },
  { abr: "Hypospadias", sens: [
    { nom: "Malformation du Pénis", texte: "L'urine sort par en dessous, et non par le bout.", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypospadias" }
  ] },
  { abr: "Hypotension artérielle", sens: [
    { nom: "Pression du Sang Trop Basse", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypotension%20art%C3%A9rielle" }
  ] },
  { abr: "Hypotonie musculaire", sens: [
    { nom: "Muscles Trop Mous", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypotonie" }
  ] },
  { abr: "Hypovolémie", sens: [
    { nom: "Pas Assez de Liquide ou de Sang dans les Vaisseaux", type: "Diagnostic", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypovol%C3%A9mie" }
  ] },
  { abr: "Hypoxémie", sens: [
    { nom: "Pas Assez d'Oxygène dans le Sang", type: "Labos", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypox%C3%A9mie" }
  ] },
  { abr: "Hypoxie", sens: [
    { nom: "Pas Assez d'Oxygène dans les Tissus du Corps", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypoxie" }
  ] },
  { abr: "Hystéro-", aussi: ["Hystér-"], sens: [
    { nom: "Utérus", texte: "Exemple : hystérectomie, opération qui enlève l'utérus.", type: "Anatomie", specialite: "Gynécologie", verifie: true }
  ] },


  /* ===== 09 — LETTRE I ===== */

  { abr: "I", sens: [
    { nom: "Intensité", texte: "Force d'une chose, par exemple d'une douleur ou d'un courant électrique.", type: "Général", specialite: "Général", anglais: "Intensity", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intensit%c3%a9/43584" },
    { nom: "Iode", texte: "Élément qui aide la glande thyroïde à fonctionner. On le trouve dans le sel de table.", type: "Labos", specialite: "Endocrinologie", anglais: "Iodine (I)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=iode" }
  ] },
  { abr: "IA", aussi: ["I.A."], sens: [
    { nom: "Insuffisance Aortique", texte: "Valve du cœur qui ferme mal : une partie du sang revient en arrière.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Aortic Regurgitation (AR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20aortique" },
    { nom: "Intelligence Artificielle", texte: "Programme informatique capable de tâches qui demandent d'habitude l'intelligence humaine.", type: "Général", specialite: "Général", anglais: "Artificial Intelligence (AI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intelligence%20artificielle" },
    { nom: "Intra-Abdominal", texte: "À l'intérieur du ventre.", type: "Anatomie", specialite: "Général", anglais: "Intra-abdominal", verifie: true },
    { nom: "Intra-Articulaire", texte: "À l'intérieur d'une articulation, par exemple une piqûre dans le genou.", type: "Médication", specialite: "Orthopédie", anglais: "Intra-articular (IA)", verifie: true },
    { nom: "Intra-Artériel", texte: "À l'intérieur d'une artère.", type: "Médication", specialite: "Général", anglais: "Intra-arterial (IA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intraart%C3%A9riel" }
  ] },
  { abr: "IAC", aussi: ["I.A.C."], sens: [
    { nom: "Insémination Artificielle par Conjoint", texte: "Le sperme du conjoint est déposé dans l'utérus avec un petit tube, pour aider à avoir un enfant.", type: "Intervention", specialite: "Gynécologie", anglais: "Artificial Insemination by Husband (AIH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ins%C3%A9mination%20artificielle" }
  ] },
  { abr: "IAD", aussi: ["I.A.D."], sens: [
    { nom: "Insémination Artificielle par Donneur", texte: "Le sperme d'un donneur est déposé dans l'utérus avec un petit tube, pour aider à avoir un enfant.", type: "Intervention", specialite: "Gynécologie", anglais: "Artificial Insemination by Donor (AID)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ins%C3%A9mination%20artificielle" }
  ] },
  { abr: "IAP", aussi: ["I.A.P."], sens: [
    { nom: "Pression Intra-Abdominale", texte: "Pression à l'intérieur du ventre, surveillée aux soins intensifs.", type: "Examen", specialite: "Med Interne", anglais: "Intra-Abdominal Pressure (IAP)", verifie: true }
  ] },
  { abr: "IC", aussi: ["I.C.", "i.c."], sens: [
    { nom: "Entre les Repas", texte: "Du latin « inter cibos ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Between Meals", verifie: true },
    { nom: "Index Cardiaque", texte: "Quantité de sang pompée par le cœur, selon la taille de la personne.", type: "Examen", specialite: "Cardiologie", anglais: "Cardiac Index (CI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=index%20cardiaque" },
    { nom: "Insuffisance Cardiaque", texte: "Cœur qui pompe mal le sang : essoufflement, fatigue, jambes enflées.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Heart Failure (HF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" }
  ] },
  { abr: "ICA", aussi: ["ICa"], sens: [
    { nom: "Carotide Interne", texte: "Artère du cou qui amène le sang au cerveau.", type: "Anatomie", specialite: "CCVT", anglais: "Internal Carotid Artery (ICA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20carotide%20interne" },
    { nom: "Insuffisance Cardiaque Aiguë", texte: "Le cœur se met soudainement à mal pomper le sang. C'est une urgence.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Acute Heart Failure (AHF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" }
  ] },
  { abr: "ICC", aussi: ["I.C.C."], sens: [
    { nom: "Insuffisance Cardiaque Chronique", texte: "Cœur qui pompe mal le sang depuis longtemps.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Chronic Heart Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" },
    { nom: "Insuffisance Cardiaque Congestive", texte: "Cœur qui pompe mal le sang, avec du liquide accumulé dans les poumons ou les jambes.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Congestive Heart Failure (CHF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" }
  ] },
  { abr: "ICCE", aussi: ["I.C.C.E."], sens: [
    { nom: "Extraction Intracapsulaire de la Cataracte", texte: "Ancienne opération de la cataracte : le cristallin est enlevé au complet, avec son enveloppe.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Intracapsular Cataract Extraction (ICCE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extraction%20intracapsulaire" }
  ] },
  { abr: "ICD", aussi: ["I.C.D."], sens: [
    { nom: "Insuffisance Cardiaque Droite", texte: "Le côté droit du cœur pompe mal, ce qui fait enfler les jambes.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Right-Sided Heart Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20ventriculaire%20droite" }
  ] },
  { abr: "ICG", aussi: ["I.C.G."], sens: [
    { nom: "Insuffisance Cardiaque Gauche", texte: "Le côté gauche du cœur pompe mal, ce qui cause de l'essoufflement.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left-Sided Heart Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" },
    { nom: "Insuffisance Cardiaque Globale", texte: "Les deux côtés du cœur pompent mal.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Biventricular Heart Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" }
  ] },
  { abr: "ICIS", sens: [
    { nom: "Institut Canadien d'Information sur la Santé", texte: "Organisme qui recueille et publie les statistiques de santé au Canada.", type: "Administratif", specialite: "Général", anglais: "Canadian Institute for Health Information (CIHI)", verifie: true }
  ] },
  { abr: "ICM", aussi: ["I.C.M."], sens: [
    { nom: "Institut de Cardiologie de Montréal", texte: "Hôpital de Montréal spécialisé dans les maladies du cœur.", type: "Administratif", specialite: "Cardiologie", anglais: "Montreal Heart Institute (MHI)", verifie: true }
  ] },
  { abr: "ICPP", sens: [
    { nom: "Intervention Coronarienne Percutanée Primaire", texte: "Artère du cœur débouchée d'urgence avec un ballonnet, pendant un infarctus.", type: "Intervention", specialite: "Cardiologie", anglais: "Primary Percutaneous Coronary Intervention (PPCI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angioplastie%20coronaire" }
  ] },
  { abr: "Ics.", sens: [
    { nom: "Inconscient", texte: "Qui ne répond pas et ne se rend pas compte de ce qui l'entoure.", type: "Général", specialite: "Neurologie", anglais: "Unconscious", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inconscient" }
  ] },
  { abr: "ICT", aussi: ["I.C.T."], sens: [
    { nom: "Index CardioThoracique", texte: "Comparaison de la largeur du cœur et du thorax sur une radiographie. Montre si le cœur est trop gros.", type: "Examen", specialite: "Cardiologie", anglais: "Cardiothoracic Ratio (CTR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=index%20cardiothoracique" },
    { nom: "Ischémie Cérébrale Transitoire", texte: "Manque de sang au cerveau qui dure peu de temps. C'est un signe d'alerte d'AVC.", type: "Diagnostic", specialite: "Neurologie", anglais: "Transient Ischemic Attack (TIA)", appelee: "AIT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accident%20isch%C3%A9mique%20c%C3%A9r%C3%A9bral%20transitoire" }
  ] },
  { abr: "id.", aussi: ["ID", "I.D.", "I.D"], sens: [
    { nom: "Idem", texte: "La même chose.", type: "Général", specialite: "Général", anglais: "Same", verifie: true }
  ] },
  { abr: "ID", aussi: ["I.D.", "I.D", "id", "I/D"], sens: [
    { nom: "Identification", texte: "Vérification de l'identité de la personne.", type: "Général", specialite: "Général", anglais: "Identification (ID)", verifie: true },
    { nom: "IntraDermique", texte: "Dans la peau, par exemple pour un test d'allergie.", type: "Médication", specialite: "Général", anglais: "Intradermal (ID)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intradermique/43955" }
  ] },
  { abr: "i.d.", aussi: ["I.D."], sens: [
    { nom: "Une Fois par Jour", texte: "Du latin « in die ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Once Daily (OD)", verifie: true }
  ] },
  { abr: "I&D", aussi: ["I et D"], sens: [
    { nom: "Incision et Drainage", texte: "Petite coupure pour vider un abcès.", type: "Intervention", specialite: "Général", anglais: "Incision and Drainage (I&D)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=drainage" }
  ] },
  { abr: "IDC", sens: [
    { nom: "Indice de Distribution Cellulaire", texte: "Mesure des différences de taille entre les globules rouges. Aide à trouver la cause d'une anémie.", type: "Labos", specialite: "Hémato-Onco", anglais: "Red Cell Distribution Width (RDW)", verifie: true }
  ] },
  { abr: "I/E", sens: [
    { nom: "Ingesta/Excreta", texte: "Tout le liquide qui entre dans le corps et tout ce qui en sort.", type: "Examen", specialite: "Général", anglais: "Intake and Output (I&O)", verifie: true }
  ] },
  { abr: "i.e.", aussi: ["IE"], sens: [
    { nom: "C'est-à-dire", texte: "Du latin « id est ».", type: "Général", specialite: "Général", anglais: "That Is (i.e.)", verifie: true }
  ] },
  { abr: "IECA", aussi: ["I.E.C.A."], sens: [
    { nom: "Inhibiteur de l'Enzyme de Conversion de l'Angiotensine", texte: "Médicament contre la haute pression et l'insuffisance cardiaque.", type: "Médication", specialite: "Cardiologie", anglais: "Angiotensin-Converting Enzyme (ACE) Inhibitor", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inhibiteurs%20de%20l%27enzyme%20de%20conversion%20de%20l%27angiotensine" }
  ] },
  { abr: "IET", aussi: ["I.E.T."], sens: [
    { nom: "Intubation EndoTrachéale", texte: "Tube placé dans la trachée pour aider la personne à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Endotracheal Intubation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" }
  ] },
  { abr: "IG", aussi: ["I.G.", "Ig"], sens: [
    { nom: "Intestin Grêle", texte: "Partie longue et mince de l'intestin, où les aliments sont absorbés.", type: "Anatomie", specialite: "Gastrologie", anglais: "Small Intestine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intestin%20gr%C3%AAle" }
  ] },
  { abr: "IgA", aussi: ["I.g.A."], sens: [
    { nom: "Immunoglobuline A", texte: "Anticorps qui protège surtout le nez, les poumons et l'intestin.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Immunoglobulin A (IgA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunoglobuline%20A" }
  ] },
  { abr: "IGB", sens: [
    { nom: "Infection Génitale Basse", texte: "Infection de la vulve, du vagin ou du col de l'utérus.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Lower Genital Tract Infection", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vaginite" }
  ] },
  { abr: "IgD", aussi: ["I.g.D."], sens: [
    { nom: "Immunoglobuline D", texte: "Anticorps présent en très petite quantité dans le sang.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Immunoglobulin D (IgD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunoglobuline%20D" }
  ] },
  { abr: "IgE", aussi: ["I.g.E."], sens: [
    { nom: "Immunoglobuline E", texte: "Anticorps qui participe aux réactions allergiques.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Immunoglobulin E (IgE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunoglobuline%20E" }
  ] },
  { abr: "IgG", aussi: ["I.g.G."], sens: [
    { nom: "Immunoglobuline G", texte: "Anticorps le plus fréquent dans le sang. Il montre souvent une infection passée ou l'effet d'un vaccin.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Immunoglobulin G (IgG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunoglobuline%20G" }
  ] },
  { abr: "IgIV", aussi: ["I.G.I.V."], sens: [
    { nom: "Immunoglobulines IntraVeineuses", texte: "Anticorps de donneurs, donnés dans une veine pour aider le système de défense.", type: "Médication", specialite: "Immuno-Allergie", anglais: "Intravenous Immunoglobulin (IVIG)", appelee: "gammaglobulines", verifie: true }
  ] },
  { abr: "IgM", aussi: ["I.g.M."], sens: [
    { nom: "Immunoglobuline M", texte: "Premier anticorps fabriqué au début d'une infection.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Immunoglobulin M (IgM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunoglobuline%20M" }
  ] },
  { abr: "IHReS", sens: [
    { nom: "Score d'Orientation pour l'Hémangiome Infantile", texte: "Questionnaire qui aide à décider si un bébé avec un hémangiome doit voir un spécialiste.", type: "Examen", specialite: "Dermatologie", anglais: "Infantile Hemangioma Referral Score (IHReS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9mangiome" }
  ] },
  { abr: "IHSS", aussi: ["I.H.S.S."], sens: [
    { nom: "Cardiomyopathie Hypertrophique Idiopathique", texte: "Maladie où le muscle du cœur est trop épais et gêne la sortie du sang.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Idiopathic Hypertrophic Subaortic Stenosis (IHSS)", appelee: "cardiomyopathie hypertrophique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cardiomyopathie%20hypertrophique" }
  ] },
  { abr: "IIH", sens: [
    { nom: "Hypertension Intracrânienne Idiopathique", texte: "Pression trop élevée dans le crâne, sans cause connue : maux de tête et troubles de la vision.", type: "Diagnostic", specialite: "Neurologie", anglais: "Idiopathic Intracranial Hypertension (IIH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hypertension%20intracr%C3%A2nienne%20b%C3%A9nigne" }
  ] },
  { abr: "IL", sens: [
    { nom: "InterLeukine", texte: "Messager du système de défense.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Interleukin (IL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=interleukine" },
    { nom: "Iridotomie au Laser", texte: "Petit trou fait au laser dans l'iris, pour faire baisser la pression de l'œil.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Laser Iridotomy (LI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=iridotomie" }
  ] },
  { abr: "IM", aussi: ["I.M.", "i.m."], sens: [
    { nom: "Infarctus du Myocarde", texte: "Crise cardiaque : une partie du muscle du cœur meurt par manque de sang.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Myocardial Infarction (MI)", appele: "crise cardiaque", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infarctus%20du%20myocarde" },
    { nom: "Insuffisance Mitrale", texte: "Valve du cœur qui ferme mal : une partie du sang revient en arrière.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Mitral Regurgitation (MR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20mitrale" },
    { nom: "IntraMusculaire", texte: "Dans un muscle, par exemple pour un vaccin.", type: "Médication", specialite: "Général", anglais: "Intramuscular (IM)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intramusculaire/43968" }
  ] },
  { abr: "IMA", sens: [
    { nom: "Artère Mésentérique Inférieure", texte: "Artère qui nourrit la dernière partie du gros intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Inferior Mesenteric Artery (IMA)", verifie: true }
  ] },
  { abr: "IMAO", aussi: ["I.M.A.O."], sens: [
    { nom: "Inhibiteur de la MonoAmine-Oxydase", texte: "Médicament contre la dépression. Il demande d'éviter certains aliments.", type: "Médication", specialite: "Psychiatrie", anglais: "Monoamine Oxidase Inhibitor (MAOI)", verifie: true }
  ] },
  { abr: "IMC", aussi: ["I.M.C."], sens: [
    { nom: "Indice de Masse Corporelle", texte: "Calcul fait avec le poids et la taille. Aide à estimer les risques pour la santé.", type: "Examen", specialite: "Endocrinologie", anglais: "Body Mass Index (BMI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=indice%20de%20masse%20corporelle" },
    { nom: "Infirmité Motrice Cérébrale", texte: "Troubles du mouvement causés par une atteinte du cerveau avant, pendant ou peu après la naissance.", type: "Diagnostic", specialite: "Neurologie", anglais: "Cerebral Palsy (CP)", appelee: "paralysie cérébrale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infirmit%C3%A9%20motrice%20d%27origine%20c%C3%A9r%C3%A9brale" }
  ] },
  { abr: "Imm. diff.", aussi: ["IM.DIFF."], sens: [
    { nom: "Immunodiffusion", texte: "Test de laboratoire qui cherche des anticorps ou des protéines précises.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Immunodiffusion", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunodiffusion" }
  ] },
  { abr: "imp.", sens: [
    { nom: "Impression", texte: "Opinion du médecin après l'examen, avant d'être certain du diagnostic.", type: "Général", specialite: "Général", anglais: "Impression", verifie: true }
  ] },
  { abr: "IMV", aussi: ["I.M.V."], sens: [
    { nom: "Ventilation Obligatoire Intermittente", texte: "Réglage du respirateur : la machine donne des respirations, et la personne respire aussi par elle-même.", type: "Intervention", specialite: "Pneumologie", anglais: "Intermittent Mandatory Ventilation (IMV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ventilation%20assist%C3%A9e%20contr%C3%B4l%C3%A9e%20intermittente" }
  ] },
  { abr: "IN", aussi: ["I.N."], sens: [
    { nom: "IntraNasal", texte: "Par le nez.", type: "Médication", specialite: "Général", anglais: "Intranasal (IN)", verifie: true }
  ] },
  { abr: "INCA", aussi: ["I.N.C.A."], sens: [
    { nom: "Institut National Canadien pour les Aveugles", texte: "Organisme qui aide les personnes aveugles ou malvoyantes.", type: "Administratif", specialite: "Ophtalmologie", anglais: "Canadian National Institute for the Blind (CNIB)", verifie: true }
  ] },
  { abr: "INCY", sens: [
    { nom: "Incyclophorie", texte: "Tendance de l'œil à tourner sur lui-même vers le nez.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Incyclophoria", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cyclophorie" }
  ] },
  { abr: "ind.", sens: [
    { nom: "Indépendant", texte: "Qui fait ses activités sans aide.", type: "Général", specialite: "Général", anglais: "Independent", verifie: true }
  ] },
  { abr: "Index A-B", sens: [
    { nom: "Index Cheville-Bras", texte: "Comparaison de la pression à la cheville et au bras. Montre si les artères des jambes sont bloquées.", type: "Examen", specialite: "CCVT", anglais: "Ankle-Brachial Index (ABI)", appele: "indice de pression systolique (IPS)", verifie: true }
  ] },
  { abr: "INESSS", sens: [
    { nom: "Institut National d'Excellence en Santé et en Services Sociaux", texte: "Organisme du Québec qui évalue les médicaments, les technologies et les façons de soigner.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "inf.", sens: [
    { nom: "Infection", texte: "Maladie causée par un microbe, comme un virus ou une bactérie.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Infection", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infection" }
  ] },
  { abr: "ing.", sens: [
    { nom: "Inguinal", texte: "Qui concerne l'aine, le pli entre le ventre et la cuisse.", type: "Anatomie", specialite: "Général", anglais: "Inguinal", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inguinal" }
  ] },
  { abr: "ing./exc.", sens: [
    { nom: "Ingesta/Excreta", texte: "Tout le liquide qui entre dans le corps et tout ce qui en sort.", type: "Examen", specialite: "Général", anglais: "Intake and Output (I&O)", verifie: true }
  ] },
  { abr: "inh.", aussi: ["Inh"], sens: [
    { nom: "Inhalation", texte: "Respirer un médicament, par exemple avec une pompe.", type: "Médication", specialite: "Pneumologie", anglais: "Inhalation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inhalation" }
  ] },
  { abr: "INH", sens: [
    { nom: "Isoniazide", texte: "Antibiotique contre la tuberculose.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Isoniazid (INH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=isoniazide" }
  ] },
  { abr: "inhalo.", sens: [
    { nom: "Inhalothérapie", texte: "Soins de la respiration donnés par un ou une inhalothérapeute.", type: "Général", specialite: "Pneumologie", anglais: "Respiratory Therapy (RT)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/inhaloth%c3%a9rapie/10910249" }
  ] },
  { abr: "inj.", aussi: ["IJ"], sens: [
    { nom: "Injection", texte: "Piqûre.", type: "Médication", specialite: "Général", anglais: "Injection", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/injection/43156" }
  ] },
  { abr: "INR", aussi: ["I.N.R."], sens: [
    { nom: "Rapport Normalisé International", texte: "Mesure du temps que le sang met à coaguler. Sert à ajuster certains anticoagulants.", type: "Labos", specialite: "Hémato-Onco", anglais: "International Normalized Ratio (INR)", appele: "RNI", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=INR" }
  ] },
  { abr: "Ins.", sens: [
    { nom: "Insuline", texte: "Hormone qui fait baisser le sucre dans le sang, aussi donnée en piqûre aux personnes diabétiques.", type: "Médication", specialite: "Endocrinologie", anglais: "Insulin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuline" }
  ] },
  { abr: "INSPQ", sens: [
    { nom: "Institut National de Santé Publique du Québec", texte: "Organisme qui conseille le gouvernement du Québec sur la santé de la population.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "Insuf.", sens: [
    { nom: "Insuffisance", texte: "Organe qui ne fonctionne pas assez bien.", type: "Diagnostic", specialite: "Général", anglais: "Insufficiency", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance" }
  ] },
  { abr: "Insuf. Ao", sens: [
    { nom: "Insuffisance Aortique", texte: "Valve du cœur qui ferme mal : une partie du sang revient en arrière.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Aortic Regurgitation (AR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20aortique" }
  ] },
  { abr: "Insuf. card.", sens: [
    { nom: "Insuffisance Cardiaque", texte: "Cœur qui pompe mal le sang : essoufflement, fatigue, jambes enflées.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Heart Failure (HF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20cardiaque" }
  ] },
  { abr: "Insuf. coro.", sens: [
    { nom: "Insuffisance Coronarienne", texte: "Les artères du cœur ne lui apportent pas assez de sang.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Coronary Insufficiency", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20coronaire" }
  ] },
  { abr: "Insuf. resp.", sens: [
    { nom: "Insuffisance Respiratoire", texte: "Les poumons n'apportent pas assez d'oxygène au corps.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Respiratory Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20respiratoire" }
  ] },
  { abr: "Insuf. VB", aussi: ["Insuf. V.B."], sens: [
    { nom: "Insuffisance VertéBrobasilaire", texte: "Manque de sang à l'arrière du cerveau, qui peut causer des étourdissements.", type: "Diagnostic", specialite: "Neurologie", anglais: "Vertebrobasilar Insufficiency (VBI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20vert%C3%A9brobasilaire" }
  ] },
  { abr: "Insuf. VG", aussi: ["Insuf. V.G."], sens: [
    { nom: "Insuffisance Ventriculaire Gauche", texte: "Le côté gauche du cœur pompe mal, ce qui cause de l'essoufflement.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Ventricular Failure (LVF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20ventriculaire%20gauche" }
  ] },
  { abr: "Int.", sens: [
    { nom: "Interne", texte: "À l'intérieur ; du côté du milieu du corps.", type: "Anatomie", specialite: "Général", anglais: "Internal", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=interne" }
  ] },
  { abr: "INT", aussi: ["I.N.T.", "Int."], sens: [
    { nom: "Intubation NasoTrachéale", texte: "Tube passé par le nez jusqu'à la trachée, pour aider la personne à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Nasotracheal Intubation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" }
  ] },
  { abr: "Intox.", sens: [
    { nom: "Intoxication Médicamenteuse", texte: "Trop de médicament dans le corps, par accident ou volontairement.", type: "Diagnostic", specialite: "Général", anglais: "Drug Overdose", appelee: "surdose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intoxication" }
  ] },
  { abr: "IO", aussi: ["I.O."], sens: [
    { nom: "IntraOculaire", texte: "À l'intérieur de l'œil.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Intraocular", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intraoculaire" },
    { nom: "IntraOsseux", texte: "Dans l'os. Façon rapide de donner un médicament en urgence, quand on ne trouve pas de veine.", type: "Médication", specialite: "Général", anglais: "Intraosseous (IO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=voie%20intraosseuse" }
  ] },
  { abr: "IOT", aussi: ["I.O.T."], sens: [
    { nom: "Intubation OroTrachéale", texte: "Tube passé par la bouche jusqu'à la trachée, pour aider la personne à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Orotracheal Intubation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" }
  ] },
  { abr: "IP", aussi: ["I.P."], sens: [
    { nom: "Insuffisance Pulmonaire", texte: "Valve du cœur, du côté des poumons, qui ferme mal : une partie du sang revient en arrière.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Pulmonary Regurgitation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20valvulaire%20pulmonaire" },
    { nom: "Inflammation Pelvienne", texte: "Infection de l'utérus, des trompes ou des ovaires.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Pelvic Inflammatory Disease (PID)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-de-la-femme/vaginite-cervicite-et-maladie-inflammatoire-pelvienne/maladie-inflammatoire-pelvienne-mip" },
    { nom: "IntraPéritonéal", texte: "Dans le ventre, entre les membranes qui entourent les organes.", type: "Médication", specialite: "Général", anglais: "Intraperitoneal (IP)", verifie: true }
  ] },
  { abr: "IPC", aussi: ["I.P.C."], sens: [
    { nom: "Cancer Indifférencié à Petites Cellules", texte: "Cancer du poumon qui grossit et se propage vite, souvent lié au tabac.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Small Cell Lung Cancer (SCLC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cancer%20broncho-pulmonaire%20%C3%A0%20petites%20cellules" }
  ] },
  { abr: "IPD", aussi: ["I.P.D."], sens: [
    { nom: "InterPhalangienne Distale", texte: "Dernière articulation d'un doigt ou d'un orteil, près de l'ongle.", type: "Anatomie", specialite: "Orthopédie", anglais: "Distal Interphalangeal Joint (DIP)", verifie: true }
  ] },
  { abr: "IPO", sens: [
    { nom: "Infirmière Pivot en Oncologie", texte: "Infirmière qui accompagne la personne atteinte de cancer pendant ses traitements.", type: "Administratif", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "IPP", aussi: ["I.P.P."], sens: [
    { nom: "Incapacité Partielle Permanente", texte: "Capacité réduite, pour toujours, après un accident ou une maladie.", type: "Administratif", specialite: "Général", anglais: "Permanent Partial Disability", appelee: "invalidité partielle permanente", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incapacit%C3%A9%20permanente" },
    { nom: "InterPhalangienne Proximale", texte: "Articulation du milieu d'un doigt ou d'un orteil.", type: "Anatomie", specialite: "Orthopédie", anglais: "Proximal Interphalangeal Joint (PIP)", verifie: true },
    { nom: "Inhibiteur de la Pompe à Protons", texte: "Médicament qui diminue l'acide de l'estomac.", type: "Médication", specialite: "Gastrologie", anglais: "Proton Pump Inhibitor (PPI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inhibiteurs%20de%20la%20pompe%20%C3%A0%20protons" }
  ] },
  { abr: "IPPA", aussi: ["I.P.P.A."], sens: [
    { nom: "Inspection, Palpation, Percussion, Auscultation", texte: "Les quatre étapes de l'examen : regarder, toucher, tapoter, écouter.", type: "Examen", specialite: "Général", anglais: "Inspection, Palpation, Percussion, Auscultation (IPPA)", verifie: true }
  ] },
  { abr: "IPPB", aussi: ["I.P.P.B."], sens: [
    { nom: "Respiration à Pression Positive Intermittente", texte: "Appareil qui pousse de l'air dans les poumons pour aider à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Intermittent Positive Pressure Breathing (IPPB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ventilation%20m%C3%A9canique%20en%20pression%20positive" }
  ] },
  { abr: "IPZ", aussi: ["I.P.Z."], sens: [
    { nom: "Insuline-Protamine-Zinc", texte: "Ancienne insuline à action longue.", type: "Médication", specialite: "Endocrinologie", anglais: "Protamine Zinc Insulin (PZI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuline" }
  ] },
  { abr: "IQ", aussi: ["I.Q."], sens: [
    { nom: "Quotient Intellectuel", texte: "Résultat d'un test qui mesure certaines capacités de raisonnement. Le test Barbeau-Pinard en est un exemple.", type: "Examen", specialite: "Psychiatrie", anglais: "Intelligence Quotient (IQ)", appele: "QI", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=quotient%20intellectuel" }
  ] },
  { abr: "IR", aussi: ["I.R."], sens: [
    { nom: "Insuffisance Respiratoire", texte: "Les poumons n'apportent pas assez d'oxygène au corps.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Respiratory Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20respiratoire" },
    { nom: "Insuffisance Rénale", texte: "Les reins filtrent mal le sang.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Kidney Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20r%C3%A9nale" },
    { nom: "IntraRachidien", texte: "Dans la colonne, autour de la moelle épinière.", type: "Médication", specialite: "Anesthésie", anglais: "Intraspinal", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intrarachidien/43982" },
    { nom: "IntraRectal", texte: "Dans le rectum, par exemple pour un suppositoire.", type: "Médication", specialite: "Gastrologie", anglais: "Rectal (PR)", verifie: true }
  ] },
  { abr: "IRA", aussi: ["I.R.A."], sens: [
    { nom: "Insuffisance Respiratoire Aiguë", texte: "Les poumons n'apportent soudainement plus assez d'oxygène au corps. C'est une urgence.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Acute Respiratory Failure (ARF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20respiratoire%20aig%C3%BCe" },
    { nom: "Insuffisance Rénale Aiguë", texte: "Les reins arrêtent soudainement de bien filtrer le sang. Elle peut souvent guérir.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Acute Kidney Injury (AKI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20r%C3%A9nale%20aig%C3%BCe" }
  ] },
  { abr: "IRC", aussi: ["I.R.C."], sens: [
    { nom: "Insuffisance Rénale Chronique", texte: "Les reins filtrent de moins en moins bien le sang, au fil des années.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Chronic Kidney Disease (CKD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20r%C3%A9nale%20chronique" },
    { nom: "Insuffisance Respiratoire Chronique", texte: "Les poumons n'apportent pas assez d'oxygène au corps, depuis longtemps.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Chronic Respiratory Failure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20respiratoire%20chronique" }
  ] },
  { abr: "IRM", aussi: ["I.R.M."], sens: [
    { nom: "Imagerie par Résonance Magnétique", texte: "Examen qui montre l'intérieur du corps avec un gros aimant, sans rayons X.", type: "Examen", specialite: "Général", anglais: "Magnetic Resonance Imaging (MRI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=imagerie%20par%20r%C3%A9sonance%20magn%C3%A9tique" }
  ] },
  { abr: "irr.", aussi: ["irreg."], sens: [
    { nom: "Irrégulier", texte: "Qui n'a pas un rythme ou une forme stable.", type: "Général", specialite: "Général", anglais: "Irregular", verifie: true }
  ] },
  { abr: "irrig.", sens: [
    { nom: "Irrigation", texte: "Nettoyer une plaie ou une cavité du corps avec un liquide.", type: "Intervention", specialite: "Général", anglais: "Irrigation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=irrigation" }
  ] },
  { abr: "ISAR", sens: [
    { nom: "Identification des Aînés à Risque", texte: "Court questionnaire fait à l'urgence, qui repère les personnes âgées fragiles.", type: "Examen", specialite: "Gériatrie", anglais: "Identification of Seniors at Risk (ISAR)", verifie: true }
  ] },
  { abr: "Ischio.", sens: [
    { nom: "Ischio-Jambier", texte: "Groupe de muscles à l'arrière de la cuisse, qui plie le genou.", type: "Anatomie", specialite: "Orthopédie", anglais: "Hamstring", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ischiojambiers" }
  ] },
  { abr: "IST", aussi: ["I.S.T."], sens: [
    { nom: "Infection Sexuellement Transmissible", texte: "Infection qui se transmet pendant les relations sexuelles.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Sexually Transmitted Infection (STI)", appelee: "ITS, ITSS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infection%20sexuellement%20transmise" },
    { nom: "Intubation StomoTrachéale", texte: "Tube placé dans la trachée par une ouverture faite au cou.", type: "Intervention", specialite: "Pneumologie", anglais: "Tracheostomy Intubation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trach%C3%A9ostomie" }
  ] },
  { abr: "ISTAP", sens: [
    { nom: "Classification des Déchirures Cutanées", texte: "Façon de classer les déchirures de la peau en trois types, selon la peau perdue.", type: "Examen", specialite: "Dermatologie", anglais: "International Skin Tear Advisory Panel (ISTAP)", verifie: true }
  ] },
  { abr: "IT", aussi: ["I.T."], sens: [
    { nom: "Insuffisance Tricuspidienne", texte: "Valve du côté droit du cœur qui ferme mal : une partie du sang revient en arrière.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Tricuspid Regurgitation (TR)", appelee: "insuffisance tricuspide", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20tricuspide" },
    { nom: "IntraThécal", texte: "Dans le liquide qui entoure la moelle épinière.", type: "Médication", specialite: "Anesthésie", anglais: "Intrathecal (IT)", verifie: true }
  ] },
  { abr: "ITL", aussi: ["I.T.L."], sens: [
    { nom: "Index de Thyroxine Libre", texte: "Calcul qui aide à savoir si la glande thyroïde fonctionne bien.", type: "Labos", specialite: "Endocrinologie", anglais: "Free Thyroxine Index (FTI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thyroxine" }
  ] },
  { abr: "ITP", aussi: ["I.T.P."], sens: [
    { nom: "Incapacité Totale Permanente", texte: "Personne qui ne pourra plus travailler, après un accident ou une maladie.", type: "Administratif", specialite: "Général", anglais: "Total Permanent Disability", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incapacit%C3%A9%20permanente" },
    { nom: "Purpura Thrombocytopénique Idiopathique", texte: "Le système de défense détruit les plaquettes : bleus et saignements faciles.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Immune Thrombocytopenia (ITP)", appele: "thrombopénie immune", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=purpura%20thrombop%C3%A9nique%20immunologique" }
  ] },
  { abr: "ITSL", sens: [
    { nom: "Immunothérapie SubLinguale", texte: "Traitement des allergies : de petites doses sont placées sous la langue pour habituer le corps.", type: "Médication", specialite: "Immuno-Allergie", anglais: "Sublingual Immunotherapy (SLIT)", appelee: "désensibilisation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9sensibilisation" }
  ] },
  { abr: "ITT", aussi: ["I.T.T."], sens: [
    { nom: "Incapacité Totale Temporaire", texte: "Personne qui ne peut pas travailler pendant un certain temps.", type: "Administratif", specialite: "Général", anglais: "Temporary Total Disability", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incapacit%C3%A9%20temporaire%20totale" }
  ] },
  { abr: "IU", aussi: ["I.U."], sens: [
    { nom: "Incontinence Urinaire", texte: "Perte d'urine involontaire.", type: "Diagnostic", specialite: "Urologie", anglais: "Urinary Incontinence (UI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incontinence%20urinaire" },
    { nom: "Infection Urinaire", texte: "Infection de la vessie ou des reins, avec souvent une brûlure en urinant.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Urinary Tract Infection (UTI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infection%20urinaire" },
    { nom: "Intra-Utérin", texte: "À l'intérieur de l'utérus.", type: "Anatomie", specialite: "Gynécologie", anglais: "Intrauterine", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intra-ut%c3%a9rin/43985" }
  ] },
  { abr: "IV", aussi: ["I.V.", "i.v."], sens: [
    { nom: "IntraVeineux", texte: "Dans une veine.", type: "Médication", specialite: "Général", anglais: "Intravenous (IV)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intraveineux/43987" },
    { nom: "IntraVésical", texte: "Dans la vessie.", type: "Médication", specialite: "Urologie", anglais: "Intravesical", verifie: true }
  ] },
  { abr: "IVA", aussi: ["I.V.A."], sens: [
    { nom: "Artère InterVentriculaire Antérieure", texte: "Artère importante du cœur, qui nourrit l'avant du ventricule gauche.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Anterior Descending Artery (LAD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20interventriculaire%20ant%C3%A9rieure" }
  ] },
  { abr: "IVB", aussi: ["I.V.B."], sens: [
    { nom: "Insuffisance VertéBrobasilaire", texte: "Manque de sang à l'arrière du cerveau, qui peut causer des étourdissements.", type: "Diagnostic", specialite: "Neurologie", anglais: "Vertebrobasilar Insufficiency (VBI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20vert%C3%A9brobasilaire" }
  ] },
  { abr: "IVC", aussi: ["I.V.C."], sens: [
    { nom: "Irrigation Vésicale Continue", texte: "Liquide qui passe sans arrêt dans la vessie, pour empêcher les caillots de la bloquer.", type: "Intervention", specialite: "Urologie", anglais: "Continuous Bladder Irrigation (CBI)", verifie: true }
  ] },
  { abr: "IVD", aussi: ["I.V.D."], sens: [
    { nom: "Insuffisance Ventriculaire Droite", texte: "Le côté droit du cœur pompe mal, ce qui fait enfler les jambes.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Right Ventricular Failure (RVF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20ventriculaire%20droite" }
  ] },
  { abr: "IVG", aussi: ["I.V.G."], sens: [
    { nom: "Insuffisance Ventriculaire Gauche", texte: "Le côté gauche du cœur pompe mal, ce qui cause de l'essoufflement.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Left Ventricular Failure (LVF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20ventriculaire%20gauche" },
    { nom: "Interruption Volontaire de Grossesse", texte: "Avortement choisi par la personne enceinte, par médicaments ou par une intervention.", type: "Intervention", specialite: "Gynécologie", anglais: "Abortion", appelee: "avortement", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=interruption%20volontaire%20de%20grossesse" }
  ] },
  { abr: "IVP", aussi: ["I.V.P."], sens: [
    { nom: "Insuffisance Veineuse Profonde", texte: "Le sang remonte mal dans les veines profondes des jambes, qui enflent.", type: "Diagnostic", specialite: "CCVT", anglais: "Deep Venous Insufficiency", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20veineuse" }
  ] },
  { abr: "IVRB", sens: [
    { nom: "Infection des Voies Respiratoires Basses", texte: "Infection des bronches ou des poumons, comme une pneumonie.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Lower Respiratory Tract Infection (LRTI)", verifie: true }
  ] },
  { abr: "IVRS", aussi: ["I.V.R.S."], sens: [
    { nom: "Infection des Voies Respiratoires Supérieures", texte: "Infection du nez ou de la gorge, comme un rhume.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Upper Respiratory Tract Infection (URTI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhinopharyngite" }
  ] },

  /* ----- Les mots de la lettre I : des termes qui ne sont pas des abréviations ----- */

  { abr: "Iatr-", sens: [
    { nom: "Médecin", texte: "Exemple : iatrogène, causé par un traitement ou un soin.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Icosapent éthyl", aussi: ["Vascepa"], sens: [
    { nom: "Médicament Fait à Partir d'Oméga-3", texte: "Diminue le risque de problèmes du cœur quand les triglycérides sont élevés.", type: "Médication", specialite: "Cardiologie", verifie: true }
  ] },
  { abr: "Ictère", sens: [
    { nom: "Jaunisse", texte: "La peau et le blanc des yeux deviennent jaunes, souvent à cause d'un problème du foie.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ict%C3%A8re" }
  ] },
  { abr: "Idiopathique", sens: [
    { nom: "Dont la Cause Est Inconnue", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=idiopathique" }
  ] },
  { abr: "Ili-", sens: [
    { nom: "Flanc ou Bassin", texte: "Exemple : os iliaque.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Imagerie", sens: [
    { nom: "Examens qui Montrent l'Intérieur du Corps", texte: "Par exemple, la radiographie ou l'échographie.", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=imagerie%20m%C3%A9dicale" }
  ] },
  { abr: "Imagerie par résonance magnétique", sens: [
    { nom: "Examen de l'Intérieur du Corps avec un Gros Aimant", texte: "Se fait sans rayons X.", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=imagerie%20par%20r%C3%A9sonance%20magn%C3%A9tique" }
  ] },
  { abr: "Imageries fonctionnelles", sens: [
    { nom: "Examens qui Montrent le Cerveau au Travail", texte: "On voit quelles parties du cerveau travaillent pendant une tâche.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=imagerie%20fonctionnelle" }
  ] },
  { abr: "Immunisation", sens: [
    { nom: "Protection Contre une Maladie", texte: "Obtenue par un vaccin ou par la maladie elle-même.", type: "Général", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunisation" }
  ] },
  { abr: "Immunitaire", sens: [
    { nom: "Qui Concerne le Système de Défense du Corps", type: "Général", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunitaire" }
  ] },
  { abr: "Immunité", sens: [
    { nom: "Capacité du Corps à se Défendre Contre une Maladie", type: "Général", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunit%C3%A9" }
  ] },
  { abr: "Immunodéprimé", sens: [
    { nom: "Dont le Système de Défense Est Affaibli", type: "Général", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunod%C3%A9prim%C3%A9" }
  ] },
  { abr: "Immunothérapie", sens: [
    { nom: "Traitement qui Aide le Système de Défense", texte: "Le corps combat mieux une maladie, comme un cancer.", type: "Médication", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=immunoth%C3%A9rapie" }
  ] },
  { abr: "Impaction", sens: [
    { nom: "Objet ou Matière Coincé dans le Corps", texte: "Par exemple, des selles dures dans l'intestin.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=impaction" }
  ] },
  { abr: "Inappétence", sens: [
    { nom: "Manque d'Appétit", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/inapp%c3%a9tence/42152" }
  ] },
  { abr: "Incidence", sens: [
    { nom: "Nombre de Nouveaux Cas d'une Maladie", texte: "Se compte dans un groupe et pendant une période.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incidence" }
  ] },
  { abr: "Inciser", sens: [
    { nom: "Couper la Peau ou un Tissu avec un Instrument", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/inciser/42252" }
  ] },
  { abr: "Incision", sens: [
    { nom: "Coupure Faite Pendant une Opération", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incision" }
  ] },
  { abr: "Incontinence", sens: [
    { nom: "Difficulté à Retenir son Urine ou ses Selles", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incontinence" }
  ] },
  { abr: "Indice de masse corporelle", sens: [
    { nom: "Calcul Fait avec le Poids et la Taille", texte: "Aide à estimer les risques pour la santé.", type: "Examen", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=indice%20de%20masse%20corporelle" }
  ] },
  { abr: "Indigestion", sens: [
    { nom: "Digestion Difficile", texte: "Lourdeur, nausées ou mal au ventre après un repas.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-digestifs/sympt%C3%B4mes-des-troubles-digestifs/indigestion" }
  ] },
  { abr: "Indolore", sens: [
    { nom: "Sans Douleur", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/indolore/42695" }
  ] },
  { abr: "Infarctus cérébral", sens: [
    { nom: "Partie du Cerveau qui Meurt par Manque de Sang", texte: "C'est un type d'AVC.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infarctus%20c%C3%A9r%C3%A9bral" }
  ] },
  { abr: "Infarctus du myocarde", sens: [
    { nom: "Crise Cardiaque", texte: "Une partie du muscle du cœur meurt par manque de sang.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infarctus%20du%20myocarde" }
  ] },
  { abr: "Infectieux", aussi: ["Infectieuse"], sens: [
    { nom: "Causé par un Microbe", texte: "Par exemple, un virus, une bactérie ou un champignon.", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infectieux" }
  ] },
  { abr: "Infection", sens: [
    { nom: "Maladie Causée par un Microbe", texte: "Elle est parfois contagieuse.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infection" }
  ] },
  { abr: "Infection respiratoire", sens: [
    { nom: "Infection du Nez, de la Gorge, des Bronches ou des Poumons", type: "Diagnostic", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Infestation", sens: [
    { nom: "Présence de Parasites", texte: "Sur le corps ou à l'intérieur. Exemple : des poux.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infestation" }
  ] },
  { abr: "Infiltration", sens: [
    { nom: "Piqûre d'un Médicament à un Endroit Précis", texte: "Souvent de la cortisone, dans une articulation ou autour d'un nerf.", type: "Intervention", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infiltration" }
  ] },
  { abr: "Inflammation", sens: [
    { nom: "Réaction du Corps à une Blessure ou à un Microbe", texte: "Cause de la rougeur, de la chaleur, de l'enflure et de la douleur.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inflammation" }
  ] },
  { abr: "Influenza", sens: [
    { nom: "La Grippe", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=grippe" }
  ] },
  { abr: "Inguin-", sens: [
    { nom: "Aine", texte: "Exemple : hernie inguinale.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Inhalateur", sens: [
    { nom: "Petit Appareil Pour Respirer un Médicament", texte: "Souvent appelé « pompe ».", type: "Médication", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inhalateur" }
  ] },
  { abr: "Inhalation", sens: [
    { nom: "Respirer un Médicament", texte: "Par exemple, avec une pompe.", type: "Médication", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inhalation" }
  ] },
  { abr: "Injection", sens: [
    { nom: "Piqûre", type: "Médication", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/injection/43156" }
  ] },
  { abr: "Inoculation", sens: [
    { nom: "Entrée d'un Microbe ou d'un Vaccin dans le Corps", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inoculation" }
  ] },
  { abr: "Inqovi", sens: [
    { nom: "Médicament Contre Certains Cancers du Sang", texte: "Il se prend en comprimés.", type: "Médication", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Insomnie", sens: [
    { nom: "Difficulté à s'Endormir ou à Rester Endormi", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insomnie" }
  ] },
  { abr: "Instillation", sens: [
    { nom: "Verser un Liquide Goutte à Goutte", texte: "Par exemple, dans l'œil.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/instillation/43431" }
  ] },
  { abr: "Instiller", sens: [
    { nom: "Verser un Liquide Goutte à Goutte", type: "Médication", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/instillation/43431" }
  ] },
  { abr: "Insuffisance hépatique aiguë", sens: [
    { nom: "Foie qui Arrête Soudainement de Bien Fonctionner", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20h%C3%A9patique%20aig%C3%BCe" }
  ] },
  { abr: "Insuffisance rénale chronique", sens: [
    { nom: "Reins qui Filtrent de Moins en Moins Bien le Sang", texte: "La maladie avance au fil des années.", type: "Diagnostic", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20r%C3%A9nale%20chronique" }
  ] },
  { abr: "Interaction médicamenteuse", sens: [
    { nom: "Effet Non Voulu Entre des Médicaments", texte: "Arrive quand deux médicaments ou plus sont pris ensemble.", type: "Médication", specialite: "Général", verifie: true }
  ] },
  { abr: "Intervention chirurgicale", aussi: ["Chirurgie"], sens: [
    { nom: "Opération", type: "Intervention", specialite: "Général", verifie: true }
  ] },
  { abr: "Intestinal", sens: [
    { nom: "Qui Concerne l'Intestin", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intestinal/43905" }
  ] },
  { abr: "Intolérance", sens: [
    { nom: "Corps qui Supporte Mal Quelque Chose", texte: "Par exemple, le lactose ou un médicament. Ce n'est pas une allergie.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intol%c3%a9rance/43929" }
  ] },
  { abr: "Intolérance au fructose", sens: [
    { nom: "Mauvaise Digestion du Sucre des Fruits", texte: "Ce sucre est mal absorbé ou mal transformé par le corps.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fructose%20%28intol%C3%A9rance%20au%29" }
  ] },
  { abr: "Intoxication", sens: [
    { nom: "Réaction du Corps à un Poison", texte: "Peut aussi venir d'un aliment ou de trop de médicament.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intoxication" }
  ] },
  { abr: "Intoxication au monoxyde de carbone", sens: [
    { nom: "Empoisonnement par un Gaz Sans Odeur", texte: "Ce gaz est produit par un chauffage ou un moteur. C'est une urgence.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oxyde%20de%20carbone%20%28intoxication%20par%20l%27%29" }
  ] },
  { abr: "Intranasal", sens: [
    { nom: "Par le Nez", type: "Médication", specialite: "Général", verifie: true }
  ] },
  { abr: "Intrapéritonéal", sens: [
    { nom: "Dans le Ventre, Entre les Membranes", texte: "Ces membranes entourent les organes.", type: "Médication", specialite: "Général", verifie: true }
  ] },
  { abr: "Intraveineux", sens: [
    { nom: "Dans une Veine", type: "Médication", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/intraveineux/43987" }
  ] },
  { abr: "Intubation naso-gastrique", sens: [
    { nom: "Tube Passé par le Nez Jusqu'à l'Estomac", texte: "Sert à nourrir la personne ou à vider l'estomac.", type: "Intervention", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Intussusception", sens: [
    { nom: "Partie de l'Intestin qui Glisse dans une Autre", texte: "L'intestin se bloque, surtout chez le bébé. C'est une urgence.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=invagination%20intestinale" }
  ] },
  { abr: "Invasif", sens: [
    { nom: "Qui se Répand Autour", texte: "Se dit d'un cancer. Se dit aussi d'un soin qui entre dans le corps.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=invasif" }
  ] },
  { abr: "Inversion", sens: [
    { nom: "Organe Placé ou Tourné à l'Envers", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inversion" }
  ] },
  { abr: "Investigation", sens: [
    { nom: "Examens Faits Pour Trouver la Cause d'un Problème", type: "Examen", specialite: "Général", verifie: true }
  ] },
  { abr: "Involution", sens: [
    { nom: "Organe qui Revient à son État d'Avant", texte: "Il diminue de taille, comme l'utérus après l'accouchement.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=involution" }
  ] },
  { abr: "IRM fonctionnelle", aussi: ["IRM-f", "Imagerie par résonance magnétique fonctionnelle"], sens: [
    { nom: "IRM qui Montre le Cerveau au Travail", texte: "On voit quelles parties du cerveau travaillent quand la personne bouge, parle ou réfléchit.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=IRM%20fonctionnelle" }
  ] },
  { abr: "Irradiant", sens: [
    { nom: "Qui se Propage Ailleurs dans le Corps", texte: "Se dit d'une douleur.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=irradiation" }
  ] },
  { abr: "Irritation", sens: [
    { nom: "Rougeur, Brûlure ou Démangeaison", texte: "Touche une partie du corps.", type: "Diagnostic", specialite: "Dermatologie", verifie: true }
  ] },
  { abr: "Isch-", sens: [
    { nom: "Retenir, Arrêter", texte: "Exemple : ischémie, manque de sang dans un organe.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Ischémie", sens: [
    { nom: "Manque de Sang dans un Organe ou un Tissu", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=isch%C3%A9mie" }
  ] },
  { abr: "ITSS", sens: [
    { nom: "Infection Transmise par le Sexe ou par le Sang", texte: "Les lettres veulent dire « infections transmissibles sexuellement et par le sang ».", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infection%20sexuellement%20transmise" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-iatre", sens: [
    { nom: "Médecin", texte: "Exemple : pédiatre, le médecin des enfants ; gériatre, celui des personnes âgées.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-ite", aussi: ["-itis"], sens: [
    { nom: "Inflammation, Souvent Due à une Infection", texte: "Exemple : bronchite, l'inflammation des bronches.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 10 — LETTRE J ===== */

  { abr: "J", sens: [
    { nom: "Joule", texte: "Unité d'énergie. Sert par exemple à régler un défibrillateur.", type: "Général", specialite: "Général", anglais: "Joule (J)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=joule" }
  ] },
  { abr: "j", aussi: ["J", "Jr", "Jrs"], sens: [
    { nom: "Jour", texte: "Durée de 24 heures.", type: "Général", specialite: "Général", anglais: "Day (d)", verifie: true }
  ] },
  { abr: "JD", aussi: ["J.D."], sens: [
    { nom: "Jambe Droite", texte: "Partie du corps entre le genou et le pied, du côté droit.", type: "Anatomie", specialite: "Orthopédie", anglais: "Right Leg", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=jambe" }
  ] },
  { abr: "JE", aussi: ["J.E."], sens: [
    { nom: "Jugulaire Externe", texte: "Veine du cou, visible sous la peau.", type: "Anatomie", specialite: "CCVT", anglais: "External Jugular Vein (EJ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20jugulaire%20externe" }
  ] },
  { abr: "JED", sens: [
    { nom: "Jeunes En Difficulté", texte: "Service pour les jeunes qui vivent des problèmes familiaux ou de comportement, et pour leurs parents.", type: "Administratif", specialite: "Pédiatrie", verifie: true }
  ] },
  { abr: "Jeun", sens: [
    { nom: "À Jeun", texte: "Sans avoir mangé ni bu, par exemple avant une prise de sang ou une opération.", type: "Général", specialite: "Général", anglais: "Nothing by Mouth (NPO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=je%C3%BBne" }
  ] },
  { abr: "JG", aussi: ["J.G."], sens: [
    { nom: "Jambe Gauche", texte: "Partie du corps entre le genou et le pied, du côté gauche.", type: "Anatomie", specialite: "Orthopédie", anglais: "Left Leg", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=jambe" }
  ] },
  { abr: "JI", aussi: ["J.I."], sens: [
    { nom: "Jugulaire Interne", texte: "Grosse veine du cou, souvent utilisée pour poser un cathéter central.", type: "Anatomie", specialite: "CCVT", anglais: "Internal Jugular Vein (IJ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20jugulaire%20interne" }
  ] },
  { abr: "JND", sens: [
    { nom: "Jugulaires Non Distendues", texte: "Veines du cou qui ne sont pas gonflées. C'est un signe normal.", type: "Examen", specialite: "Cardiologie", anglais: "No Jugular Venous Distension (No JVD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20jugulaire%20interne" }
  ] },
  { abr: "JO", aussi: ["J.O."], sens: [
    { nom: "Jour Opératoire", texte: "Jour de l'opération.", type: "Général", specialite: "Général", anglais: "Day of Surgery", verifie: true }
  ] },
  { abr: "JOMAC", aussi: ["J.O.M.A.C."], sens: [
    { nom: "Jugement, Orientation, Mémoire, Attention, Calcul", texte: "Aide-mémoire pour vérifier les capacités mentales de la personne. Le « A » veut parfois dire « abstraction ».", type: "Examen", specialite: "Psychiatrie", anglais: "Judgment, Orientation, Memory, Abstraction, Calculation (JOMAC)", verifie: true }
  ] },

  /* ----- Les mots de la lettre J : des termes qui ne sont pas des abréviations ----- */

  { abr: "Jaunisse", sens: [
    { nom: "Peau et Blanc des Yeux qui Deviennent Jaunes", texte: "Souvent à cause d'un problème du foie.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=jaunisse" }
  ] },
  { abr: "Jeun (à)", sens: [
    { nom: "Sans Avoir Mangé Ni Bu", texte: "Par exemple, avant une prise de sang ou une opération.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=je%C3%BBne" }
  ] },


  /* ===== 11 — LETTRE K ===== */

  { abr: "K", sens: [
    { nom: "Kelvin", texte: "Unité scientifique de température. 0 °C correspond à 273 kelvins.", type: "Général", specialite: "Général", anglais: "Kelvin (K)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=kelvin" },
    { nom: "Potassium", texte: "Sel minéral du sang, important pour le cœur et les muscles.", type: "Labos", specialite: "Néphrologie", anglais: "Potassium (K)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=potassium" }
  ] },
  { abr: "k", sens: [
    { nom: "Kilo", texte: "Veut dire « mille » devant une unité. Exemple : kilogramme.", type: "Général", specialite: "Général", anglais: "Kilo (k)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/kilo-/45525" }
  ] },
  { abr: "kat", sens: [
    { nom: "Katal", texte: "Unité qui mesure l'activité des enzymes.", type: "Labos", specialite: "Général", anglais: "Katal (kat)", verifie: true }
  ] },
  { abr: "KCl", sens: [
    { nom: "Chlorure de Potassium", texte: "Médicament qui remonte le potassium dans le sang.", type: "Médication", specialite: "Néphrologie", anglais: "Potassium Chloride (KCl)", verifie: true }
  ] },
  { abr: "kg", sens: [
    { nom: "Kilogramme", texte: "Unité de poids : mille grammes, ou environ 2,2 livres.", type: "Général", specialite: "Général", anglais: "Kilogram (kg)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/kilogramme/45529" }
  ] },
  { abr: "KI", sens: [
    { nom: "Iodure de Potassium", texte: "Sel d'iode, qui protège la glande thyroïde lors d'un accident nucléaire.", type: "Médication", specialite: "Endocrinologie", anglais: "Potassium Iodide (KI)", verifie: true }
  ] },
  { abr: "kJ", sens: [
    { nom: "Kilojoule", texte: "Unité d'énergie des aliments. Environ 4,2 kilojoules font une calorie, celle des étiquettes d'aliments.", type: "Général", specialite: "Général", anglais: "Kilojoule (kJ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=joule" }
  ] },
  { abr: "km", sens: [
    { nom: "Kilomètre", texte: "Unité de distance : mille mètres.", type: "Général", specialite: "Général", anglais: "Kilometre (km)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/m%c3%a8tre/51012" }
  ] },
  { abr: "KM", aussi: ["Km"], sens: [
    { nom: "KératoMétrie", texte: "Mesure de la courbe de la cornée, le devant transparent de l'œil.", type: "Examen", specialite: "Ophtalmologie", anglais: "Keratometry", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=k%C3%A9ratom%C3%A9trie" }
  ] },
  { abr: "kPa", sens: [
    { nom: "Kilopascal", texte: "Unité de pression.", type: "Général", specialite: "Général", anglais: "Kilopascal (kPa)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pascal" }
  ] },
  { abr: "KS", sens: [
    { nom: "17-CétoStéroïdes", texte: "Restes d'hormones mesurés dans l'urine, pour vérifier les glandes surrénales.", type: "Labos", specialite: "Endocrinologie", anglais: "17-Ketosteroids (17-KS)", verifie: true }
  ] },
  { abr: "KT", aussi: ["K.T."], sens: [
    { nom: "Cathéter", texte: "Petit tube souple placé dans une veine ou un organe, pour donner ou retirer un liquide.", type: "Intervention", specialite: "Général", anglais: "Catheter", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cath%C3%A9ter" }
  ] },

  /* ----- Les mots de la lettre K : des termes qui ne sont pas des abréviations ----- */

  { abr: "Kérato-", sens: [
    { nom: "Cornée ou Corne", texte: "Exemples : kératite, inflammation de la cornée ; kératose, épaississement de la peau.", type: "Anatomie", specialite: "Ophtalmologie", verifie: true }
  ] },
  { abr: "Kinési-", sens: [
    { nom: "Mouvement", texte: "Exemple : kinésiologie, étude du mouvement du corps.", type: "Général", specialite: "Physiatrie", verifie: true }
  ] },
  { abr: "Kinésiologue", sens: [
    { nom: "Spécialiste de l'Activité Physique et du Mouvement", type: "Général", specialite: "Physiatrie", verifie: true }
  ] },
  { abr: "Kyste de Baker", sens: [
    { nom: "Poche de Liquide Derrière le Genou", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=kyste%20poplit%C3%A9" }
  ] },
  { abr: "Kyste", sens: [
    { nom: "Poche Fermée dans le Corps", texte: "Elle est remplie de liquide ou d'une autre matière.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=kyste" }
  ] },
  { abr: "Kyste ovarien", sens: [
    { nom: "Poche de Liquide sur un Ovaire", texte: "Elle disparaît souvent d'elle-même.", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=kyste%20de%20l%27ovaire" }
  ] },
  { abr: "Kyste synovial", sens: [
    { nom: "Petite Bosse Remplie de Liquide Près d'une Articulation", texte: "Souvent au poignet.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=kyste%20synovial" }
  ] },


  /* ===== 12 — LETTRE L ===== */

  { abr: "L", aussi: ["L.", "l"], sens: [
    { nom: "Leucocyte", texte: "Globule blanc : cellule du sang qui défend le corps contre les infections.", type: "Labos", specialite: "Hémato-Onco", anglais: "White Blood Cell (WBC)", appele: "globule blanc", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leucocyte" },
    { nom: "Litre", texte: "Unité de volume pour les liquides.", type: "Général", specialite: "Général", anglais: "Litre (L)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/litre/47490" }
  ] },
  { abr: "L/min", sens: [
    { nom: "Litre par Minute", texte: "Débit, par exemple de l'oxygène donné à la personne.", type: "Général", specialite: "Pneumologie", anglais: "Litre per Minute (L/min)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit" }
  ] },
  { abr: "L1, L2, etc.", sens: [
    { nom: "Vertèbres Lombaires", texte: "Os du bas du dos, numérotés de 1 à 5, de haut en bas.", type: "Anatomie", specialite: "Orthopédie", anglais: "Lumbar Vertebrae (L1-L5)", verifie: true }
  ] },
  { abr: "LA", aussi: ["L.A."], sens: [
    { nom: "Liquide Amniotique", texte: "Liquide qui entoure et protège le bébé pendant la grossesse.", type: "Anatomie", specialite: "Gynécologie", anglais: "Amniotic Fluid (AF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=liquide%20amniotique" }
  ] },
  { abr: "LAA", aussi: ["L.A.A."], sens: [
    { nom: "Ligne Axillaire Antérieure", texte: "Ligne imaginaire qui descend de l'avant de l'aisselle. Sert de repère pour l'examen.", type: "Anatomie", specialite: "Général", anglais: "Anterior Axillary Line (AAL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligne%20axillaire%20ant%C3%A9rieure" }
  ] },
  { abr: "Labo", aussi: ["lab"], sens: [
    { nom: "Laboratoire", texte: "Endroit où l'on analyse le sang, l'urine et les tissus.", type: "Labos", specialite: "Général", anglais: "Laboratory (Lab)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/laboratoire/45786" }
  ] },
  { abr: "LAL", aussi: ["L.A.L."], sens: [
    { nom: "Leucémie Aiguë Lymphoblastique", texte: "Cancer du sang qui évolue vite, le plus fréquent chez l'enfant.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Acute Lymphoblastic Leukemia (ALL)", appelee: "LLA", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20aig%C3%BCe%20lymphoblastique" }
  ] },
  { abr: "LAL-T", sens: [
    { nom: "Leucémie Aiguë Lymphoblastique à Cellules T", texte: "Cancer du sang qui évolue vite et touche des globules blancs appelés « cellules T ».", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "T-Cell Acute Lymphoblastic Leukemia (T-ALL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20aig%C3%BCe%20lymphoblastique" }
  ] },
  { abr: "LAM", aussi: ["L.A.M."], sens: [
    { nom: "Leucémie Aiguë Myéloblastique", texte: "Cancer du sang qui évolue vite, plus fréquent chez l'adulte.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Acute Myeloid Leukemia (AML)", appelee: "LMA", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20aig%C3%BCe%20my%C3%A9loblastique" }
  ] },
  { abr: "LAP", aussi: ["L.A.P."], sens: [
    { nom: "Ligne Axillaire Postérieure", texte: "Ligne imaginaire qui descend de l'arrière de l'aisselle. Sert de repère pour l'examen.", type: "Anatomie", specialite: "Général", anglais: "Posterior Axillary Line (PAL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligne%20axillaire%20post%C3%A9rieure" }
  ] },
  { abr: "Laparo.", sens: [
    { nom: "Laparotomie", texte: "Opération où l'on ouvre le ventre.", type: "Intervention", specialite: "Gastrologie", anglais: "Laparotomy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=laparotomie" }
  ] },
  { abr: "lat.", aussi: ["LAT"], sens: [
    { nom: "Latéral", texte: "Sur le côté.", type: "Anatomie", specialite: "Général", anglais: "Lateral", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lat%C3%A9ral" }
  ] },
  { abr: "Lav.", sens: [
    { nom: "Lavement", texte: "Liquide introduit dans l'anus pour vider l'intestin ou donner un médicament.", type: "Intervention", specialite: "Gastrologie", anglais: "Enema", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lavement" }
  ] },
  { abr: "Lav. B.", sens: [
    { nom: "Lavement Baryté", texte: "Radiographie du gros intestin, après un lavement avec un produit qui se voit aux rayons X.", type: "Examen", specialite: "Gastrologie", anglais: "Barium Enema (BE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lavement%20baryt%C3%A9" }
  ] },
  { abr: "lb", aussi: ["LB", "lbs"], sens: [
    { nom: "Livre", texte: "Unité de poids : environ 454 grammes.", type: "Général", specialite: "Général", anglais: "Pound (lb)", verifie: true }
  ] },
  { abr: "LCH", aussi: ["L.C.H."], sens: [
    { nom: "Luxation Congénitale de la Hanche", texte: "Hanche mal formée ou déplacée dès la naissance.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Developmental Dysplasia of the Hip (DDH)", appelee: "dysplasie de la hanche", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=luxation%20cong%C3%A9nitale%20de%20la%20hanche" }
  ] },
  { abr: "LCR", aussi: ["L.C.R."], sens: [
    { nom: "Liquide Céphalo-Rachidien", texte: "Liquide transparent qui entoure et protège le cerveau et la moelle épinière.", type: "Anatomie", specialite: "Neurologie", anglais: "Cerebrospinal Fluid (CSF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=liquide%20c%C3%A9r%C3%A9brospinal" }
  ] },
  { abr: "LDH", aussi: ["L.D.H.", "LD"], sens: [
    { nom: "Lacticodéshydrogénase", texte: "Enzyme qui monte dans le sang quand des cellules sont abîmées.", type: "Labos", specialite: "Général", anglais: "Lactate Dehydrogenase (LDH)", verifie: true }
  ] },
  { abr: "LDL", aussi: ["L.D.L."], sens: [
    { nom: "Lipoprotéine de Basse Densité", texte: "« Mauvais » cholestérol, qui peut boucher les artères.", type: "Labos", specialite: "Med Interne", anglais: "Low-Density Lipoprotein (LDL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipoprot%C3%A9ine%20de%20basse%20densit%C3%A9" }
  ] },
  { abr: "LdT", aussi: ["L.d.T."], sens: [
    { nom: "Ligature des Trompes", texte: "Opération qui bloque les trompes, pour empêcher une grossesse de façon permanente.", type: "Intervention", specialite: "Gynécologie", anglais: "Tubal Ligation (TL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligature%20des%20trompes" }
  ] },
  { abr: "LE", aussi: ["L.E."], sens: [
    { nom: "Lupus Érythémateux", texte: "Maladie où le système de défense attaque la peau et parfois d'autres organes.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Lupus Erythematosus (LE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lupus%20%C3%A9ryth%C3%A9mateux" }
  ] },
  { abr: "LEC", aussi: ["L.E.C."], sens: [
    { nom: "Liquide ExtraCellulaire", texte: "Liquide du corps situé à l'extérieur des cellules.", type: "Anatomie", specialite: "Néphrologie", anglais: "Extracellular Fluid (ECF)", verifie: true },
    { nom: "Lithotritie ExtraCorporelle", texte: "Ondes de choc envoyées à travers la peau pour briser une pierre au rein.", type: "Intervention", specialite: "Urologie", anglais: "Extracorporeal Shock Wave Lithotripsy (ESWL)", appelee: "lithotripsie extracorporelle", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lithotripsie%20extracorporelle" }
  ] },
  { abr: "LED", aussi: ["L.E.D.", "LEAD"], sens: [
    { nom: "Lupus Érythémateux Disséminé", texte: "Maladie où le système de défense attaque la peau, les articulations, les reins et d'autres organes.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Systemic Lupus Erythematosus (SLE)", appele: "LES", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lupus%20%C3%A9ryth%C3%A9mateux%20diss%C3%A9min%C3%A9" }
  ] },
  { abr: "leg.", sens: [
    { nom: "Légère", texte: "De faible importance.", type: "Général", specialite: "Général", anglais: "Mild", verifie: true }
  ] },
  { abr: "LES", aussi: ["L.E.S."], sens: [
    { nom: "Lupus Érythémateux Systémique", texte: "Maladie où le système de défense attaque la peau, les articulations, les reins et d'autres organes.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Systemic Lupus Erythematosus (SLE)", appele: "LED", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lupus%20%C3%A9ryth%C3%A9mateux%20diss%C3%A9min%C3%A9" }
  ] },
  { abr: "LH", sens: [
    { nom: "Hormone Lutéinisante", texte: "Hormone du cerveau qui déclenche l'ovulation et fait fabriquer la testostérone.", type: "Labos", specialite: "Endocrinologie", anglais: "Luteinizing Hormone (LH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20lut%C3%A9inisante" }
  ] },
  { abr: "LHRH", aussi: ["LH-RH"], sens: [
    { nom: "Hormone de Libération de la LH", texte: "Hormone du cerveau qui commande les hormones des ovaires et des testicules.", type: "Labos", specialite: "Endocrinologie", anglais: "Luteinizing Hormone-Releasing Hormone (LHRH)", appelee: "gonadolibérine, GnRH", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gonadolib%C3%A9rine" }
  ] },
  { abr: "LI", sens: [
    { nom: "Libération Immédiate", texte: "Médicament qui agit tout de suite, au lieu d'agir lentement.", type: "Médication", specialite: "Général", anglais: "Immediate Release (IR)", verifie: true }
  ] },
  { abr: "Li", aussi: ["Li.", "LI"], sens: [
    { nom: "Lithium", texte: "Médicament contre le trouble bipolaire. Son taux dans le sang doit être surveillé.", type: "Médication", specialite: "Psychiatrie", anglais: "Lithium (Li)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lithium" }
  ] },
  { abr: "LIC", aussi: ["L.I.C."], sens: [
    { nom: "Liquide IntraCellulaire", texte: "Liquide situé à l'intérieur des cellules.", type: "Anatomie", specialite: "Néphrologie", anglais: "Intracellular Fluid (ICF)", verifie: true }
  ] },
  { abr: "LID", aussi: ["L.I.D."], sens: [
    { nom: "Lobe Inférieur Droit du Poumon", texte: "Partie basse du poumon droit.", type: "Anatomie", specialite: "Pneumologie", anglais: "Right Lower Lobe (RLL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lobe%20inf%C3%A9rieur%20du%20poumon%20droit" }
  ] },
  { abr: "Lig.", aussi: ["LIG"], sens: [
    { nom: "Ligament", texte: "Bande solide qui relie deux os.", type: "Anatomie", specialite: "Orthopédie", anglais: "Ligament", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligament" }
  ] },
  { abr: "LIG", aussi: ["L.I.G."], sens: [
    { nom: "Lobe Inférieur Gauche du Poumon", texte: "Partie basse du poumon gauche.", type: "Anatomie", specialite: "Pneumologie", anglais: "Left Lower Lobe (LLL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lobe%20inf%C3%A9rieur%20du%20poumon%20gauche" }
  ] },
  { abr: "LIO", aussi: ["L.I.O."], sens: [
    { nom: "Lentille IntraOculaire", texte: "Petite lentille placée dans l'œil pendant l'opération de la cataracte.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Intraocular Lens (IOL)", verifie: true }
  ] },
  { abr: "LIO.CP", sens: [
    { nom: "Lentille IntraOculaire de Chambre Postérieure", texte: "Petite lentille placée derrière l'iris pendant l'opération de la cataracte.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Posterior Chamber Intraocular Lens (PCIOL)", verifie: true }
  ] },
  { abr: "Liq.", sens: [
    { nom: "Liquide", texte: "Boisson, solution ou liquide du corps.", type: "Général", specialite: "Général", anglais: "Liquid", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/liquide/47360" }
  ] },
  { abr: "lith.", sens: [
    { nom: "Lithiase", texte: "« Pierre » qui se forme dans la vésicule, un rein ou un autre organe.", type: "Diagnostic", specialite: "Général", anglais: "Lithiasis (Stones)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lithiase" }
  ] },
  { abr: "LL", sens: [
    { nom: "Libération Lente", texte: "Médicament qui agit peu à peu, sur plusieurs heures. Il ne faut pas l'écraser.", type: "Médication", specialite: "Général", anglais: "Slow Release (SR)", verifie: true }
  ] },
  { abr: "LLA", aussi: ["L.L.A."], sens: [
    { nom: "Leucémie Lymphoblastique Aiguë", texte: "Cancer du sang qui évolue vite, le plus fréquent chez l'enfant.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Acute Lymphoblastic Leukemia (ALL)", appelee: "LAL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20aig%C3%BCe%20lymphoblastique" }
  ] },
  { abr: "LLC", aussi: ["L.L.C."], sens: [
    { nom: "Leucémie Lymphoïde Chronique", texte: "Cancer du sang qui évolue lentement, surtout chez les personnes âgées.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Chronic Lymphocytic Leukemia (CLL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20lympho%C3%AFde%20chronique" }
  ] },
  { abr: "LM", aussi: ["L.M.", "lm"], sens: [
    { nom: "Lobe Moyen", texte: "Partie du milieu du poumon droit.", type: "Anatomie", specialite: "Pneumologie", anglais: "Right Middle Lobe (RML)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lobe%20moyen%20du%20poumon%20droit" },
    { nom: "Libération Modifiée", texte: "Médicament conçu pour agir plus lentement ou plus tard. Il ne faut pas l'écraser.", type: "Médication", specialite: "Général", anglais: "Modified Release (MR)", verifie: true }
  ] },
  { abr: "LMA", aussi: ["L.M.A."], sens: [
    { nom: "Leucémie Myéloïde Aiguë", texte: "Cancer du sang qui évolue vite, plus fréquent chez l'adulte.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Acute Myeloid Leukemia (AML)", appelee: "LAM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20aig%C3%BCe%20my%C3%A9loblastique" }
  ] },
  { abr: "LMC", aussi: ["L.M.C."], sens: [
    { nom: "Leucémie Myéloïde Chronique", texte: "Cancer du sang qui évolue lentement et se traite souvent bien avec des comprimés.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Chronic Myeloid Leukemia (CML)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20my%C3%A9lo%C3%AFde%20chronique" },
    { nom: "Ligne MédioClaviculaire", texte: "Ligne imaginaire qui descend du milieu de la clavicule. Sert de repère pour l'examen.", type: "Anatomie", specialite: "Général", anglais: "Midclavicular Line (MCL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligne%20m%C3%A9dioclaviculaire" }
  ] },
  { abr: "LME", aussi: ["L.M.E."], sens: [
    { nom: "Lésion de la Moelle Épinière", texte: "Blessure de la moelle, qui peut causer une paralysie ou une perte de sensation.", type: "Diagnostic", specialite: "Neurologie", anglais: "Spinal Cord Injury (SCI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=traumatisme%20m%C3%A9dullaire" }
  ] },
  { abr: "LNP", aussi: ["L.N.P."], sens: [
    { nom: "Lésion Nerveuse Périphérique", texte: "Blessure d'un nerf en dehors du cerveau et de la moelle.", type: "Diagnostic", specialite: "Neurologie", anglais: "Peripheral Nerve Injury (PNI)", verifie: true }
  ] },
  { abr: "LO", aussi: ["L.O."], sens: [
    { nom: "Lavement Opaque", texte: "Lavement avec un produit qui se voit aux rayons X, pour examiner le gros intestin.", type: "Examen", specialite: "Gastrologie", anglais: "Contrast Enema", appele: "lavement baryté", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lavement%20baryt%C3%A9" }
  ] },
  { abr: "loc.", sens: [
    { nom: "Local", texte: "Limité à un endroit du corps.", type: "Général", specialite: "Général", anglais: "Local", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/local/47582" }
  ] },
  { abr: "Lomb.", sens: [
    { nom: "Lombaire", texte: "Qui concerne le bas du dos.", type: "Anatomie", specialite: "Orthopédie", anglais: "Lumbar", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/lombaire/47716" }
  ] },
  { abr: "Lot.", sens: [
    { nom: "Lotion", texte: "Liquide à appliquer sur la peau.", type: "Médication", specialite: "Dermatologie", anglais: "Lotion", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lotion" }
  ] },
  { abr: "LPJ", sens: [
    { nom: "Loi sur la Protection de la Jeunesse", texte: "Loi du Québec qui protège les enfants en danger.", type: "Administratif", specialite: "Pédiatrie", anglais: "Youth Protection Act (YPA)", verifie: true }
  ] },
  { abr: "LR", aussi: ["L.R."], sens: [
    { nom: "Lactate Ringer", texte: "Soluté donné dans une veine pour remplacer les liquides perdus.", type: "Médication", specialite: "Général", anglais: "Lactated Ringer's (LR)", verifie: true }
  ] },
  { abr: "LS", aussi: ["L.S."], sens: [
    { nom: "Lobe Supérieur", texte: "Partie haute d'un poumon.", type: "Anatomie", specialite: "Pneumologie", anglais: "Upper Lobe", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lobe%20sup%C3%A9rieur%20du%20poumon%20droit" },
    { nom: "LomboSacré", texte: "Qui concerne le bas du dos et le sacrum.", type: "Anatomie", specialite: "Orthopédie", anglais: "Lumbosacral (LS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lombosacr%C3%A9" }
  ] },
  { abr: "LSC", aussi: ["L.S.C."], sens: [
    { nom: "LaparoSCopie", texte: "Opération ou examen du ventre par de petites ouvertures, avec une caméra.", type: "Intervention", specialite: "Gastrologie", anglais: "Laparoscopy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=laparoscopie" }
  ] },
  { abr: "LSD", aussi: ["L.S.D."], sens: [
    { nom: "Lobe Supérieur Droit du Poumon", texte: "Partie haute du poumon droit.", type: "Anatomie", specialite: "Pneumologie", anglais: "Right Upper Lobe (RUL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lobe%20sup%C3%A9rieur%20du%20poumon%20droit" }
  ] },
  { abr: "LSG", aussi: ["L.S.G."], sens: [
    { nom: "Lobe Supérieur Gauche du Poumon", texte: "Partie haute du poumon gauche.", type: "Anatomie", specialite: "Pneumologie", anglais: "Left Upper Lobe (LUL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lobe%20sup%C3%A9rieur%20du%20poumon%20gauche" }
  ] },
  { abr: "LSSSS", sens: [
    { nom: "Loi sur les Services de Santé et les Services Sociaux", texte: "Loi du Québec sur l'organisation des soins et les droits des usagers. Une nouvelle loi la remplace presque partout.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "LT", aussi: ["L.T."], sens: [
    { nom: "Ligature Tubaire", texte: "Opération qui bloque les trompes, pour empêcher une grossesse de façon permanente.", type: "Intervention", specialite: "Gynécologie", anglais: "Tubal Ligation (TL)", appelee: "ligature des trompes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligature%20des%20trompes" }
  ] },
  { abr: "LTA", aussi: ["L.T.A."], sens: [
    { nom: "Ligature Tubaire Abdominale", texte: "Ligature des trompes faite par une ouverture dans le ventre.", type: "Intervention", specialite: "Gynécologie", anglais: "Abdominal Tubal Ligation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligature%20des%20trompes" }
  ] },
  { abr: "LTH", sens: [
    { nom: "Hormone Lutéotrope", texte: "Ancien nom de la prolactine, l'hormone qui fait fabriquer le lait.", type: "Labos", specialite: "Endocrinologie", anglais: "Prolactin (PRL)", appelee: "prolactine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prolactine" }
  ] },
  { abr: "LTL", aussi: ["L.T.L."], sens: [
    { nom: "Ligature Tubaire par Laparoscopie", texte: "Ligature des trompes faite par de petites ouvertures, avec une caméra.", type: "Intervention", specialite: "Gynécologie", anglais: "Laparoscopic Tubal Ligation (LTL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligature%20des%20trompes" }
  ] },
  { abr: "LTPS", sens: [
    { nom: "Lésion des Tissus Profonds Suspectée", texte: "Plaie de pression qui commence sous la peau : zone mauve ou bulle de sang.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Suspected Deep Tissue Injury (SDTI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=escarre" }
  ] },
  { abr: "Lux.", aussi: ["Lx"], sens: [
    { nom: "Luxation", texte: "Os qui sort de sa place dans une articulation.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Dislocation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=luxation" }
  ] },
  { abr: "Ly", sens: [
    { nom: "Lymphocyte", texte: "Type de globule blanc, qui reconnaît les microbes et fabrique des anticorps.", type: "Labos", specialite: "Hémato-Onco", anglais: "Lymphocyte", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lymphocyte" }
  ] },

  /* ----- Les mots de la lettre L : des termes qui ne sont pas des abréviations ----- */

  { abr: "Lacération", sens: [
    { nom: "Plaie où la Peau Est Déchirée", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lac%C3%A9ration" }
  ] },
  { abr: "Laparo-", sens: [
    { nom: "Ventre", texte: "Exemples : laparotomie, ouverture du ventre ; laparoscopie, examen du ventre avec une caméra.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Laryngectomie", sens: [
    { nom: "Opération qui Enlève le Larynx", texte: "Le larynx est l'organe de la voix. L'opération est partielle ou totale.", type: "Intervention", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=laryngectomie" }
  ] },
  { abr: "Laryngo-", sens: [
    { nom: "Larynx, l'Organe de la Voix", texte: "Exemple : laryngite.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Latéral", sens: [
    { nom: "Sur le Côté", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lat%C3%A9ral" }
  ] },
  { abr: "Lavage de l'intestin", sens: [
    { nom: "Nettoyage de l'Intestin avec un Liquide", texte: "Se fait souvent avant un examen.", type: "Intervention", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Lavage gastrique", sens: [
    { nom: "Nettoyage de l'Estomac avec un Tube", texte: "Se fait dans certains cas d'empoisonnement.", type: "Intervention", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lavage%20gastrique" }
  ] },
  { abr: "Lavement", sens: [
    { nom: "Liquide Introduit dans l'Anus", texte: "Sert à vider l'intestin ou à donner un médicament.", type: "Intervention", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lavement" }
  ] },
  { abr: "Laxatif", sens: [
    { nom: "Produit qui Aide à Aller à la Selle", texte: "Peut être un médicament ou un aliment.", type: "Médication", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=laxatif" }
  ] },
  { abr: "Léiomyome utérin", sens: [
    { nom: "Tumeur Bénigne du Muscle de l'Utérus", texte: "On dit souvent « fibrome ».", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=l%C3%A9iomyome%20ut%C3%A9rin" }
  ] },
  { abr: "Léiomyosarcome", sens: [
    { nom: "Cancer Rare des Muscles des Organes", texte: "Par exemple, l'utérus ou l'intestin.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=l%C3%A9iomyosarcome" }
  ] },
  { abr: "Lésion", sens: [
    { nom: "Partie du Corps Abîmée", texte: "Par une blessure ou une maladie.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=l%C3%A9sion" }
  ] },
  { abr: "Leucémie", sens: [
    { nom: "Cancer du Sang", texte: "La moelle des os fabrique trop de globules blancs anormaux.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie" }
  ] },
  { abr: "Leucémie aiguë myéloïde", sens: [
    { nom: "Cancer du Sang qui Évolue Vite", texte: "Plus fréquent chez l'adulte.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20aig%C3%BCe%20my%C3%A9loblastique" }
  ] },
  { abr: "Leucémie aiguë promyélocytaire", sens: [
    { nom: "Type Rare de Leucémie Aiguë", texte: "Entraîne un risque de saignement. Elle guérit souvent si elle est traitée vite.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leuc%C3%A9mie%20aig%C3%BCe%20promy%C3%A9locytaire" }
  ] },
  { abr: "Leucoaraïose", sens: [
    { nom: "Zones Anormales dans le Cerveau, Vues à l'Imagerie", texte: "Souvent liées à l'âge et à la haute pression.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leucoara%C3%AFose" }
  ] },
  { abr: "Leucoencéphalopathie multifocale progressive", sens: [
    { nom: "Infection Grave du Cerveau par un Virus", texte: "Touche les personnes dont les défenses sont très faibles.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=leucoenc%C3%A9phalite%20multifocale%20progressive" }
  ] },
  { abr: "Lingual", sens: [
    { nom: "Qui Concerne la Langue", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lingual" }
  ] },
  { abr: "Lipide", sens: [
    { nom: "Gras", texte: "Se trouve dans les aliments et dans le sang.", type: "Labos", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipide" }
  ] },
  { abr: "Lipœdème", sens: [
    { nom: "Accumulation Douloureuse de Gras dans les Jambes ou les Bras", texte: "Surtout chez les femmes.", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipoed%C3%A8me" }
  ] },
  { abr: "Lipomatose", sens: [
    { nom: "Présence de Plusieurs Lipomes", texte: "Se dit aussi d'une accumulation anormale de gras.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipomatose" }
  ] },
  { abr: "Lipome", sens: [
    { nom: "Boule de Gras Sous la Peau", texte: "Elle est sans danger.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipome" }
  ] },
  { abr: "Lipothymie", sens: [
    { nom: "Impression de Perdre Connaissance", texte: "La personne ne s'évanouit pas complètement.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipothymie" }
  ] },
  { abr: "Liquide céphalo-rachidien", sens: [
    { nom: "Liquide qui Entoure le Cerveau et la Moelle Épinière", texte: "Il est transparent et les protège.", type: "Anatomie", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=liquide%20c%C3%A9r%C3%A9brospinal" }
  ] },
  { abr: "Lombo-", sens: [
    { nom: "Bas du Dos", texte: "Exemple : lombalgie, douleur au bas du dos.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Lombosciatique", sens: [
    { nom: "Douleur du Bas du Dos qui Descend dans une Jambe", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lombosciatique" }
  ] },
  { abr: "Luxation", sens: [
    { nom: "Os qui Sort de sa Place dans une Articulation", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=luxation" }
  ] },
  { abr: "Lymphangite", sens: [
    { nom: "Inflammation des Petits Vaisseaux de la Lymphe", texte: "Cause une ligne rouge sur la peau, souvent à cause d'une infection.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lymphangite" }
  ] },
  { abr: "Lymphatique", sens: [
    { nom: "Qui Concerne la Lymphe", texte: "Se dit aussi des vaisseaux qui la transportent.", type: "Anatomie", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lymphatique" }
  ] },
  { abr: "Lymphe", sens: [
    { nom: "Liquide qui Aide à Combattre les Infections", texte: "Transparent ou jaunâtre, il circule dans le corps.", type: "Anatomie", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lymphe" }
  ] },
  { abr: "Lymphome", sens: [
    { nom: "Cancer du Système Lymphatique", texte: "Il commence dans des globules blancs.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lymphome" }
  ] },
  { abr: "Lymphome de Burkitt", sens: [
    { nom: "Lymphome qui Grossit Très Vite", texte: "Surtout chez l'enfant et le jeune adulte. Il répond souvent bien à la chimiothérapie.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/cancer/lymphomes/lymphome-de-burkitt" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-logie", sens: [
    { nom: "Science, Étude de", texte: "Exemple : cardiologie, l'étude du cœur.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-lyse", sens: [
    { nom: "Destruction, Dissolution", texte: "Exemple : hémolyse, la destruction des globules rouges.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lyse" }
  ] },


  /* ===== 13 — LETTRE M ===== */

  { abr: "M", aussi: ["masc."], sens: [
    { nom: "Masculin", texte: "De sexe masculin.", type: "Général", specialite: "Général", anglais: "Male (M)", verifie: true }
  ] },
  { abr: "m", sens: [
    { nom: "Mètre", texte: "Unité de longueur : 100 centimètres.", type: "Général", specialite: "Général", anglais: "Metre (m)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/m%c3%a8tre/51012" }
  ] },
  { abr: "M+T", sens: [
    { nom: "Myringotomie + Tubes", texte: "Petite coupure du tympan et pose d'un petit tube, surtout chez l'enfant qui fait souvent des otites.", type: "Intervention", specialite: "ORL", anglais: "Myringotomy and Tubes (M&T)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=myringotomie" }
  ] },
  { abr: "MA", aussi: ["M.A.", "M. Act."], sens: [
    { nom: "Maladie Actuelle", texte: "Récit du problème de santé du moment.", type: "Examen", specialite: "Général", anglais: "History of Present Illness (HPI)", verifie: true }
  ] },
  { abr: "MAB", aussi: ["M.A.B."], sens: [
    { nom: "Maladie Affective Bipolaire", texte: "Maladie où l'humeur passe de périodes très hautes à des périodes très basses.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Bipolar Disorder", appelee: "trouble bipolaire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20bipolaire" }
  ] },
  { abr: "MAD", aussi: ["M.A.D."], sens: [
    { nom: "Maintien À Domicile", texte: "Soins et aide donnés à la maison, pour éviter l'hôpital ou l'hébergement.", type: "Administratif", specialite: "Gériatrie", anglais: "Home Care", appele: "soutien à domicile", verifie: true }
  ] },
  { abr: "MADO", sens: [
    { nom: "Maladie À Déclaration Obligatoire", texte: "Maladie que le médecin ou le laboratoire doit signaler à la santé publique.", type: "Administratif", specialite: "Microbio-Infectiologie", anglais: "Notifiable Disease", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20%C3%A0%20d%C3%A9claration%20obligatoire" }
  ] },
  { abr: "Malf. cong.", sens: [
    { nom: "Malformation Congénitale", texte: "Partie du corps mal formée dès la naissance.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Congenital Malformation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=malformation%20cong%C3%A9nitale" }
  ] },
  { abr: "MAO", aussi: ["M.A.O."], sens: [
    { nom: "MonoAmine-Oxydase", texte: "Enzyme qui détruit certains messagers du cerveau. Des médicaments contre la dépression la bloquent.", type: "Labos", specialite: "Psychiatrie", anglais: "Monoamine Oxidase (MAO)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/monoamine-oxydase/52248" }
  ] },
  { abr: "MAS", aussi: ["M.A.S."], sens: [
    { nom: "Maladie ArtérioSclérotique", texte: "Artères qui durcissent et se bouchent peu à peu.", type: "Diagnostic", specialite: "CCVT", anglais: "Arteriosclerotic Disease", appelee: "athérosclérose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A9rioscl%C3%A9rose" }
  ] },
  { abr: "Mast. part.", sens: [
    { nom: "Mastectomie Partielle", texte: "Opération qui enlève une partie du sein, surtout pour un cancer.", type: "Intervention", specialite: "Gynécologie", anglais: "Partial Mastectomy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mastectomie%20partielle" }
  ] },
  { abr: "MAU", aussi: ["M.A.U."], sens: [
    { nom: "Maladie Affective Unipolaire", texte: "Dépressions qui reviennent, sans période d'humeur trop haute.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Unipolar Depression", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-mentaux/troubles-de-l-humeur/d%C3%A9pression" }
  ] },
  { abr: "max.", aussi: ["MAX."], sens: [
    { nom: "Maximum", texte: "La plus grande quantité ou valeur possible.", type: "Général", specialite: "Général", anglais: "Maximum", verifie: true }
  ] },
  { abr: "MB", aussi: ["M.B."], sens: [
    { nom: "Métabolisme de Base", texte: "Énergie dépensée au repos pour faire fonctionner le corps.", type: "Examen", specialite: "Endocrinologie", anglais: "Basal Metabolic Rate (BMR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9tabolisme%20basal" }
  ] },
  { abr: "MC", aussi: ["M.C."], sens: [
    { nom: "Maladie Cœliaque", texte: "Le gluten (blé, orge, seigle) abîme l'intestin. Le traitement est un régime sans gluten.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Celiac Disease", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20coeliaque" }
  ] },
  { abr: "MCA", aussi: ["M.C.A."], sens: [
    { nom: "Maladie Coronarienne Artériosclérotique", texte: "Artères du cœur rétrécies par des dépôts de gras.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atherosclerotic Coronary Artery Disease (CAD)", appelee: "MCAS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20coronaire" }
  ] },
  { abr: "MCAS", aussi: ["M.C.A.S."], sens: [
    { nom: "Maladie Cardiaque ArtérioSclérotique", texte: "Maladie du cœur causée par des artères rétrécies par des dépôts de gras.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atherosclerotic Heart Disease (ASHD)", appelee: "maladie coronarienne artériosclérotique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20coronaire" }
  ] },
  { abr: "MCC", aussi: ["M.C.C."], sens: [
    { nom: "Méningococcémie", texte: "Infection grave du sang par une bactérie, le méningocoque. C'est une urgence.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Meningococcemia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9ningococc%C3%A9mie" }
  ] },
  { abr: "MCD", aussi: ["M.C.D."], sens: [
    { nom: "Médioclaviculaire", texte: "Au milieu de la clavicule. Sert de repère pour l'examen.", type: "Anatomie", specialite: "Général", anglais: "Midclavicular", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ligne%20m%C3%A9dioclaviculaire" }
  ] },
  { abr: "MCE", aussi: ["M.C.E."], sens: [
    { nom: "Massage Cardiaque Externe", texte: "Pressions sur la poitrine pendant un arrêt du cœur.", type: "Intervention", specialite: "Cardiologie", anglais: "Chest Compressions (CPR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=massage%20cardiaque%20externe" }
  ] },
  { abr: "MCH", aussi: ["M.C.H."], sens: [
    { nom: "Quantité Moyenne d'Hémoglobine", texte: "Hémoglobine contenue dans un globule rouge. Aide à trouver la cause d'une anémie.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Hemoglobin (MCH)", appelee: "TCMH, HGM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=teneur%20corpusculaire%20moyenne%20en%20h%C3%A9moglobine" }
  ] },
  { abr: "mCi", sens: [
    { nom: "MilliCurie", texte: "Ancienne unité qui mesure la radioactivité.", type: "Général", specialite: "Général", anglais: "Millicurie (mCi)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=curie" }
  ] },
  { abr: "MCL", aussi: ["M.C.L."], sens: [
    { nom: "MicroChirurgie Laryngée", texte: "Opération du larynx, l'organe de la voix, faite par la bouche avec un microscope.", type: "Intervention", specialite: "ORL", anglais: "Laryngeal Microsurgery", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=microchirurgie%20laryng%C3%A9e" }
  ] },
  { abr: "mcmole", aussi: ["µmol"], sens: [
    { nom: "Micromole", texte: "Unité utilisée pour les analyses de sang : un millionième de mole.", type: "Labos", specialite: "Général", anglais: "Micromole (µmol)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mole" }
  ] },
  { abr: "MCP", aussi: ["M.C.P."], sens: [
    { nom: "MétaCarpoPhalangienne", texte: "Articulation entre la main et un doigt.", type: "Anatomie", specialite: "Orthopédie", anglais: "Metacarpophalangeal Joint (MCP)", verifie: true }
  ] },
  { abr: "MCS", aussi: ["M.C.S."], sens: [
    { nom: "Méningite CérébroSpinale", texte: "Infection grave des enveloppes du cerveau et de la moelle, souvent par le méningocoque. C'est une urgence.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Cerebrospinal Meningitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9ningite%20c%C3%A9r%C3%A9brospinale" }
  ] },
  { abr: "MCT", aussi: ["M.C.T."], sens: [
    { nom: "Mémoire à Court Terme", texte: "Mémoire qui garde une information quelques secondes ou quelques minutes.", type: "Examen", specialite: "Neurologie", anglais: "Short-Term Memory", verifie: true }
  ] },
  { abr: "MCV", aussi: ["M.C.V."], sens: [
    { nom: "Maladie CardioVasculaire", texte: "Maladie du cœur ou des vaisseaux sanguins.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Cardiovascular Disease (CVD)", verifie: true },
    { nom: "Volume Moyen des Globules Rouges", texte: "Taille moyenne des globules rouges. Aide à trouver la cause d'une anémie.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Volume (MCV)", appele: "VGM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20globulaire%20moyen" }
  ] },
  { abr: "MCVAS", aussi: ["M.C.V.A.S."], sens: [
    { nom: "Maladie CardioVasculaire ArtérioSclérotique", texte: "Maladie du cœur et des vaisseaux, causée par des dépôts de gras dans les artères.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atherosclerotic Cardiovascular Disease (ASCVD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ath%C3%A9roscl%C3%A9rose" }
  ] },
  { abr: "MD", aussi: ["M.D.", "md"], sens: [
    { nom: "Main Droite", texte: "Main du côté droit.", type: "Anatomie", specialite: "Orthopédie", anglais: "Right Hand", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=main" },
    { nom: "Maladie Diverticulaire", texte: "Petites poches dans la paroi du gros intestin, qui peuvent saigner ou s'infecter.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Diverticular Disease", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20diverticulaire" },
    { nom: "Médecin", texte: "Du latin « medicinae doctor », docteur en médecine.", type: "Général", specialite: "Général", anglais: "Medical Doctor (MD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9decin" }
  ] },
  { abr: "méd.", aussi: ["md"], sens: [
    { nom: "Médecin", texte: "Personne qui soigne les malades et pose des diagnostics.", type: "Général", specialite: "Général", anglais: "Physician", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9decin" }
  ] },
  { abr: "ME", aussi: ["M.E."], sens: [
    { nom: "Moelle Épinière", texte: "Gros faisceau de nerfs dans la colonne, qui relie le cerveau au corps.", type: "Anatomie", specialite: "Neurologie", anglais: "Spinal Cord", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=moelle%20%C3%A9pini%C3%A8re" }
  ] },
  { abr: "MEAN", sens: [
    { nom: "Moyenne", texte: "Mot anglais : le total divisé par le nombre de valeurs.", type: "Général", specialite: "Général", anglais: "Mean", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=moyenne" }
  ] },
  { abr: "MEC", aussi: ["M.E.C."], sens: [
    { nom: "Mise En Charge", texte: "Permission de mettre du poids sur une jambe blessée ou opérée.", type: "Intervention", specialite: "Orthopédie", anglais: "Weight-Bearing (WB)", verifie: true }
  ] },
  { abr: "Méco", sens: [
    { nom: "Méconium", texte: "Premières selles du bébé, vertes et collantes.", type: "Général", specialite: "Pédiatrie", anglais: "Meconium", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9conium" }
  ] },
  { abr: "mEq", aussi: ["mÉq"], sens: [
    { nom: "MilliÉquivalent", texte: "Unité utilisée pour les sels minéraux, comme le potassium.", type: "Labos", specialite: "Général", anglais: "Milliequivalent (mEq)", verifie: true }
  ] },
  { abr: "mEq/L", sens: [
    { nom: "MilliÉquivalent par Litre", texte: "Quantité de sels minéraux dans un litre de sang.", type: "Labos", specialite: "Général", anglais: "Milliequivalent per Litre (mEq/L)", verifie: true }
  ] },
  { abr: "méta.", sens: [
    { nom: "Métastase", texte: "Cancer qui s'est propagé à un autre organe.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Metastasis (Mets)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9tastase" }
  ] },
  { abr: "MF", aussi: ["M.F."], sens: [
    { nom: "Mouvements Fœtaux", texte: "Mouvements du bébé dans le ventre.", type: "Examen", specialite: "Gynécologie", anglais: "Fetal Movements (FM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=compte%20des%20mouvements%20f%C5%93taux" },
    { nom: "Médecin de Famille", texte: "Médecin qui suit la personne pour l'ensemble de sa santé.", type: "Général", specialite: "Général", anglais: "Family Physician (FP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9decin%20g%C3%A9n%C3%A9raliste" }
  ] },
  { abr: "MFIU", aussi: ["M.F.I.U."], sens: [
    { nom: "Mort Fœtale In Utero", texte: "Décès du bébé dans l'utérus, avant la naissance.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Intrauterine Fetal Demise (IUFD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mort%20du%20f%C5%93tus%20in%20utero" }
  ] },
  { abr: "Mg", sens: [
    { nom: "Magnésium", texte: "Sel minéral important pour les muscles, les nerfs et le cœur.", type: "Labos", specialite: "Néphrologie", anglais: "Magnesium (Mg)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=magn%C3%A9sium" }
  ] },
  { abr: "MG", aussi: ["M.G."], sens: [
    { nom: "Main Gauche", texte: "Main du côté gauche.", type: "Anatomie", specialite: "Orthopédie", anglais: "Left Hand", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=main" },
    { nom: "Myasthénie Grave", texte: "Maladie où les muscles se fatiguent vite : paupières tombantes, vision double, faiblesse.", type: "Diagnostic", specialite: "Neurologie", anglais: "Myasthenia Gravis (MG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=myasth%C3%A9nie" }
  ] },
  { abr: "mg", sens: [
    { nom: "Milligramme", texte: "Unité de poids : un millième de gramme.", type: "Général", specialite: "Général", anglais: "Milligram (mg)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gramme/37810" }
  ] },
  { abr: "mg/dl", sens: [
    { nom: "Milligramme par DéciLitre", texte: "Quantité d'une substance dans le sang. Unité surtout utilisée aux États-Unis.", type: "Labos", specialite: "Général", anglais: "Milligram per Decilitre (mg/dL)", verifie: true }
  ] },
  { abr: "MH", aussi: ["M.H."], sens: [
    { nom: "Membrane Hyaline", texte: "Couche qui tapisse les poumons du bébé prématuré et l'empêche de bien respirer.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Hyaline Membrane", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20des%20membranes%20hyalines" }
  ] },
  { abr: "MHNN", aussi: ["M.H.N.N."], sens: [
    { nom: "Maladie Hémolytique du Nouveau-Né", texte: "Les anticorps de la mère détruisent les globules rouges du bébé.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Hemolytic Disease of the Newborn (HDN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20h%C3%A9molytique%20du%20nouveau-n%C3%A9" }
  ] },
  { abr: "MI", aussi: ["M.I."], sens: [
    { nom: "Maladie Infectieuse", texte: "Maladie causée par un microbe.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Infectious Disease (ID)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20infectieuse" },
    { nom: "Membre Inférieur", texte: "Jambe au complet, de la hanche au pied.", type: "Anatomie", specialite: "Orthopédie", anglais: "Lower Limb (LL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=membre%20inf%C3%A9rieur" }
  ] },
  { abr: "MIASE", sens: [
    { nom: "Maladies Infectieuses À Surveillance Extrême", texte: "Infections rares et graves, comme l'Ebola, qui demandent des précautions très strictes.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true }
  ] },
  { abr: "MIC", aussi: ["M.I.C."], sens: [
    { nom: "Maladie Infectieuse et Contagieuse", texte: "Maladie causée par un microbe, qui se transmet d'une personne à l'autre.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Communicable Disease", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20contagieuse" }
  ] },
  { abr: "MID", aussi: ["M.I.D."], sens: [
    { nom: "Membre Inférieur Droit", texte: "Jambe droite au complet, de la hanche au pied.", type: "Anatomie", specialite: "Orthopédie", anglais: "Right Lower Limb (RLL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=membre%20inf%C3%A9rieur" }
  ] },
  { abr: "MIDA", aussi: ["M.I.D.A."], sens: [
    { nom: "Mento-Iliaque Droite Antérieure", texte: "Position du bébé à l'accouchement : il se présente par le visage, le menton vers l'avant et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Mentoanterior (RMA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20de%20la%20face" }
  ] },
  { abr: "MIDP", aussi: ["M.I.D.P."], sens: [
    { nom: "Mento-Iliaque Droite Postérieure", texte: "Position du bébé à l'accouchement : il se présente par le visage, le menton vers l'arrière et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Mentoposterior (RMP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20de%20la%20face" }
  ] },
  { abr: "MIDT", aussi: ["M.I.D.T."], sens: [
    { nom: "Mento-Iliaque Droite Transverse", texte: "Position du bébé à l'accouchement : il se présente par le visage, le menton vers le côté droit de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Mentotransverse (RMT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20de%20la%20face" }
  ] },
  { abr: "MIG", aussi: ["M.I.G."], sens: [
    { nom: "Membre Inférieur Gauche", texte: "Jambe gauche au complet, de la hanche au pied.", type: "Anatomie", specialite: "Orthopédie", anglais: "Left Lower Limb (LLL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=membre%20inf%C3%A9rieur" }
  ] },
  { abr: "MIGA", aussi: ["M.I.G.A."], sens: [
    { nom: "Mento-Iliaque Gauche Antérieure", texte: "Position du bébé à l'accouchement : il se présente par le visage, le menton vers l'avant et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Mentoanterior (LMA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20de%20la%20face" }
  ] },
  { abr: "MIGP", aussi: ["M.I.G.P."], sens: [
    { nom: "Mento-Iliaque Gauche Postérieure", texte: "Position du bébé à l'accouchement : il se présente par le visage, le menton vers l'arrière et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Mentoposterior (LMP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20de%20la%20face" }
  ] },
  { abr: "MIGT", aussi: ["M.I.G.T."], sens: [
    { nom: "Mento-Iliaque Gauche Transverse", texte: "Position du bébé à l'accouchement : il se présente par le visage, le menton vers le côté gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Mentotransverse (LMT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20de%20la%20face" }
  ] },
  { abr: "MIH", aussi: ["M.I.H."], sens: [
    { nom: "Hormone Inhibitrice de la Mélanotrope", texte: "Hormone du cerveau qui freine l'hormone de la couleur de la peau.", type: "Labos", specialite: "Endocrinologie", anglais: "Melanocyte-Inhibiting Hormone (MIH)", verifie: true }
  ] },
  { abr: "MII", aussi: ["M.I.I."], sens: [
    { nom: "Maladie Inflammatoire de l'Intestin", texte: "Maladie de longue durée, comme la maladie de Crohn ou la colite ulcéreuse.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Inflammatory Bowel Disease (IBD)", verifie: true }
  ] },
  { abr: "min.", aussi: ["MIN."], sens: [
    { nom: "Minimum", texte: "La plus petite quantité ou valeur possible.", type: "Général", specialite: "Général", anglais: "Minimum", verifie: true }
  ] },
  { abr: "min", aussi: ["min."], sens: [
    { nom: "Minute", texte: "Durée de 60 secondes.", type: "Général", specialite: "Général", anglais: "Minute (min)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/minute/51680" }
  ] },
  { abr: "MIP", sens: [
    { nom: "Maladie Inflammatoire Pelvienne", texte: "Infection de l'utérus, des trompes ou des ovaires.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Pelvic Inflammatory Disease (PID)", appelee: "atteinte inflammatoire pelvienne", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-de-la-femme/vaginite-cervicite-et-maladie-inflammatoire-pelvienne/maladie-inflammatoire-pelvienne-mip" }
  ] },
  { abr: "MJS", sens: [
    { nom: "Mardi, Jeudi, Samedi", texte: "Jours où le médicament ou le traitement est donné.", type: "Général", specialite: "Général", anglais: "Tuesday, Thursday, Saturday (TTS)", verifie: true }
  ] },
  { abr: "mL", aussi: ["ml"], sens: [
    { nom: "MilliLitre", texte: "Unité de volume : un millième de litre.", type: "Général", specialite: "Général", anglais: "Millilitre (mL)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/litre/47490" }
  ] },
  { abr: "MLD", aussi: ["M.L.D."], sens: [
    { nom: "MédioLatéral Droit", texte: "Du milieu du corps vers le côté droit, par exemple pour une épisiotomie.", type: "Anatomie", specialite: "Gynécologie", anglais: "Right Mediolateral (RML)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9pisiotomie" }
  ] },
  { abr: "MM", aussi: ["M.M."], sens: [
    { nom: "Marshall-Marchetti", texte: "Ancienne opération qui remonte la vessie pour traiter les fuites d'urine.", type: "Intervention", specialite: "Urologie", anglais: "Marshall-Marchetti-Krantz Procedure (MMK)", verifie: true }
  ] },
  { abr: "mm", sens: [
    { nom: "MilliMètre", texte: "Unité de longueur : un millième de mètre.", type: "Général", specialite: "Général", anglais: "Millimetre (mm)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/m%c3%a8tre/51012" }
  ] },
  { abr: "MMH", aussi: ["M.M.H."], sens: [
    { nom: "Maladie des Membranes Hyalines", texte: "Le bébé prématuré respire mal, car ses poumons ne sont pas assez développés.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Hyaline Membrane Disease (HMD)", appelee: "détresse respiratoire du nouveau-né", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20des%20membranes%20hyalines" }
  ] },
  { abr: "mmHg", sens: [
    { nom: "Millimètre de Mercure", texte: "Unité utilisée pour la pression artérielle.", type: "Général", specialite: "Cardiologie", anglais: "Millimetre of Mercury (mmHg)", verifie: true }
  ] },
  { abr: "mmol", aussi: ["mmole"], sens: [
    { nom: "MilliMole", texte: "Unité utilisée pour les analyses de sang : un millième de mole.", type: "Labos", specialite: "Général", anglais: "Millimole (mmol)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mole" }
  ] },
  { abr: "MMPI", aussi: ["M.M.P.I."], sens: [
    { nom: "Inventaire Multiphasique de Personnalité du Minnesota", texte: "Long questionnaire psychologique qui décrit la personnalité et les difficultés.", type: "Examen", specialite: "Psychiatrie", anglais: "Minnesota Multiphasic Personality Inventory (MMPI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Minnesota%20Multiphasic%20Personality%20Inventory" }
  ] },
  { abr: "MMR", aussi: ["M.M.R."], sens: [
    { nom: "Vaccin contre la Rougeole, la Rubéole et les Oreillons", texte: "Vaccin donné aux enfants. Au Québec, on écrit « RRO ».", type: "Médication", specialite: "Pédiatrie", anglais: "Measles, Mumps, Rubella Vaccine (MMR)", appele: "RRO", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/infections/immunisation/vaccin-contre-la-rougeole-les-oreillons-et-la-rub%C3%A9ole" }
  ] },
  { abr: "MMS", aussi: ["M.M.S."], sens: [
    { nom: "Maison Michel-Sarrazin", texte: "Maison de soins palliatifs, à Québec.", type: "Administratif", specialite: "Hémato-Onco", verifie: true },
    { nom: "Mini-Mental State", texte: "Court test qui vérifie la mémoire, l'orientation et le langage.", type: "Examen", specialite: "Gériatrie", langue: "Anglais", appele: "MMSE, test de Folstein", verifie: true }
  ] },
  { abr: "MMSE", aussi: ["M.M.S.E."], sens: [
    { nom: "Mini-Mental State Examination", texte: "Court test qui vérifie la mémoire, l'orientation et le langage.", type: "Examen", specialite: "Gériatrie", langue: "Anglais", appele: "test de Folstein", verifie: true }
  ] },
  { abr: "MN", sens: [
    { nom: "Mort-Né", texte: "Bébé décédé avant ou pendant la naissance.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Stillbirth", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mort-n%C3%A9" }
  ] },
  { abr: "MND", sens: [
    { nom: "Maladie NeuroDégénérative", texte: "Maladie qui détruit peu à peu les cellules du cerveau ou des nerfs, comme l'Alzheimer ou le Parkinson.", type: "Diagnostic", specialite: "Neurologie", anglais: "Neurodegenerative Disease", verifie: true }
  ] },
  { abr: "MNI", aussi: ["M.N.I."], sens: [
    { nom: "MonoNucléose Infectieuse", texte: "Infection virale fréquente chez les jeunes : mal de gorge, ganglions et grande fatigue.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Infectious Mononucleosis (Mono)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mononucl%C3%A9ose%20infectieuse" }
  ] },
  { abr: "MNM", sens: [
    { nom: "Maladies des Neurones Moteurs", texte: "Maladies qui détruisent les nerfs des muscles, comme la SLA.", type: "Diagnostic", specialite: "Neurologie", anglais: "Motor Neuron Disease (MND)", verifie: true }
  ] },
  { abr: "MO", aussi: ["M.O."], sens: [
    { nom: "Moelle Osseuse", texte: "Tissu au centre des os, où sont fabriquées les cellules du sang.", type: "Anatomie", specialite: "Hémato-Onco", anglais: "Bone Marrow (BM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=moelle%20osseuse" }
  ] },
  { abr: "MOE", aussi: ["M.O.E."], sens: [
    { nom: "Mouvements Oculaires Externes", texte: "Mouvements des yeux dans toutes les directions.", type: "Examen", specialite: "Ophtalmologie", anglais: "Extraocular Movements (EOM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mouvements%20oculaires" }
  ] },
  { abr: "mol", aussi: ["mol."], sens: [
    { nom: "Mole", texte: "Unité qui compte les molécules d'une substance.", type: "Labos", specialite: "Général", anglais: "Mole (mol)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mole" }
  ] },
  { abr: "MOL", aussi: ["M.O.L."], sens: [
    { nom: "Mouvements Oculaires Lents", texte: "Mouvements lents des yeux, vus surtout à l'endormissement.", type: "Examen", specialite: "Neurologie", anglais: "Slow Eye Movements (SEM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mouvements%20oculaires" }
  ] },
  { abr: "MOR", aussi: ["M.O.R."], sens: [
    { nom: "Mouvements Oculaires Rapides", texte: "Mouvements rapides des yeux pendant le sommeil des rêves.", type: "Examen", specialite: "Neurologie", anglais: "Rapid Eye Movement (REM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sommeil" }
  ] },
  { abr: "Mouv.", aussi: ["mouv."], sens: [
    { nom: "Mouvement", texte: "Action de bouger une partie du corps.", type: "Général", specialite: "Général", anglais: "Movement", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mouvement" }
  ] },
  { abr: "moy.", aussi: ["MOY."], sens: [
    { nom: "Moyenne", texte: "Le total divisé par le nombre de valeurs.", type: "Général", specialite: "Général", anglais: "Average", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=moyenne" }
  ] },
  { abr: "MP", aussi: ["M.P."], sens: [
    { nom: "Miction Perdue", texte: "Urine qui n'a pas été recueillie ni mesurée.", type: "Général", specialite: "Urologie", anglais: "Urine Output Not Measured", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=miction" },
    { nom: "MétacarpoPhalangienne", texte: "Articulation entre la main et un doigt.", type: "Anatomie", specialite: "Orthopédie", anglais: "Metacarpophalangeal Joint (MCP)", appelee: "MCP", verifie: true }
  ] },
  { abr: "MPM", aussi: ["M.P.M."], sens: [
    { nom: "Métrorragie PostMénopausique", texte: "Saignement du vagin après la ménopause. Il faut en chercher la cause.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Postmenopausal Bleeding (PMB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9trorragie" }
  ] },
  { abr: "MPOC", aussi: ["M.P.O.C."], sens: [
    { nom: "Maladie Pulmonaire Obstructive Chronique", texte: "Maladie des poumons, surtout due au tabac, qui rend le souffle court.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Chronic Obstructive Pulmonary Disease (COPD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=bronchopneumopathie%20chronique%20obstructive" }
  ] },
  { abr: "MR", aussi: ["M.R."], sens: [
    { nom: "Membranes Rompues", texte: "Les eaux sont crevées, avant ou pendant l'accouchement.", type: "Examen", specialite: "Gynécologie", anglais: "Ruptured Membranes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rupture%20des%20membranes" }
  ] },
  { abr: "MRA", aussi: ["M.R.A."], sens: [
    { nom: "Membranes Rompues Artificiellement", texte: "Les eaux ont été crevées par le soignant, pour aider l'accouchement.", type: "Intervention", specialite: "Gynécologie", anglais: "Artificial Rupture of Membranes (AROM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amniotomie" }
  ] },
  { abr: "MRH", aussi: ["M.R.H."], sens: [
    { nom: "Hormone de Libération de la Mélanotrope", texte: "Hormone du cerveau qui fait libérer l'hormone de la couleur de la peau.", type: "Labos", specialite: "Endocrinologie", anglais: "Melanocyte-Stimulating Hormone Releasing Hormone (MRH)", verifie: true }
  ] },
  { abr: "MRM", sens: [
    { nom: "Mastectomie Radicale Modifiée", texte: "Opération qui enlève le sein et des ganglions de l'aisselle.", type: "Intervention", specialite: "Gynécologie", anglais: "Modified Radical Mastectomy (MRM)", verifie: true }
  ] },
  { abr: "mRS", aussi: ["MRS"], sens: [
    { nom: "Échelle de Rankin Modifiée", texte: "Score de 0 à 6 qui mesure l'autonomie après un AVC. 0 veut dire aucun symptôme.", type: "Examen", specialite: "Neurologie", anglais: "Modified Rankin Scale (mRS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9chelle%20de%20Rankin" }
  ] },
  { abr: "MRS", aussi: ["M.R.S."], sens: [
    { nom: "Membranes Rompues Spontanément", texte: "Les eaux ont crevé d'elles-mêmes.", type: "Examen", specialite: "Gynécologie", anglais: "Spontaneous Rupture of Membranes (SROM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rupture%20des%20membranes" }
  ] },
  { abr: "MS", aussi: ["M.S.", "mss"], sens: [
    { nom: "Mastectomie Radicale Modifiée", texte: "Opération qui enlève le sein et des ganglions de l'aisselle. L'abréviation « MRM » est plus claire.", type: "Intervention", specialite: "Gynécologie", anglais: "Modified Radical Mastectomy (MRM)", appelee: "MRM", verifie: true },
    { nom: "Membre Supérieur", texte: "Bras au complet, de l'épaule à la main.", type: "Anatomie", specialite: "Orthopédie", anglais: "Upper Limb (UL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=membre%20sup%C3%A9rieur" },
    { nom: "Misère Sociale", texte: "Personne qui vit des difficultés comme la pauvreté ou l'isolement.", type: "Général", specialite: "Général", anglais: "Social Hardship", verifie: true }
  ] },
  { abr: "m.+s.", aussi: ["m. + s."], sens: [
    { nom: "Matin et Soir", texte: "Moments où prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Morning and Evening", verifie: true }
  ] },
  { abr: "MSA", aussi: ["M.S.A."], sens: [
    { nom: "Atrophie Multisystématisée", texte: "Maladie rare du cerveau : lenteur, perte d'équilibre et baisses de pression.", type: "Diagnostic", specialite: "Neurologie", anglais: "Multiple System Atrophy (MSA)", appelee: "AMS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=atrophie%20multisyst%C3%A9matis%C3%A9e" }
  ] },
  { abr: "MSAG", aussi: ["M.S.A.G."], sens: [
    { nom: "Mobilisation Sous Anesthésie Générale", texte: "Faire bouger une articulation raide pendant que la personne est endormie.", type: "Intervention", specialite: "Orthopédie", anglais: "Manipulation Under Anesthesia (MUA)", verifie: true }
  ] },
  { abr: "MSD", aussi: ["M.S.D."], sens: [
    { nom: "Membre Supérieur Droit", texte: "Bras droit au complet, de l'épaule à la main.", type: "Anatomie", specialite: "Orthopédie", anglais: "Right Upper Limb (RUL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=membre%20sup%C3%A9rieur" }
  ] },
  { abr: "MSG", aussi: ["M.S.G."], sens: [
    { nom: "Membre Supérieur Gauche", texte: "Bras gauche au complet, de l'épaule à la main.", type: "Anatomie", specialite: "Orthopédie", anglais: "Left Upper Limb (LUL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=membre%20sup%C3%A9rieur" }
  ] },
  { abr: "MSH", aussi: ["M.S.H."], sens: [
    { nom: "Hormone Mélanotrope", texte: "Hormone qui donne sa couleur à la peau.", type: "Labos", specialite: "Endocrinologie", anglais: "Melanocyte-Stimulating Hormone (MSH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20m%C3%A9lanotrope" }
  ] },
  { abr: "MSIN", aussi: ["M.S.I.N."], sens: [
    { nom: "Mort Subite Inexpliquée du Nourrisson", texte: "Décès soudain d'un bébé de moins d'un an, sans cause trouvée.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Sudden Unexpected Death in Infancy (SUDI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mort%20subite%20du%20nourrisson" }
  ] },
  { abr: "MSN", aussi: ["M.S.N."], sens: [
    { nom: "Mort Subite du Nourrisson", texte: "Décès soudain d'un bébé de moins d'un an, souvent pendant son sommeil, sans cause trouvée.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Sudden Infant Death Syndrome (SIDS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mort%20subite%20du%20nourrisson" }
  ] },
  { abr: "MSO", aussi: ["M.S.O."], sens: [
    { nom: "Médiane SousOmbilicale", texte: "Coupure faite au milieu du ventre, sous le nombril.", type: "Intervention", specialite: "Gynécologie", anglais: "Lower Midline Incision", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=laparotomie" }
  ] },
  { abr: "MSPA", sens: [
    { nom: "Ministère de la Santé, de la Prévention et des Aînés", texte: "Ministère responsable de la santé au Québec. Ancien nom : ministère de la Santé et des Services sociaux (MSSS).", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "MT", aussi: ["M.T."], sens: [
    { nom: "Membrane du Tympan", texte: "Fine peau au fond de l'oreille, qui vibre avec les sons.", type: "Anatomie", specialite: "ORL", anglais: "Tympanic Membrane (TM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=membrane%20du%20tympan" },
    { nom: "Métastase", texte: "Cancer qui s'est propagé à un autre organe.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Metastasis (Mets)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9tastase" }
  ] },
  { abr: "MTP", aussi: ["M.T.P."], sens: [
    { nom: "MétaTarsoPhalangienne", texte: "Articulation entre le pied et un orteil.", type: "Anatomie", specialite: "Orthopédie", anglais: "Metatarsophalangeal Joint (MTP)", verifie: true }
  ] },
  { abr: "MTPT", aussi: ["M.T.P.T."], sens: [
    { nom: "Menace de Travail PrémaTuré", texte: "Contractions trop tôt pendant la grossesse, avant 37 semaines.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Threatened Preterm Labour (TPTL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=menace%20d%27accouchement%20pr%C3%A9matur%C3%A9" }
  ] },
  { abr: "MTS", aussi: ["M.T.S."], sens: [
    { nom: "Maladie Transmissible Sexuellement", texte: "Ancien nom des infections transmissibles sexuellement.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Sexually Transmitted Disease (STD)", appelee: "ITS, ITSS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infection%20sexuellement%20transmise" }
  ] },
  { abr: "MTX", sens: [
    { nom: "Méthotrexate", texte: "Médicament contre certains cancers et maladies comme la polyarthrite. Il se prend souvent une seule fois par semaine.", type: "Médication", specialite: "Hémato-Onco", anglais: "Methotrexate (MTX)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9thotrexate" }
  ] },
  { abr: "MUI", sens: [
    { nom: "Million d'Unités Internationales", texte: "Unité de dose de certains médicaments, comme l'interféron.", type: "Médication", specialite: "Général", anglais: "Million International Units (MIU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=unit%C3%A9%20internationale" }
  ] },
  { abr: "MV", aussi: ["M.V."], sens: [
    { nom: "Maladie Vénérienne", texte: "Ancien nom des infections transmissibles sexuellement.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Venereal Disease (VD)", appelee: "ITSS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20v%C3%A9n%C3%A9rienne" },
    { nom: "Murmure Vésiculaire", texte: "Bruit normal de l'air dans les poumons, entendu au stéthoscope.", type: "Examen", specialite: "Pneumologie", anglais: "Vesicular Breath Sounds", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=murmure%20v%C3%A9siculaire" }
  ] },
  { abr: "MVAP", sens: [
    { nom: "Maladie Vasculaire Artérielle Périphérique", texte: "Artères des jambes rétrécies, ce qui cause de la douleur en marchant.", type: "Diagnostic", specialite: "CCVT", anglais: "Peripheral Arterial Disease (PAD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A9riopathie%20occlusive%20des%20membres%20inf%C3%A9rieurs" }
  ] },
  { abr: "MVAS", sens: [
    { nom: "Maladie Vasculaire ArtérioSclérotique", texte: "Vaisseaux durcis et rétrécis par des dépôts de gras.", type: "Diagnostic", specialite: "CCVT", anglais: "Atherosclerotic Vascular Disease (ASVD)", appelee: "maladie vasculaire athérosclérotique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ath%C3%A9roscl%C3%A9rose" }
  ] },
  { abr: "MVD", aussi: ["M.V.D."], sens: [
    { nom: "Murmure Vésiculaire Droit", texte: "Bruit normal de l'air dans le poumon droit, entendu au stéthoscope.", type: "Examen", specialite: "Pneumologie", anglais: "Right Breath Sounds", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=murmure%20v%C3%A9siculaire" }
  ] },
  { abr: "MVG", aussi: ["M.V.G."], sens: [
    { nom: "Murmure Vésiculaire Gauche", texte: "Bruit normal de l'air dans le poumon gauche, entendu au stéthoscope.", type: "Examen", specialite: "Pneumologie", anglais: "Left Breath Sounds", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=murmure%20v%C3%A9siculaire" }
  ] },
  { abr: "MVI", aussi: ["M.V.I."], sens: [
    { nom: "MultiVitamines Injectables", texte: "Mélange de vitamines donné dans une veine. C'est le nom d'une marque.", type: "Médication", specialite: "Med Interne", anglais: "Multivitamin Infusion (MVI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitamine" }
  ] },
  { abr: "MVN", aussi: ["M.V.N."], sens: [
    { nom: "Murmure Vésiculaire Normal", texte: "L'air passe bien dans les poumons, selon l'écoute au stéthoscope.", type: "Examen", specialite: "Pneumologie", anglais: "Normal Breath Sounds", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=murmure%20v%C3%A9siculaire" }
  ] },
  { abr: "MVR", aussi: ["M.V.R."], sens: [
    { nom: "Maladie des Voies Respiratoires", texte: "Maladie du nez, de la gorge, des bronches ou des poumons.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Respiratory Disease", verifie: true }
  ] },
  { abr: "mvt", aussi: ["MVT"], sens: [
    { nom: "Mouvement", texte: "Action de bouger une partie du corps.", type: "Général", specialite: "Général", anglais: "Movement", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mouvement" }
  ] },
  { abr: "myélo.", sens: [
    { nom: "Myélocyte", texte: "Jeune globule blanc, normalement présent seulement dans la moelle des os.", type: "Labos", specialite: "Hémato-Onco", anglais: "Myelocyte", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=my%C3%A9locyte" }
  ] },

  /* ----- Les mots de la lettre M : des termes qui ne sont pas des abréviations ----- */

  { abr: "Mâchoire inférieure", sens: [
    { nom: "Os Mobile du Bas du Visage", texte: "Porte les dents du bas. On dit aussi « mandibule ».", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mandibule" }
  ] },
  { abr: "Mâchoire supérieure", sens: [
    { nom: "Os du Haut de la Bouche", texte: "Porte les dents du haut. On dit aussi « maxillaire ».", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maxillaire" }
  ] },
  { abr: "Macrostimulation", sens: [
    { nom: "Test Fait Pendant une Opération du Cerveau", texte: "Une légère stimulation vérifie que l'électrode est au bon endroit.", type: "Intervention", specialite: "Neurochirurgie", verifie: true }
  ] },
  { abr: "Magnésémie", sens: [
    { nom: "Taux de Magnésium dans le Sang", type: "Labos", specialite: "Néphrologie", verifie: true }
  ] },
  { abr: "Maladie", sens: [
    { nom: "Corps ou Esprit qui Ne Fonctionne Pas Normalement", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie" }
  ] },
  { abr: "Maladie aiguë", sens: [
    { nom: "Maladie qui Commence Vite et Dure Peu de Temps", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/aigu/1876" }
  ] },
  { abr: "Maladie chronique", sens: [
    { nom: "Maladie de Longue Durée", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20chronique" }
  ] },
  { abr: "Maladie de Crohn", sens: [
    { nom: "Inflammation de Longue Durée du Tube Digestif", texte: "Cause des douleurs, de la diarrhée et une perte de poids.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Crohn%20%28maladie%20de%29" }
  ] },
  { abr: "Maladie de Danon", sens: [
    { nom: "Maladie Héréditaire Rare du Cœur et des Muscles", texte: "Touche parfois aussi l'apprentissage.", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Danon%20%28maladie%20de%29" }
  ] },
  { abr: "Maladie de Hippel-Lindau", sens: [
    { nom: "Maladie Héréditaire qui Cause des Tumeurs", texte: "Plusieurs organes sont touchés. Un test peut la dépister, pour une surveillance étroite.", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20de%20von%20Hippel" }
  ] },
  { abr: "Maladie de Von Recklinghausen", aussi: ["Neurofibromatose de type I"], sens: [
    { nom: "Maladie Héréditaire de la Peau et des Nerfs", texte: "Cause des taches brunes sur la peau et des tumeurs des nerfs, le plus souvent bénignes.", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neurofibromatose%20de%20type%201" }
  ] },
  { abr: "Maladie de Whipple", sens: [
    { nom: "Infection Rare Causée par une Bactérie", texte: "Cause de la diarrhée, une perte de poids et des douleurs aux articulations.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Whipple%20%28maladie%20de%29" }
  ] },
  { abr: "Maladie neurovasculaire", sens: [
    { nom: "Maladie des Vaisseaux du Cerveau", texte: "Par exemple, un AVC ou un anévrisme.", type: "Diagnostic", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Maladie rénale", sens: [
    { nom: "Maladie des Reins", type: "Diagnostic", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9phropathie" }
  ] },
  { abr: "Maladies coronariennes", sens: [
    { nom: "Maladies des Artères qui Nourrissent le Cœur", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuffisance%20coronaire" }
  ] },
  { abr: "Maladies vectorielles à tiques", sens: [
    { nom: "Maladies Transmises par la Piqûre d'une Tique", texte: "Par exemple, la maladie de Lyme.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true }
  ] },
  { abr: "Malin", aussi: ["Maligne"], sens: [
    { nom: "Cancéreux, en Parlant d'une Tumeur", texte: "Se dit aussi d'une maladie grave.", type: "Général", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=malin" }
  ] },
  { abr: "Malocclusion", sens: [
    { nom: "Dents du Haut et du Bas Mal Alignées", texte: "Elles ne se ferment pas bien ensemble.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-bucco-dentaires/sympt%C3%B4mes-des-maladies-buccales-et-dentaires/malocclusion" }
  ] },
  { abr: "Mal perforant plantaire", sens: [
    { nom: "Plaie Profonde Sous le Pied", texte: "Souvent indolore, surtout chez les personnes diabétiques.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mal%20perforant%20plantaire" }
  ] },
  { abr: "Mammo-", aussi: ["Mamm-"], sens: [
    { nom: "Sein", texte: "Exemple : mammographie, radiographie des seins.", type: "Anatomie", specialite: "Gynécologie", verifie: true }
  ] },
  { abr: "Mammographie", sens: [
    { nom: "Radiographie des Seins", texte: "Sert surtout à dépister le cancer du sein.", type: "Examen", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mammographie" }
  ] },
  { abr: "Marqueurs tumoraux", sens: [
    { nom: "Substances Fabriquées par Certaines Tumeurs", texte: "Leur taux dans le sang aide à suivre un cancer.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=marqueur%20tumoral" }
  ] },
  { abr: "Masto-", aussi: ["Mast-"], sens: [
    { nom: "Sein", texte: "Exemple : mastectomie, opération qui enlève le sein.", type: "Anatomie", specialite: "Gynécologie", verifie: true }
  ] },
  { abr: "Maxill-", sens: [
    { nom: "Mâchoire", texte: "Exemple : chirurgie maxillo-faciale.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Médicaments cytotoxiques", sens: [
    { nom: "Médicaments qui Détruisent les Cellules Cancéreuses", texte: "Peuvent aussi ralentir leur croissance.", type: "Médication", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cytotoxique" }
  ] },
  { abr: "Médicament topique", sens: [
    { nom: "Médicament Appliqué sur la Peau ou une Muqueuse", texte: "Peut aussi être appliqué dans l'œil.", type: "Médication", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=topique" }
  ] },
  { abr: "Médullo-", aussi: ["Médull-"], sens: [
    { nom: "Moelle Épinière ou Moelle Osseuse", texte: "Exemple : aplasie médullaire, une maladie de la moelle osseuse.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Médulloblastome", sens: [
    { nom: "Cancer du Cerveau", texte: "Rencontré surtout chez l'enfant.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9dulloblastome" }
  ] },
  { abr: "Melæna", aussi: ["Méléna"], sens: [
    { nom: "Selles Noires Causées par un Saignement Digestif", texte: "Elles sont collantes et malodorantes.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9l%C3%A9na" }
  ] },
  { abr: "Mélasma", sens: [
    { nom: "Taches Brunes sur le Visage", texte: "Fréquentes pendant la grossesse.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9lasma" }
  ] },
  { abr: "Méningiome", sens: [
    { nom: "Tumeur des Enveloppes du Cerveau", texte: "Le plus souvent bénigne et lente.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9ningiome" }
  ] },
  { abr: "Ménisque discoïde", sens: [
    { nom: "Ménisque du Genou Plus Large que la Normale", texte: "Présent dès la naissance.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9nisque%20disco%C3%AFde" }
  ] },
  { abr: "MEOPA", sens: [
    { nom: "Gaz qui Détend et Diminue la Douleur", texte: "Respiré dans un masque pendant un soin.", type: "Médication", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=protoxyde%20d%27azote" }
  ] },
  { abr: "Métabolisme de base", sens: [
    { nom: "Énergie Dépensée au Repos", texte: "Sert à faire fonctionner le corps.", type: "Examen", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9tabolisme%20basal" }
  ] },
  { abr: "Métastases", sens: [
    { nom: "Tumeurs Formées à Distance du Premier Cancer", texte: "Des cellules cancéreuses se détachent et s'installent dans un autre organe.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9tastase" }
  ] },
  { abr: "Micronodule", sens: [
    { nom: "Très Petite Boule dans un Tissu", texte: "Par exemple, dans un poumon.", type: "Diagnostic", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Microphtalmie", sens: [
    { nom: "Œil Plus Petit que la Normale", texte: "Présent dès la naissance.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=microphtalmie" }
  ] },
  { abr: "Miction", sens: [
    { nom: "Action d'Uriner", type: "Général", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=miction" }
  ] },
  { abr: "Migraine", sens: [
    { nom: "Mal de Tête Fort", texte: "Souvent d'un seul côté, avec des nausées ou une gêne à la lumière.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=migraine" }
  ] },
  { abr: "Migraine cataméniale", sens: [
    { nom: "Migraine Liée aux Menstruations", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=migraine" }
  ] },
  { abr: "Migraine ophtalmique", sens: [
    { nom: "Migraine Précédée de Troubles de la Vue", texte: "Par exemple, des taches ou des lignes brillantes.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=migraine%20ophtalmique" }
  ] },
  { abr: "Miliaire cristalline", sens: [
    { nom: "Petites Bulles Claires sur la Peau", texte: "Causées par la sueur bloquée.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=miliaire" }
  ] },
  { abr: "Miliaire rouge", sens: [
    { nom: "Petits Boutons Rouges qui Piquent", texte: "Causés par la sueur bloquée.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=miliaire" }
  ] },
  { abr: "Moelle osseuse", sens: [
    { nom: "Tissu au Centre des Os", texte: "C'est là que sont fabriquées les cellules du sang.", type: "Anatomie", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=moelle%20osseuse" }
  ] },
  { abr: "Morbidité", sens: [
    { nom: "Nombre de Personnes Malades dans une Population", texte: "Se compte pendant une période.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=morbidit%C3%A9" }
  ] },
  { abr: "Morphine", sens: [
    { nom: "Médicament Puissant Contre la Douleur", texte: "Fait partie de la famille des opioïdes.", type: "Médication", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=morphine" }
  ] },
  { abr: "Mouvement oculaire rapide", sens: [
    { nom: "Mouvement Rapide des Yeux", texte: "Arrive pendant le sommeil des rêves.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sommeil" }
  ] },
  { abr: "Mucite", sens: [
    { nom: "Inflammation de la Bouche ou du Tube Digestif", texte: "Elle est douloureuse, et souvent due à la chimiothérapie.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Mucus", sens: [
    { nom: "Liquide Épais qui Protège le Corps", texte: "Par exemple, dans le nez, les bronches et l'intestin.", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mucus" }
  ] },
  { abr: "Muqueuse", sens: [
    { nom: "Peau Fine et Humide à l'Intérieur du Corps", texte: "Par exemple, dans la bouche.", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=muqueuse" }
  ] },
  { abr: "Musculaire", sens: [
    { nom: "Qui Concerne les Muscles", type: "Anatomie", specialite: "Orthopédie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/musculaire/53367" }
  ] },
  { abr: "Musculo-", sens: [
    { nom: "Muscle", texte: "Exemple : musculosquelettique, qui concerne les muscles et les os.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Myco-", sens: [
    { nom: "Champignon", texte: "Exemple : mycose, infection par un champignon.", type: "Général", specialite: "Microbio-Infectiologie", verifie: true }
  ] },
  { abr: "Myélémie", sens: [
    { nom: "Jeunes Cellules de la Moelle dans le Sang", texte: "Elles devraient rester dans la moelle des os.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=my%C3%A9l%C3%A9mie" }
  ] },
  { abr: "Myélite", sens: [
    { nom: "Inflammation de la Moelle Épinière", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=my%C3%A9lite" }
  ] },
  { abr: "Myélo-", sens: [
    { nom: "Moelle Épinière ou Moelle Osseuse", texte: "Exemple : myélite.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Myélogramme", sens: [
    { nom: "Examen d'un Peu de Moelle Osseuse", texte: "Prélevée avec une aiguille.", type: "Examen", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=my%C3%A9logramme" }
  ] },
  { abr: "Myélome", sens: [
    { nom: "Cancer de la Moelle des Os", texte: "Cause des douleurs aux os et de l'anémie.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-sang/maladies-des-plasmocytes/my%C3%A9lome-multiple" }
  ] },
  { abr: "Myiase", sens: [
    { nom: "Larves de Mouches dans la Peau ou une Plaie", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=myiase" }
  ] },
  { abr: "Myoclonie", sens: [
    { nom: "Secousse Brève et Involontaire d'un Muscle", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/troubles-du-mouvement/myoclonie" }
  ] },
  { abr: "Myome", sens: [
    { nom: "Tumeur Bénigne d'un Muscle", texte: "Surtout dans l'utérus. On dit aussi « fibrome ».", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=myome" }
  ] },
  { abr: "Myo-", aussi: ["My-"], sens: [
    { nom: "Muscle", texte: "Exemple : myalgie, douleur aux muscles.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Myosis", sens: [
    { nom: "Pupille de l'Œil Plus Petite que la Normale", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=myosis" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-mégalie", sens: [
    { nom: "Grossissement Anormal", texte: "Exemple : hépatomégalie, un foie trop gros.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 14 — LETTRE N ===== */

  { abr: "N", aussi: ["N."], sens: [
    { nom: "Normal", texte: "Sans problème visible ; dans les valeurs attendues.", type: "Général", specialite: "Général", anglais: "Normal (N)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=normal" },
    { nom: "Azote", texte: "Gaz qui forme la plus grande partie de l'air.", type: "Labos", specialite: "Général", anglais: "Nitrogen (N)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=azote" },
    { nom: "Newton", texte: "Unité de force.", type: "Général", specialite: "Général", anglais: "Newton (N)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/newton/54493" }
  ] },
  { abr: "NA", aussi: ["N.A."], sens: [
    { nom: "Non Améliorable", texte: "Vision qui ne s'améliore pas, même avec des lunettes.", type: "Examen", specialite: "Ophtalmologie", anglais: "No Improvement (NI)", verifie: true }
  ] },
  { abr: "Na", sens: [
    { nom: "Sodium", texte: "Sel minéral du sang, qui règle l'eau dans le corps.", type: "Labos", specialite: "Néphrologie", anglais: "Sodium (Na)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sodium" }
  ] },
  { abr: "NaCl", sens: [
    { nom: "Chlorure de Sodium", texte: "Le sel de table. Sert aussi à préparer des solutés.", type: "Médication", specialite: "Général", anglais: "Sodium Chloride (NaCl)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=chlorure%20de%20sodium" }
  ] },
  { abr: "NaHCO3", sens: [
    { nom: "Bicarbonate de Sodium", texte: "Produit qui corrige un sang trop acide.", type: "Médication", specialite: "Néphrologie", anglais: "Sodium Bicarbonate", verifie: true }
  ] },
  { abr: "NASH", aussi: ["Nash"], sens: [
    { nom: "Stéatose Hépatique Non Alcoolique avec Inflammation", texte: "Trop de gras dans le foie, avec inflammation, sans lien avec l'alcool. Elle peut mener à la cirrhose.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Nonalcoholic Steatohepatitis (NASH)", appelee: "stéatohépatite non alcoolique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=h%C3%A9patite%20st%C3%A9atosique%20non%20alcoolique" }
  ] },
  { abr: "NAV", aussi: ["N.A.V."], sens: [
    { nom: "Nœud AtrioVentriculaire", texte: "Relais électrique du cœur, entre les oreillettes et les ventricules.", type: "Anatomie", specialite: "Cardiologie", anglais: "Atrioventricular Node (AV Node)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noeud%20atrioventriculaire" }
  ] },
  { abr: "NB", aussi: ["N.B."], sens: [
    { nom: "Nota Bene", texte: "Expression latine : « notez bien ».", type: "Général", specialite: "Général", anglais: "Note Well", verifie: true }
  ] },
  { abr: "Nbre", aussi: ["nbre"], sens: [
    { nom: "Nombre", texte: "Quantité.", type: "Général", specialite: "Général", anglais: "Number", verifie: true }
  ] },
  { abr: "NC", aussi: ["N.C."], sens: [
    { nom: "Nerf Crânien", texte: "Un des 12 nerfs qui partent du cerveau, par exemple pour la vue ou le visage.", type: "Anatomie", specialite: "Neurologie", anglais: "Cranial Nerve (CN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nerf%20cr%C3%A2nien" }
  ] },
  { abr: "NCA", aussi: ["N.C.A."], sens: [
    { nom: "Numération, Culture et Antibiogramme", texte: "Analyse qui compte les bactéries, les identifie et trouve l'antibiotique efficace.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Count, Culture and Sensitivity", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antibiogramme" }
  ] },
  { abr: "neb.", aussi: ["nébul."], sens: [
    { nom: "Nébuliseur", texte: "Appareil qui transforme un médicament liquide en fine vapeur à respirer.", type: "Médication", specialite: "Pneumologie", anglais: "Nebulizer", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9buliseur" }
  ] },
  { abr: "Nég.", aussi: ["Ø"], sens: [
    { nom: "Négatif", texte: "Absence de ce que l'on cherchait.", type: "Général", specialite: "Général", anglais: "Negative", appele: "absence de", verifie: true }
  ] },
  { abr: "NE", aussi: ["N/E"], sens: [
    { nom: "Non Évalué", texte: "Qui n'a pas été vérifié pendant l'examen.", type: "Général", specialite: "Général", anglais: "Not Assessed", verifie: true }
  ] },
  { abr: "néo.", aussi: ["néopl."], sens: [
    { nom: "Néoplasie", texte: "Tumeur ; dans les dossiers, le mot veut souvent dire « cancer ».", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Neoplasm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9oplasie" }
  ] },
  { abr: "néphro.", aussi: ["néphrol."], sens: [
    { nom: "Néphrologie", texte: "Spécialité des maladies des reins.", type: "Général", specialite: "Néphrologie", anglais: "Nephrology", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9phrologie" }
  ] },
  { abr: "N et V", aussi: ["N. et V.", "N+V"], sens: [
    { nom: "Nausées et Vomissements", texte: "Envie de vomir et vomissements.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Nausea and Vomiting (N/V)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=naus%C3%A9e" }
  ] },
  { abr: "neuro.", aussi: ["neurol."], sens: [
    { nom: "Neurologie", texte: "Spécialité du cerveau, de la moelle épinière et des nerfs.", type: "Général", specialite: "Neurologie", anglais: "Neurology", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/neurologie/54393" }
  ] },
  { abr: "neutro", sens: [
    { nom: "Neutrophile", texte: "Globule blanc le plus fréquent, qui combat surtout les bactéries.", type: "Labos", specialite: "Hémato-Onco", anglais: "Neutrophil", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polynucl%C3%A9aire%20neutrophile" }
  ] },
  { abr: "nf", aussi: ["Nf", "n."], sens: [
    { nom: "Nerf", texte: "Câble du corps qui transporte les messages entre le cerveau et les organes.", type: "Anatomie", specialite: "Neurologie", anglais: "Nerve", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nerf" }
  ] },
  { abr: "NG", aussi: ["N/G"], sens: [
    { nom: "NasoGastrique", texte: "Du nez jusqu'à l'estomac. Se dit surtout d'un tube.", type: "Intervention", specialite: "Gastrologie", anglais: "Nasogastric (NG)", verifie: true }
  ] },
  { abr: "ng", sens: [
    { nom: "NanoGramme", texte: "Unité de poids : un milliardième de gramme.", type: "Labos", specialite: "Général", anglais: "Nanogram (ng)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/gramme/37810" }
  ] },
  { abr: "NGC", aussi: ["N.G.C."], sens: [
    { nom: "Noyaux Gris Centraux", texte: "Parties profondes du cerveau, qui aident à contrôler les mouvements.", type: "Anatomie", specialite: "Neurologie", anglais: "Basal Ganglia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noyaux%20gris%20centraux" }
  ] },
  { abr: "NGU", aussi: ["N.G.U."], sens: [
    { nom: "Urétrite Non Gonococcique", texte: "Infection du canal de l'urine, causée par une autre bactérie que celle de la gonorrhée.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Nongonococcal Urethritis (NGU)", appelee: "NSU", verifie: true }
  ] },
  { abr: "Ni", sens: [
    { nom: "Nickel", texte: "Métal qui cause souvent des allergies de la peau.", type: "Labos", specialite: "Dermatologie", anglais: "Nickel (Ni)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nickel" }
  ] },
  { abr: "NIBP", aussi: ["N.I.B.P."], sens: [
    { nom: "Pression Artérielle Non Invasive", texte: "Pression mesurée avec un brassard, sans piqûre.", type: "Examen", specialite: "Cardiologie", anglais: "Non-Invasive Blood Pressure (NIBP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle" }
  ] },
  { abr: "NIDA", aussi: ["N.I.D.A."], sens: [
    { nom: "Naso-Iliaque Droite Antérieure", texte: "Position du bébé à l'accouchement : il se présente par le front, le nez vers l'avant et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Anterior Brow Presentation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "NIDP", aussi: ["N.I.D.P."], sens: [
    { nom: "Naso-Iliaque Droite Postérieure", texte: "Position du bébé à l'accouchement : il se présente par le front, le nez vers l'arrière et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Posterior Brow Presentation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "NIDT", aussi: ["N.I.D.T."], sens: [
    { nom: "Naso-Iliaque Droite Transverse", texte: "Position du bébé à l'accouchement : il se présente par le front, le nez vers le côté droit de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Transverse Brow Presentation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "NIGA", aussi: ["N.I.G.A."], sens: [
    { nom: "Naso-Iliaque Gauche Antérieure", texte: "Position du bébé à l'accouchement : il se présente par le front, le nez vers l'avant et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Anterior Brow Presentation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "NIGP", aussi: ["N.I.G.P."], sens: [
    { nom: "Naso-Iliaque Gauche Postérieure", texte: "Position du bébé à l'accouchement : il se présente par le front, le nez vers l'arrière et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Posterior Brow Presentation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "NIGT", aussi: ["N.I.G.T."], sens: [
    { nom: "Naso-Iliaque Gauche Transverse", texte: "Position du bébé à l'accouchement : il se présente par le front, le nez vers le côté gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Transverse Brow Presentation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20front" }
  ] },
  { abr: "nil", sens: [
    { nom: "Aucun", texte: "Rien du tout.", type: "Général", specialite: "Général", anglais: "Nil", verifie: true }
  ] },
  { abr: "NIM", sens: [
    { nom: "Niveau d'Intervention Médicale", texte: "But des soins, choisi avec la personne : prolonger la vie ou surtout assurer le confort.", type: "Administratif", specialite: "Général", anglais: "Goals of Care (GOC)", appele: "niveau de soins", verifie: true }
  ] },
  { abr: "Nitro", aussi: ["nitro"], sens: [
    { nom: "Nitroglycérine", texte: "Médicament sous la langue, qui soulage une douleur au cœur.", type: "Médication", specialite: "Cardiologie", anglais: "Nitroglycerin (NTG)", appelee: "NTG", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trinitrine" }
  ] },
  { abr: "NK", aussi: ["N.K."], sens: [
    { nom: "NeuroKinine", texte: "Messager du système nerveux, qui joue un rôle dans la douleur et les vomissements.", type: "Labos", specialite: "Neurologie", anglais: "Neurokinin (NK)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neurokinine" },
    { nom: "Cellule Tueuse Naturelle", texte: "Globule blanc qui détruit les cellules infectées ou cancéreuses.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Natural Killer Cell (NK)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cellule%20tueuse%20naturelle" }
  ] },
  { abr: "NLP", aussi: ["N.L.P."], sens: [
    { nom: "NeuroLePtique", texte: "Médicament contre les psychoses, comme la schizophrénie.", type: "Médication", specialite: "Psychiatrie", anglais: "Antipsychotic", appele: "antipsychotique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neuroleptique" }
  ] },
  { abr: "nm", aussi: ["NM"], sens: [
    { nom: "NanoMètre", texte: "Unité de longueur : un milliardième de mètre.", type: "Général", specialite: "Général", anglais: "Nanometre (nm)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/m%c3%a8tre/51012" }
  ] },
  { abr: "NMDA", aussi: ["N.M.D.A."], sens: [
    { nom: "N-Méthyl-D-Aspartate", texte: "Substance qui agit sur des récepteurs du cerveau, importants pour la mémoire.", type: "Labos", specialite: "Neurologie", anglais: "N-Methyl-D-Aspartate (NMDA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=NMDA" }
  ] },
  { abr: "NMR", aussi: ["N.M.R."], sens: [
    { nom: "Résonance Magnétique Nucléaire", texte: "Ancien nom de l'IRM, un examen fait avec un gros aimant.", type: "Examen", specialite: "Général", anglais: "Nuclear Magnetic Resonance (NMR)", appelee: "IRM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9sonance%20magn%C3%A9tique%20nucl%C3%A9aire" }
  ] },
  { abr: "NN", aussi: ["N.N.", "n.-n."], sens: [
    { nom: "Nouveau-Né", texte: "Bébé de moins de 28 jours.", type: "Général", specialite: "Pédiatrie", anglais: "Newborn (NB)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/nouveau-n%c3%a9/55122" }
  ] },
  { abr: "NNAT", aussi: ["N.N.A.T."], sens: [
    { nom: "Nouveau-Né À Terme", texte: "Bébé né au bon moment, entre 37 et 42 semaines.", type: "Général", specialite: "Pédiatrie", anglais: "Full-Term Newborn", verifie: true }
  ] },
  { abr: "NO", sens: [
    { nom: "Nerf Optique", texte: "Nerf qui transmet les images de l'œil au cerveau.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Optic Nerve (ON)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nerf%20optique" }
  ] },
  { abr: "No", aussi: ["n°"], sens: [
    { nom: "Numéro ou Nombre", texte: "Devant un chiffre, veut dire « numéro ». Se dit aussi d'une quantité.", type: "Général", specialite: "Général", anglais: "Number (No.)", verifie: true }
  ] },
  { abr: "noct.", sens: [
    { nom: "Nocturne", texte: "Qui arrive la nuit.", type: "Général", specialite: "Général", anglais: "Nocturnal", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/nocturne/54750" }
  ] },
  { abr: "Non rep.", sens: [
    { nom: "Non Répétable", texte: "La pharmacie ne peut pas renouveler l'ordonnance.", type: "Médication", specialite: "Général", anglais: "No Repeats", appele: "ne pas répéter", verifie: true }
  ] },
  { abr: "Norc.", aussi: ["NORC."], sens: [
    { nom: "Norcuron", texte: "Marque de vécuronium, un médicament qui détend les muscles pendant une opération.", type: "Médication", specialite: "Anesthésie", anglais: "Norcuron (Vecuronium)", appele: "vécuronium", verifie: true }
  ] },
  { abr: "NPH", aussi: ["N.P.H."], sens: [
    { nom: "Insuline NPH", texte: "Insuline d'action intermédiaire, qui agit pendant une demi-journée environ.", type: "Médication", specialite: "Endocrinologie", anglais: "Neutral Protamine Hagedorn (NPH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=insuline" }
  ] },
  { abr: "NPN", sens: [
    { nom: "Azote Non Protéique", texte: "Déchets du sang, comme l'urée, qui augmentent quand les reins filtrent mal.", type: "Labos", specialite: "Néphrologie", anglais: "Non-Protein Nitrogen (NPN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=azote%20non%20prot%C3%A9ique" }
  ] },
  { abr: "NPO", aussi: ["N.P.O."], sens: [
    { nom: "Rien par la Bouche", texte: "Du latin « nil per os ». La personne ne doit ni manger ni boire.", type: "Général", specialite: "Général", anglais: "Nothing by Mouth (NPO)", appele: "à jeun", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=je%C3%BBne" }
  ] },
  { abr: "NPT", sens: [
    { nom: "Nutrition Parentérale Totale", texte: "Toute l'alimentation est donnée dans une veine, sans passer par l'estomac.", type: "Intervention", specialite: "Med Interne", anglais: "Total Parenteral Nutrition (TPN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nutrition%20parent%C3%A9rale" }
  ] },
  { abr: "NR", aussi: ["N.R."], sens: [
    { nom: "Ne Pas Répéter", texte: "La pharmacie ne peut pas renouveler l'ordonnance.", type: "Médication", specialite: "Général", anglais: "No Repeats", appele: "non renouvelable", verifie: true }
  ] },
  { abr: "NS", aussi: ["N.S."], sens: [
    { nom: "Normal Salin", texte: "Eau salée à 0,9 %, donnée dans une veine ou pour nettoyer une plaie.", type: "Médication", specialite: "Général", anglais: "Normal Saline (NS)", appele: "chlorure de sodium 0,9 %", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=solut%C3%A9%20physiologique" },
    { nom: "Nœud Sinusal", texte: "Petite zone du cœur qui donne le rythme des battements.", type: "Anatomie", specialite: "Cardiologie", anglais: "Sinoatrial Node (SA Node)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noeud%20sinusal" },
    { nom: "Niveau de Soins", texte: "But des soins, choisi avec la personne : prolonger la vie ou surtout assurer le confort.", type: "Administratif", specialite: "Général", anglais: "Goals of Care (GOC)", appele: "NIM", verifie: true }
  ] },
  { abr: "NSA", sens: [
    { nom: "Niveau de Soins Alternatif", texte: "Personne qui n'a plus besoin de l'hôpital, mais qui attend une place ailleurs.", type: "Administratif", specialite: "Gériatrie", anglais: "Alternate Level of Care (ALC)", verifie: true }
  ] },
  { abr: "NST", sens: [
    { nom: "Test Sans Stress", texte: "Examen en fin de grossesse : on écoute le cœur du bébé pour savoir s'il va bien.", type: "Examen", specialite: "Gynécologie", anglais: "Non-Stress Test (NST)", verifie: true }
  ] },
  { abr: "NSTEMI", sens: [
    { nom: "Infarctus Sans Élévation du Segment ST", texte: "Crise cardiaque où une artère du cœur est souvent bouchée en partie seulement.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Non-ST-Elevation Myocardial Infarction (NSTEMI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infarctus%20du%20myocarde" }
  ] },
  { abr: "NSU", aussi: ["N.S.U."], sens: [
    { nom: "Urétrite Non Spécifique", texte: "Infection du canal de l'urine, dont le microbe n'est pas précisé.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Nonspecific Urethritis (NSU)", appelee: "NGU", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ur%c3%a9trite/80699" }
  ] },
  { abr: "NTA", aussi: ["N.T.A."], sens: [
    { nom: "Nécrose Tubulaire Aiguë", texte: "Les petits tubes des reins sont abîmés, et les reins filtrent mal.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Acute Tubular Necrosis (ATN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9crose%20tubulaire%20aig%C3%BCe" }
  ] },
  { abr: "NTG", aussi: ["N.T.G."], sens: [
    { nom: "NiTroGlycérine", texte: "Médicament sous la langue, qui soulage une douleur au cœur.", type: "Médication", specialite: "Cardiologie", anglais: "Nitroglycerin (NTG)", appelee: "nitro", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trinitrine" }
  ] },
  { abr: "num.", sens: [
    { nom: "Numération", texte: "Compter les cellules du sang.", type: "Labos", specialite: "Hémato-Onco", anglais: "Blood Count", verifie: true }
  ] },
  { abr: "num. plaq.", sens: [
    { nom: "Numération des Plaquettes", texte: "Compter les plaquettes, qui aident le sang à coaguler.", type: "Labos", specialite: "Hémato-Onco", anglais: "Platelet Count", verifie: true }
  ] },

  /* ----- Les mots de la lettre N : des termes qui ne sont pas des abréviations ----- */

  { abr: "Narcolepsie", sens: [
    { nom: "Maladie du Sommeil", texte: "La personne s'endort soudainement pendant la journée.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=narcolepsie" }
  ] },
  { abr: "Narcose à l'azote", sens: [
    { nom: "« Ivresse » du Plongeur", texte: "Causée par l'azote respiré sous pression.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=narcose" }
  ] },
  { abr: "Narcotique", sens: [
    { nom: "Médicament Puissant Contre la Douleur", texte: "Par exemple, la morphine. Peut causer une dépendance.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=narcotique" }
  ] },
  { abr: "Nasal", sens: [
    { nom: "Qui Concerne le Nez", type: "Anatomie", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nasal" }
  ] },
  { abr: "Naso-", aussi: ["Nas-"], sens: [
    { nom: "Nez", texte: "Exemple : nasogastrique, du nez jusqu'à l'estomac.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Nausée", sens: [
    { nom: "Envie de Vomir", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=naus%C3%A9e" }
  ] },
  { abr: "Nébuliseur", sens: [
    { nom: "Appareil Pour Respirer un Médicament Liquide", texte: "Transforme le liquide en fine vapeur.", type: "Médication", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9buliseur" }
  ] },
  { abr: "Nécro-", sens: [
    { nom: "Mort", texte: "Exemple : nécrose, mort d'un tissu du corps.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Néonatal", sens: [
    { nom: "Qui Concerne le Nouveau-Né", type: "Général", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9onatal" }
  ] },
  { abr: "Néphro-", aussi: ["Néphr-"], sens: [
    { nom: "Rein", texte: "Exemple : néphrite, inflammation du rein.", type: "Anatomie", specialite: "Néphrologie", verifie: true }
  ] },
  { abr: "Neuro-", aussi: ["Neur-", "Nerv-", "Névr-", "Névro-"], sens: [
    { nom: "Nerf", texte: "Exemple : névralgie, douleur le long d'un nerf.", type: "Anatomie", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Neurinome", aussi: ["Schwannome"], sens: [
    { nom: "Tumeur de l'Enveloppe d'un Nerf", texte: "Le plus souvent bénigne.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=schwannome" }
  ] },
  { abr: "Neurochirurgien", sens: [
    { nom: "Médecin qui Opère le Cerveau et les Nerfs", texte: "Opère aussi la moelle épinière.", type: "Général", specialite: "Neurochirurgie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/neurochirurgie/54375" }
  ] },
  { abr: "Neurocytome", sens: [
    { nom: "Tumeur Rare du Cerveau", texte: "Le plus souvent lente, chez le jeune adulte.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neurocytome" }
  ] },
  { abr: "Neurofibrome", sens: [
    { nom: "Tumeur Bénigne et Lente d'un Nerf", texte: "Quand il y en a plusieurs, il peut s'agir d'une maladie héréditaire.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neurofibrome" }
  ] },
  { abr: "Neurologique", sens: [
    { nom: "Qui Concerne le Cerveau et les Nerfs", texte: "Se dit aussi de la moelle épinière.", type: "Général", specialite: "Neurologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/neurologique/54394" }
  ] },
  { abr: "Neuropathie", sens: [
    { nom: "Maladie des Nerfs", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neuropathie" }
  ] },
  { abr: "Neuropathie périphérique", sens: [
    { nom: "Maladie des Nerfs des Bras ou des Jambes", texte: "Cause de l'engourdissement, des picotements et de la douleur.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neuropathie%20p%C3%A9riph%C3%A9rique" }
  ] },
  { abr: "Neurostimulateur", sens: [
    { nom: "Petit Appareil à Pile Placé Sous la Peau", texte: "Envoie une faible stimulation électrique aux nerfs ou au cerveau.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neurostimulation" }
  ] },
  { abr: "Neutropénie", sens: [
    { nom: "Pas Assez de Neutrophiles", texte: "Les neutrophiles sont un type de globules blancs. Le risque d'infection augmente.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neutrop%C3%A9nie" }
  ] },
  { abr: "Névrite", sens: [
    { nom: "Inflammation d'un Nerf", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9vrite" }
  ] },
  { abr: "Nidation", sens: [
    { nom: "Œuf Fécondé qui s'Accroche à l'Utérus", texte: "Arrive au début de la grossesse.", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nidation" }
  ] },
  { abr: "Nodule", sens: [
    { nom: "Petite Boule dans un Tissu ou un Organe", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nodule" }
  ] },
  { abr: "Nœud lymphatique", sens: [
    { nom: "Petite Glande qui Filtre les Microbes", texte: "On dit aussi « ganglion ».", type: "Anatomie", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noeud%20lymphatique" }
  ] },
  { abr: "Nœud lymphatique inguinal", sens: [
    { nom: "Ganglion Situé dans l'Aine", type: "Anatomie", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noeuds%20lymphatiques%20inguinaux" }
  ] },
  { abr: "Nosocomial", sens: [
    { nom: "Se Dit d'une Infection Attrapée à l'Hôpital", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nosocomial" }
  ] },
  { abr: "Nourrisson", sens: [
    { nom: "Bébé de 1 Mois à 2 Ans", type: "Général", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nourrisson" }
  ] },
  { abr: "Noyau sous-thalamique", sens: [
    { nom: "Petite Zone Profonde du Cerveau", texte: "Contrôle les mouvements. On peut y placer une électrode contre le Parkinson.", type: "Anatomie", specialite: "Neurochirurgie", verifie: true }
  ] },
  { abr: "Nullipare", sens: [
    { nom: "Femme qui n'A Jamais Accouché", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nullipare" }
  ] },
  { abr: "Numération formule sanguine", sens: [
    { nom: "Prise de Sang qui Compte les Cellules du Sang", texte: "Globules rouges, globules blancs et plaquettes.", type: "Labos", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Nystagmus", sens: [
    { nom: "Mouvements Involontaires et Répétés des Yeux", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=nystagmus" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-nécrose", sens: [
    { nom: "Mort d'une Cellule ou d'un Tissu", texte: "Exemple : ostéonécrose, la mort d'une partie d'un os.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=n%C3%A9crose" }
  ] },


  /* ===== 15 — LETTRE O ===== */

  { abr: "O", aussi: ["O.", "o"], sens: [
    { nom: "Ouest", texte: "Point cardinal.", type: "Général", specialite: "Général", anglais: "West (W)", verifie: true }
  ] },
  { abr: "O2", sens: [
    { nom: "Oxygène", texte: "Gaz de l'air dont le corps a besoin pour vivre.", type: "Labos", specialite: "Pneumologie", anglais: "Oxygen (O2)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oxyg%C3%A8ne" }
  ] },
  { abr: "O3", sens: [
    { nom: "Ozone", texte: "Gaz qui irrite les poumons quand l'air est pollué.", type: "Général", specialite: "Général", anglais: "Ozone (O3)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ozone" }
  ] },
  { abr: "OA", aussi: ["O.A."], sens: [
    { nom: "Occipito-Antérieur", texte: "Position la plus fréquente du bébé à l'accouchement : tête en bas, visage vers le dos de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Occiput Anterior (OA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20sommet" },
    { nom: "OstéoArthrose", texte: "Usure du cartilage des articulations, qui cause douleur et raideur.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Osteoarthritis (OA)", appelee: "arthrose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=arthrose" }
  ] },
  { abr: "OAD", aussi: ["O.A.D."], sens: [
    { nom: "Oblique Antérieur Droit", texte: "Position pour une radiographie : le corps est tourné, le côté droit à l'avant contre l'appareil.", type: "Examen", specialite: "Général", anglais: "Right Anterior Oblique (RAO)", verifie: true }
  ] },
  { abr: "OAG", aussi: ["O.A.G."], sens: [
    { nom: "Oblique Antérieur Gauche", texte: "Position pour une radiographie : le corps est tourné, le côté gauche à l'avant contre l'appareil.", type: "Examen", specialite: "Général", anglais: "Left Anterior Oblique (LAO)", verifie: true }
  ] },
  { abr: "OAP", aussi: ["O.A.P."], sens: [
    { nom: "Œdème Aigu du Poumon", texte: "Les poumons se remplissent soudainement de liquide, souvent à cause du cœur. C'est une urgence.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Acute Pulmonary Edema (APE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oed%C3%A8me%20aigu%20du%20poumon" }
  ] },
  { abr: "OAPD", aussi: ["O.A.P.D."], sens: [
    { nom: "Oblique Antéro-Postérieur Droit", texte: "Position pour une radiographie : le corps est tourné, et les rayons passent de l'avant vers l'arrière.", type: "Examen", specialite: "Général", anglais: "Right Anteroposterior Oblique", verifie: true }
  ] },
  { abr: "OAPG", aussi: ["O.A.P.G."], sens: [
    { nom: "Oblique Antéro-Postérieur Gauche", texte: "Position pour une radiographie : le corps est tourné, et les rayons passent de l'avant vers l'arrière.", type: "Examen", specialite: "Général", anglais: "Left Anteroposterior Oblique", verifie: true }
  ] },
  { abr: "Observation", sens: [
    { nom: "Observation", texte: "Personne couchée dans un lit réservé de l'unité externe, pour la journée.", type: "Administratif", specialite: "Général", anglais: "Observation", verifie: true }
  ] },
  { abr: "Obst.", sens: [
    { nom: "Obstétrique", texte: "Spécialité de la grossesse et de l'accouchement.", type: "Général", specialite: "Gynécologie", anglais: "Obstetrics (OB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=obst%C3%A9trique" }
  ] },
  { abr: "OC", sens: [
    { nom: "Ordonnance Collective", texte: "Règle écrite qui permet à un soignant d'agir sans ordonnance pour chaque personne.", type: "Administratif", specialite: "Général", anglais: "Collective Prescription", verifie: true }
  ] },
  { abr: "OCP", sens: [
    { nom: "Opacification Capsulaire Postérieure", texte: "La vision redevient floue après une opération de la cataracte. Un laser peut la corriger.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Posterior Capsule Opacification (PCO)", appelee: "cataracte secondaire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cataracte%20secondaire" }
  ] },
  { abr: "OD", aussi: ["O.D.", "o.d."], sens: [
    { nom: "Œil Droit", texte: "Du latin « oculus dexter ». Œil du côté droit.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Right Eye (OD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oeil" },
    { nom: "Oreillette Droite", texte: "Cavité du cœur qui reçoit le sang venant du corps.", type: "Anatomie", specialite: "Cardiologie", anglais: "Right Atrium (RA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=atrium%20droit" }
  ] },
  { abr: "ODD", sens: [
    { nom: "Outil de Détection de la Détresse", texte: "Court questionnaire qui repère la détresse des personnes atteintes de cancer.", type: "Examen", specialite: "Hémato-Onco", anglais: "Distress Screening Tool", verifie: true }
  ] },
  { abr: "OGD", aussi: ["O.G.D."], sens: [
    { nom: "ŒsoGastroDuodénoscopie", texte: "Examen de l'œsophage, de l'estomac et du début de l'intestin avec une petite caméra.", type: "Examen", specialite: "Gastrologie", anglais: "Esophagogastroduodenoscopy (EGD)", appelee: "gastroscopie", verifie: true }
  ] },
  { abr: "OIDA", aussi: ["O.I.D.A."], sens: [
    { nom: "Occipito-Iliaque Droite Antérieure", texte: "Position du bébé à l'accouchement : tête en bas, l'arrière de la tête vers l'avant et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Occiput Anterior (ROA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20sommet" }
  ] },
  { abr: "OIDP", aussi: ["O.I.D.P."], sens: [
    { nom: "Occipito-Iliaque Droite Postérieure", texte: "Position du bébé à l'accouchement : tête en bas, l'arrière de la tête vers l'arrière et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Occiput Posterior (ROP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20sommet" }
  ] },
  { abr: "OIGA", aussi: ["O.I.G.A."], sens: [
    { nom: "Occipito-Iliaque Gauche Antérieure", texte: "Position du bébé à l'accouchement : tête en bas, l'arrière de la tête vers l'avant et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Occiput Anterior (LOA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20sommet" }
  ] },
  { abr: "OIGP", aussi: ["O.I.G.P."], sens: [
    { nom: "Occipito-Iliaque Gauche Postérieure", texte: "Position du bébé à l'accouchement : tête en bas, l'arrière de la tête vers l'arrière et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Occiput Posterior (LOP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20sommet" }
  ] },
  { abr: "OIGT", aussi: ["O.I.G.T."], sens: [
    { nom: "Occipito-Iliaque Gauche Transverse", texte: "Position du bébé à l'accouchement : tête en bas, l'arrière de la tête vers le côté gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Occiput Transverse (LOT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20sommet" }
  ] },
  { abr: "OIIAQ", sens: [
    { nom: "Ordre des Infirmières et Infirmiers Auxiliaires du Québec", texte: "Organisme qui encadre le travail des infirmières et infirmiers auxiliaires, pour protéger le public.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "OIIQ", sens: [
    { nom: "Ordre des Infirmières et Infirmiers du Québec", texte: "Organisme qui encadre le travail des infirmières et infirmiers, pour protéger le public.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "OIN", sens: [
    { nom: "Ophtalmoplégie InterNucléaire", texte: "Les deux yeux ne bougent pas bien ensemble sur le côté. Peut être un signe de sclérose en plaques ou d'AVC.", type: "Diagnostic", specialite: "Neurologie", anglais: "Internuclear Ophthalmoplegia (INO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ophtalmopl%C3%A9gie%20internucl%C3%A9aire" }
  ] },
  { abr: "OIS", aussi: ["O.I.S."], sens: [
    { nom: "Ordonnance Individuelle Standardisée", texte: "Ordonnance déjà écrite d'avance, que le médecin remplit pour une personne.", type: "Administratif", specialite: "Général", anglais: "Standardized Order Set", verifie: true }
  ] },
  { abr: "OL", aussi: ["o.l."], sens: [
    { nom: "Œil Gauche", texte: "Du latin « oculus laevus ». Œil du côté gauche.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Left Eye (OS)", appele: "OS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oeil" }
  ] },
  { abr: "OMA", sens: [
    { nom: "Otite Moyenne Aiguë", texte: "Infection derrière le tympan, avec douleur et souvent de la fièvre, surtout chez l'enfant.", type: "Diagnostic", specialite: "ORL", anglais: "Acute Otitis Media (AOM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=otite%20moyenne%20aig%C3%BCe" }
  ] },
  { abr: "OMI", aussi: ["O.M.I."], sens: [
    { nom: "Œdème des Membres Inférieurs", texte: "Jambes enflées par un surplus de liquide.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Lower Extremity Edema", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oed%C3%A8me" }
  ] },
  { abr: "OMS", aussi: ["O.M.S."], sens: [
    { nom: "Organisation Mondiale de la Santé", texte: "Organisme international qui s'occupe de la santé dans le monde.", type: "Administratif", specialite: "Général", anglais: "World Health Organization (WHO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Organisation%20mondiale%20de%20la%20sant%C3%A9" }
  ] },
  { abr: "ong.", aussi: ["Ong"], sens: [
    { nom: "Onguent", texte: "Crème grasse à appliquer sur la peau.", type: "Médication", specialite: "Dermatologie", anglais: "Ointment", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=onguent" }
  ] },
  { abr: "op.", aussi: ["OP"], sens: [
    { nom: "Opération", texte: "Intervention faite par un chirurgien.", type: "Intervention", specialite: "Général", anglais: "Surgery", verifie: true }
  ] },
  { abr: "OPAD", aussi: ["O.P.A.D."], sens: [
    { nom: "Oblique Postéro-Antérieur Droit", texte: "Position pour une radiographie : le corps est tourné, et les rayons passent de l'arrière vers l'avant.", type: "Examen", specialite: "Général", anglais: "Right Posteroanterior Oblique", verifie: true }
  ] },
  { abr: "OPAG", aussi: ["O.P.A.G."], sens: [
    { nom: "Oblique Postéro-Antérieur Gauche", texte: "Position pour une radiographie : le corps est tourné, et les rayons passent de l'arrière vers l'avant.", type: "Examen", specialite: "Général", anglais: "Left Posteroanterior Oblique", verifie: true }
  ] },
  { abr: "OPD", aussi: ["O.P.D."], sens: [
    { nom: "Oblique Postérieur Droit", texte: "Position pour une radiographie : le corps est tourné, le côté droit à l'arrière contre l'appareil.", type: "Examen", specialite: "Général", anglais: "Right Posterior Oblique (RPO)", verifie: true }
  ] },
  { abr: "OPG", aussi: ["O.P.G."], sens: [
    { nom: "Oblique Postérieur Gauche", texte: "Position pour une radiographie : le corps est tourné, le côté gauche à l'arrière contre l'appareil.", type: "Examen", specialite: "Général", anglais: "Left Posterior Oblique (LPO)", verifie: true }
  ] },
  { abr: "opht.", aussi: ["ophtalmo."], sens: [
    { nom: "Ophtalmologie", texte: "Spécialité des maladies des yeux.", type: "Général", specialite: "Ophtalmologie", anglais: "Ophthalmology", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ophtalmologie" }
  ] },
  { abr: "ORL", aussi: ["O.R.L."], sens: [
    { nom: "Oto-Rhino-Laryngologie", texte: "Spécialité des oreilles, du nez et de la gorge.", type: "Général", specialite: "ORL", anglais: "Ear, Nose and Throat (ENT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=otorhinolaryngologie" }
  ] },
  { abr: "ORLO", aussi: ["O.R.L.O."], sens: [
    { nom: "Oto-Rhino-Laryngologie et Ophtalmologie", texte: "Spécialités des oreilles, du nez, de la gorge et des yeux.", type: "Général", specialite: "ORL", anglais: "Eye, Ear, Nose and Throat (EENT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=otorhinolaryngologie" }
  ] },
  { abr: "Orthoph.", sens: [
    { nom: "Orthophonie", texte: "Soins de la parole, du langage et de la façon d'avaler.", type: "Général", specialite: "ORL", anglais: "Speech-Language Pathology (SLP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=orthophonie" }
  ] },
  { abr: "Orthopt.", sens: [
    { nom: "Orthoptique", texte: "Évaluation et exercices pour les yeux qui ne travaillent pas bien ensemble.", type: "Général", specialite: "Ophtalmologie", anglais: "Orthoptics", appelee: "orthoptie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=orthoptie" }
  ] },
  { abr: "Orth.", aussi: ["Ortho."], sens: [
    { nom: "Orthopédie", texte: "Spécialité des os, des articulations et des muscles.", type: "Général", specialite: "Orthopédie", anglais: "Orthopedics", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=orthop%C3%A9die" }
  ] },
  { abr: "OS", aussi: ["O.S.", "o.s."], sens: [
    { nom: "Œil Gauche", texte: "Du latin « oculus sinister ». Œil du côté gauche.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Left Eye (OS)", appele: "OL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oeil" }
  ] },
  { abr: "OT", aussi: ["O.T."], sens: [
    { nom: "OcyTocine", texte: "Hormone qui cause les contractions de l'accouchement et fait sortir le lait.", type: "Médication", specialite: "Gynécologie", anglais: "Oxytocin (OT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ocytocine" }
  ] },
  { abr: "OU", aussi: ["O.U.", "o.u."], sens: [
    { nom: "Les Deux Yeux", texte: "Du latin « oculus uterque ». Dans chaque œil.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Both Eyes (OU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oeil" }
  ] },
  { abr: "OV", aussi: ["O.V."], sens: [
    { nom: "Ordre Verbal", texte: "Ordonnance donnée de vive voix, puis écrite au dossier.", type: "Administratif", specialite: "Général", anglais: "Verbal Order (VO)", verifie: true }
  ] },
  { abr: "O-VEN", sens: [
    { nom: "Obinutuzumab et Vénétoclax", texte: "Deux médicaments donnés ensemble, surtout contre la leucémie lymphoïde chronique.", type: "Médication", specialite: "Hémato-Onco", anglais: "Obinutuzumab and Venetoclax", verifie: true }
  ] },
  { abr: "OVRS", aussi: ["O.V.R.S."], sens: [
    { nom: "Obstruction des Voies Respiratoires Supérieures", texte: "Blocage du nez, de la gorge ou du larynx, qui gêne la respiration.", type: "Diagnostic", specialite: "ORL", anglais: "Upper Airway Obstruction (UAO)", verifie: true }
  ] },
  { abr: "OVT", aussi: ["O.V.T."], sens: [
    { nom: "Ordre Verbal Téléphonique", texte: "Ordonnance donnée au téléphone, puis écrite au dossier.", type: "Administratif", specialite: "Général", anglais: "Telephone Order (TO)", verifie: true }
  ] },
  { abr: "oz", sens: [
    { nom: "Once", texte: "Unité de poids (environ 28 grammes) ou de volume (environ 30 ml).", type: "Général", specialite: "Général", anglais: "Ounce (oz)", verifie: true }
  ] },

  /* ----- Les mots de la lettre O : des termes qui ne sont pas des abréviations ----- */

  { abr: "Obésité abdominale", sens: [
    { nom: "Surplus de Graisse au Ventre", texte: "Augmente le risque de diabète et de maladies du cœur.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ob%C3%A9sit%C3%A9%20andro%C3%AFde" }
  ] },
  { abr: "Observance", sens: [
    { nom: "Suivre son Traitement Comme Prescrit", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=observance" }
  ] },
  { abr: "Obstruction", sens: [
    { nom: "Blocage", texte: "Par exemple, d'un conduit du corps.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/obstruction/55451" }
  ] },
  { abr: "Occlusion", sens: [
    { nom: "Blocage d'un Conduit du Corps", texte: "Par exemple, l'intestin ou une artère.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/occlusion/55499" }
  ] },
  { abr: "Oculaire", sens: [
    { nom: "Qui Concerne l'Œil", type: "Anatomie", specialite: "Ophtalmologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/oculaire/55577" }
  ] },
  { abr: "Oculo-", sens: [
    { nom: "Œil", texte: "Exemple : oculaire, qui concerne l'œil.", type: "Anatomie", specialite: "Ophtalmologie", verifie: true }
  ] },
  { abr: "Odonto-", sens: [
    { nom: "Dent", texte: "Exemple : odontologie, étude des dents.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Odorat", sens: [
    { nom: "Sens qui Permet de Sentir les Odeurs", type: "Général", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=odorat" }
  ] },
  { abr: "Odynophagie", sens: [
    { nom: "Douleur en Avalant", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=odynophagie" }
  ] },
  { abr: "Œso-", aussi: ["Œsophago-"], sens: [
    { nom: "Œsophage", texte: "Le tube entre la gorge et l'estomac.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Œdème", sens: [
    { nom: "Enflure Causée par un Surplus de Liquide", texte: "Le liquide s'accumule dans les tissus, souvent aux jambes.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C5%93d%C3%A8me" }
  ] },
  { abr: "Œdème aigu du poumon", sens: [
    { nom: "Poumons qui se Remplissent Soudainement de Liquide", texte: "Souvent à cause du cœur. C'est une urgence.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C5%93d%C3%A8me%20aigu%20du%20poumon" }
  ] },
  { abr: "Œdème des membres inférieurs", sens: [
    { nom: "Jambes Enflées par un Surplus de Liquide", type: "Diagnostic", specialite: "Cardiologie", verifie: true }
  ] },
  { abr: "Œdème pulmonaire de haute altitude", sens: [
    { nom: "Liquide dans les Poumons Causé par l'Altitude", texte: "Arrive quand on monte trop vite en montagne. C'est une urgence : il faut redescendre.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C5%93d%C3%A8me%20pulmonaire" }
  ] },
  { abr: "Œsophage", sens: [
    { nom: "Tube Entre la Gorge et l'Estomac", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C5%93sophage" }
  ] },
  { abr: "Oligoamnios", sens: [
    { nom: "Pas Assez de Liquide Autour du Bébé", texte: "Se voit pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oligoamnios" }
  ] },
  { abr: "Oligodendrogliome", sens: [
    { nom: "Tumeur du Cerveau", texte: "Le plus souvent lente, formée à partir des cellules qui entourent les neurones.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oligodendrogliome" }
  ] },
  { abr: "Oligospermie", sens: [
    { nom: "Pas Assez de Spermatozoïdes dans le Sperme", type: "Labos", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oligospermie" }
  ] },
  { abr: "Omnipraticien", sens: [
    { nom: "Médecin de Famille", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9decin%20g%C3%A9n%C3%A9raliste" }
  ] },
  { abr: "Omo-", aussi: ["Om-"], sens: [
    { nom: "Épaule", texte: "Exemple : omoplate.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Onco-", sens: [
    { nom: "Tumeur", texte: "Exemple : oncologie, spécialité des cancers.", type: "Général", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Onych-", aussi: ["Ongul-"], sens: [
    { nom: "Ongle", texte: "Exemple : onychomycose, infection de l'ongle par un champignon.", type: "Anatomie", specialite: "Dermatologie", verifie: true }
  ] },
  { abr: "Ophtalm-", sens: [
    { nom: "Œil", texte: "Exemple : ophtalmologie, spécialité des yeux.", type: "Anatomie", specialite: "Ophtalmologie", verifie: true }
  ] },
  { abr: "Ophtalmoplégie", sens: [
    { nom: "Paralysie des Muscles qui Font Bouger l'Œil", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ophtalmopl%C3%A9gie" }
  ] },
  { abr: "Opioïdes", aussi: ["Opiacés"], sens: [
    { nom: "Médicaments Très Puissants Contre la Douleur", texte: "Par exemple, la morphine. Peuvent causer une dépendance.", type: "Médication", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=opio%C3%AFde" }
  ] },
  { abr: "Opisthotonos", sens: [
    { nom: "Contraction qui Courbe la Tête et le Dos Vers l'Arrière", texte: "Elle est très forte, et causée par exemple par le tétanos.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=opisthotonos" }
  ] },
  { abr: "Opto-", sens: [
    { nom: "Vision", texte: "Exemple : optométrie, examen de la vue.", type: "Général", specialite: "Ophtalmologie", verifie: true }
  ] },
  { abr: "Oral", sens: [
    { nom: "Par la Bouche", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oral" }
  ] },
  { abr: "Ordonnance", sens: [
    { nom: "Papier du Médecin Pour un Médicament ou un Soin", texte: "Peut aussi demander un examen. On dit aussi « prescription ».", type: "Administratif", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ordonnance" }
  ] },
  { abr: "Oreillons", sens: [
    { nom: "Maladie Contagieuse qui Fait Enfler les Joues", texte: "Causée par un virus. Il existe un vaccin.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oreillons" }
  ] },
  { abr: "Orgelet", sens: [
    { nom: "Petit Bouton au Bord de la Paupière", texte: "Il est rouge et douloureux.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=orgelet" }
  ] },
  { abr: "Ortho-", sens: [
    { nom: "Droit, Correct", texte: "Exemple : orthopédie, spécialité des os et des articulations.", type: "Général", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Orthopnée", sens: [
    { nom: "Difficulté à Respirer Quand On Est Couché", texte: "Soulagée en position assise.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=orthopn%C3%A9e" }
  ] },
  { abr: "Ostéo-", sens: [
    { nom: "Os", texte: "Exemple : ostéoporose, os fragiles.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Ostéochondrite", sens: [
    { nom: "Maladie de l'Os et du Cartilage d'une Articulation", texte: "Surtout chez les jeunes.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9ochondrite" }
  ] },
  { abr: "Ostéodensitométrie", sens: [
    { nom: "Examen qui Mesure la Solidité des Os", texte: "Sert à dépister l'ostéoporose.", type: "Examen", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9odensitom%C3%A9trie" }
  ] },
  { abr: "Ostéolyse", sens: [
    { nom: "Destruction d'un Os", texte: "Par exemple, par un cancer ou une infection.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9olyse" }
  ] },
  { abr: "Ostéonécrose", sens: [
    { nom: "Mort d'une Partie d'un Os", texte: "Arrive par manque de sang.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9on%C3%A9crose" }
  ] },
  { abr: "Ostéonécrose aseptique", sens: [
    { nom: "Mort d'une Partie d'un Os, Sans Infection", texte: "Arrive par manque de sang.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9on%C3%A9crose" }
  ] },
  { abr: "Ostéonécrose de la tête fémorale", sens: [
    { nom: "Mort du Haut de l'Os de la Cuisse", texte: "Arrive par manque de sang. Cause une douleur à la hanche.", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9on%C3%A9crose" }
  ] },
  { abr: "Ostéonécrose du maxillaire", sens: [
    { nom: "Os de la Mâchoire qui Meurt et Guérit Mal", texte: "Parfois à cause de certains médicaments pour les os.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9on%C3%A9crose" }
  ] },
  { abr: "Ostéopénie", sens: [
    { nom: "Os un Peu Moins Solides que la Normale", texte: "C'est l'étape avant l'ostéoporose.", type: "Diagnostic", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9op%C3%A9nie" }
  ] },
  { abr: "Ostéoporose", sens: [
    { nom: "Maladie qui Rend les Os Plus Fragiles", texte: "Ils se cassent facilement.", type: "Diagnostic", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9oporose" }
  ] },
  { abr: "Ostéosynthèse", sens: [
    { nom: "Opération qui Répare un Os Cassé", texte: "Avec des vis, des plaques ou des fils de métal.", type: "Intervention", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9osynth%C3%A8se" }
  ] },
  { abr: "Ostéotomie", sens: [
    { nom: "Opération où l'On Coupe un Os Pour le Redresser", type: "Intervention", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9otomie" }
  ] },
  { abr: "Otite", sens: [
    { nom: "Inflammation ou Infection de l'Oreille", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=otite" }
  ] },
  { abr: "Oto-", aussi: ["Ot-"], sens: [
    { nom: "Oreille", texte: "Exemple : otite, infection de l'oreille.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Ovario-", aussi: ["Ovar-"], sens: [
    { nom: "Ovaire", texte: "Exemple : ovariectomie, opération qui enlève un ovaire.", type: "Anatomie", specialite: "Gynécologie", verifie: true }
  ] },
  { abr: "Oxygénothérapie", sens: [
    { nom: "Traitement qui Donne de l'Oxygène", texte: "Aide la personne à respirer.", type: "Médication", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oxyg%C3%A9noth%C3%A9rapie" }
  ] },
  { abr: "Oxyurose", sens: [
    { nom: "Infection de l'Intestin par de Petits Vers", texte: "Fréquente chez l'enfant. Cause des démangeaisons à l'anus.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oxyurose" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-odynie", sens: [
    { nom: "Douleur", texte: "Exemple : coccygodynie, une douleur au coccyx.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-ome", sens: [
    { nom: "Tumeur, Bénigne ou Cancéreuse", texte: "Exemple : lipome, une boule de gras sous la peau.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-ose", sens: [
    { nom: "Maladie qui Dure, ou qui Use un Tissu Sans Inflammation", texte: "Exemple : arthrose, l'usure d'une articulation (à ne pas confondre avec l'arthrite).", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 16 — LETTRE P ===== */

  { abr: "P", aussi: ["P."], sens: [
    { nom: "Pression", texte: "Force exercée par un liquide ou un gaz, par exemple le sang dans les artères.", type: "Général", specialite: "Général", anglais: "Pressure (P)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression" }
  ] },
  { abr: "P+", aussi: ["P"], sens: [
    { nom: "Phosphore", texte: "Sel minéral important pour les os et l'énergie du corps.", type: "Labos", specialite: "Néphrologie", anglais: "Phosphorus (P)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phosphore" }
  ] },
  { abr: "PA", aussi: ["P.A.", "Ph. Alc."], sens: [
    { nom: "Pression Artérielle", texte: "Pression du sang dans les artères.", type: "Examen", specialite: "Cardiologie", anglais: "Blood Pressure (BP)", appelee: "tension artérielle", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle" },
    { nom: "Radiographie Dentaire PériApicale", texte: "Petite radiographie qui montre une dent au complet, jusqu'à la racine.", type: "Examen", specialite: "ORL", anglais: "Periapical X-Ray (PA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9troalv%C3%A9olaire%20%28clich%C3%A9%29" },
    { nom: "Phosphatase Alcaline", texte: "Enzyme du foie et des os. Un taux élevé peut indiquer un problème de l'un ou de l'autre.", type: "Labos", specialite: "Gastrologie", anglais: "Alkaline Phosphatase (ALP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phosphatase%20alcaline" }
  ] },
  { abr: "PABF", aussi: ["P.A.B.F."], sens: [
    { nom: "Pontage AortoBiFémoral", texte: "Opération qui contourne des artères bouchées, entre le ventre et les deux cuisses.", type: "Intervention", specialite: "CCVT", anglais: "Aortobifemoral Bypass", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pontage%20art%C3%A9riel" }
  ] },
  { abr: "PAC", aussi: ["P.A.C."], sens: [
    { nom: "Pontage AortoCoronarien", texte: "Opération qui contourne une artère bouchée du cœur.", type: "Intervention", specialite: "Cardiologie", anglais: "Coronary Artery Bypass Graft (CABG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pontage%20coronarien" },
    { nom: "Pneumonie Acquise en Communauté", texte: "Infection des poumons attrapée en dehors de l'hôpital.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Community-Acquired Pneumonia (CAP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumonie%20communautaire" }
  ] },
  { abr: "PAE", sens: [
    { nom: "Programme d'Aide aux Employés", texte: "Service confidentiel de l'employeur, qui offre du soutien psychologique.", type: "Administratif", specialite: "Général", anglais: "Employee Assistance Program (EAP)", verifie: true }
  ] },
  { abr: "PAM", aussi: ["P.A.M."], sens: [
    { nom: "Pression Artérielle Moyenne", texte: "Pression moyenne du sang dans les artères pendant un battement du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Mean Arterial Pressure (MAP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle%20moyenne" }
  ] },
  { abr: "PAN", aussi: ["P.A.N."], sens: [
    { nom: "Radiographie Dentaire PANoramique", texte: "Radiographie qui montre toutes les dents et les deux mâchoires.", type: "Examen", specialite: "ORL", anglais: "Panoramic X-Ray (Panorex)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=panoramique%20dentaire" }
  ] },
  { abr: "PAP", aussi: ["P.A.P.", "Pap"], sens: [
    { nom: "Pression de l'Artère Pulmonaire", texte: "Pression du sang entre le cœur et les poumons.", type: "Examen", specialite: "Cardiologie", anglais: "Pulmonary Artery Pressure (PAP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle%20pulmonaire" },
    { nom: "Test Pap", texte: "Prélèvement du col de l'utérus, pour dépister le cancer.", type: "Examen", specialite: "Gynécologie", anglais: "Pap Test", appele: "cytologie du col", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=frottis%20cervicovaginal" }
  ] },
  { abr: "PAR", aussi: ["P.A.R."], sens: [
    { nom: "PolyArthrite Rhumatoïde", texte: "Maladie où le système de défense attaque les articulations, surtout des mains et des pieds.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Rheumatoid Arthritis (RA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polyarthrite%20rhumato%C3%AFde" }
  ] },
  { abr: "Para", aussi: ["P"], sens: [
    { nom: "Accouchement", texte: "Nombre d'accouchements.", type: "Général", specialite: "Gynécologie", anglais: "Para (P)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parit%C3%A9" }
  ] },
  { abr: "PAS", aussi: ["P.A.S."], sens: [
    { nom: "Pression Artérielle Systolique", texte: "Premier chiffre de la pression : quand le cœur se contracte.", type: "Examen", specialite: "Cardiologie", anglais: "Systolic Blood Pressure (SBP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle%20systolique" }
  ] },
  { abr: "PBI", aussi: ["P.B.I."], sens: [
    { nom: "Iode Lié aux Protéines", texte: "Ancien test du fonctionnement de la glande thyroïde.", type: "Labos", specialite: "Endocrinologie", anglais: "Protein-Bound Iodine (PBI)", verifie: true }
  ] },
  { abr: "PBVE", aussi: ["P.B.V.E."], sens: [
    { nom: "Pied Bot-Varus-Équin", texte: "Malformation de naissance : le pied est tourné vers l'intérieur et vers le bas.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Clubfoot", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pied%20bot%20varus%20%C3%A9quin" }
  ] },
  { abr: "pc", aussi: ["p.c.", "P.C."], sens: [
    { nom: "Après les Repas", texte: "Du latin « post cibum ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "After Meals (PC)", verifie: true }
  ] },
  { abr: "PC", aussi: ["P.C.", "p.c."], sens: [
    { nom: "Périmètre Crânien", texte: "Tour de la tête, mesuré pour suivre la croissance du bébé.", type: "Examen", specialite: "Pédiatrie", anglais: "Head Circumference (HC)", verifie: true }
  ] },
  { abr: "PCBP", aussi: ["P.C.B.P."], sens: [
    { nom: "Pression Capillaire Bloquée Pulmonaire", texte: "Pression mesurée dans les poumons avec un cathéter, pour évaluer le côté gauche du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Pulmonary Capillary Wedge Pressure (PCWP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20capillaire%20pulmonaire" }
  ] },
  { abr: "PCO2", sens: [
    { nom: "Pression de Gaz Carbonique", texte: "Mesure du gaz carbonique dans le sang. Montre si la personne respire assez.", type: "Labos", specialite: "Pneumologie", anglais: "Partial Pressure of Carbon Dioxide (PCO2)", verifie: true }
  ] },
  { abr: "PD", aussi: ["P.D."], sens: [
    { nom: "Maladie de Parkinson", texte: "Maladie du cerveau qui cause tremblements, lenteur et raideur.", type: "Diagnostic", specialite: "Neurologie", anglais: "Parkinson's Disease (PD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Parkinson%20%28maladie%20de%29" }
  ] },
  { abr: "pds", aussi: ["PD", "P.D."], sens: [
    { nom: "Poids", texte: "Masse du corps.", type: "Examen", specialite: "Général", anglais: "Weight (Wt)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=poids" }
  ] },
  { abr: "PDAP", aussi: ["P.D.A.P."], sens: [
    { nom: "Pression Diastolique de l'Artère Pulmonaire", texte: "Pression du sang entre le cœur et les poumons, quand le cœur se repose.", type: "Examen", specialite: "Cardiologie", anglais: "Pulmonary Artery Diastolic Pressure (PADP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle%20pulmonaire" }
  ] },
  { abr: "PDSB", aussi: ["P.D.S.B."], sens: [
    { nom: "Principes de Déplacement Sécuritaire des Bénéficiaires", texte: "Façon d'aider une personne à bouger sans se blesser ni la blesser.", type: "Général", specialite: "Général", anglais: "Safe Patient Handling", verifie: true }
  ] },
  { abr: "PECPA", aussi: ["P.E.C.P.A."], sens: [
    { nom: "Protocole d'Examen Cognitif de la Personne Âgée", texte: "Test québécois qui vérifie la mémoire, l'orientation et le langage.", type: "Examen", specialite: "Gériatrie", verifie: true }
  ] },
  { abr: "PEG", aussi: ["P.E.G."], sens: [
    { nom: "PneumoEncéphaloGramme", texte: "Ancienne radiographie du cerveau, faite après y avoir injecté de l'air.", type: "Examen", specialite: "Neurologie", anglais: "Pneumoencephalogram (PEG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=enc%C3%A9phalographie%20gazeuse" }
  ] },
  { abr: "PEM", aussi: ["P.E.M."], sens: [
    { nom: "Mélanocytome Épithélioïde Pigmenté", texte: "Tumeur rare et foncée de la peau, le plus souvent peu agressive.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Pigmented Epithelioid Melanocytoma (PEM)", verifie: true },
    { nom: "Possibilité d'Enfant Maltraité", texte: "Signes qui font craindre de la violence ou de la négligence envers un enfant.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Suspected Child Abuse", verifie: true }
  ] },
  { abr: "PEP", sens: [
    { nom: "Premiers Épisodes Psychotiques", texte: "Programme pour les jeunes qui vivent une psychose pour la première fois.", type: "Administratif", specialite: "Psychiatrie", anglais: "First Episode Psychosis (FEP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=psychose" }
  ] },
  { abr: "PERC", aussi: ["P.E.R.C."], sens: [
    { nom: "Pupilles Égales, Régulières, Contractiles", texte: "Les pupilles ont la même taille et réagissent bien. C'est normal.", type: "Examen", specialite: "Neurologie", anglais: "Pupils Equal, Round, Reactive", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pupille" }
  ] },
  { abr: "PERLA", aussi: ["P.E.R.L.A."], sens: [
    { nom: "Pupilles Égales, Réactives à la Lumière et à l'Accommodation", texte: "Les pupilles réagissent bien à la lumière et à la distance. C'est normal.", type: "Examen", specialite: "Neurologie", anglais: "Pupils Equal, Reactive to Light and Accommodation (PERLA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pupille" }
  ] },
  { abr: "PERRLA", sens: [
    { nom: "Pupilles Égales, Rondes, Réactives à la Lumière et à l'Accommodation", texte: "Les pupilles sont rondes et réagissent bien à la lumière et à la distance. C'est normal.", type: "Examen", specialite: "Neurologie", anglais: "Pupils Equal, Round, Reactive to Light and Accommodation (PERRLA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pupille" }
  ] },
  { abr: "PESI", sens: [
    { nom: "Potentiel Évoqué Somesthésique des Membres Inférieurs", texte: "Test qui mesure le trajet des messages des nerfs, des jambes au cerveau.", type: "Examen", specialite: "Neurologie", anglais: "Lower Limb Somatosensory Evoked Potential (SSEP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=potentiels%20%C3%A9voqu%C3%A9s%20somesth%C3%A9siques" }
  ] },
  { abr: "PESS", sens: [
    { nom: "Potentiel Évoqué Somesthésique des Membres Supérieurs", texte: "Test qui mesure le trajet des messages des nerfs, des bras au cerveau.", type: "Examen", specialite: "Neurologie", anglais: "Upper Limb Somatosensory Evoked Potential (SSEP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=potentiels%20%C3%A9voqu%C3%A9s%20somesth%C3%A9siques" }
  ] },
  { abr: "PEV", aussi: ["P.E.V."], sens: [
    { nom: "Potentiel Évoqué Visuel", texte: "Test qui mesure la réponse du cerveau à une image.", type: "Examen", specialite: "Neurologie", anglais: "Visual Evoked Potential (VEP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=potentiels%20%C3%A9voqu%C3%A9s%20visuels" },
    { nom: "Pyélographie EndoVeineuse", texte: "Radiographie des reins et de la vessie, après l'injection d'un produit dans une veine.", type: "Examen", specialite: "Urologie", anglais: "Intravenous Pyelogram (IVP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urographie%20intraveineuse" }
  ] },
  { abr: "PGA", sens: [
    { nom: "Procédure Génératrice d'Aérosols", texte: "Soin qui projette de fines gouttelettes dans l'air, comme une intubation. Il faut un masque spécial.", type: "Général", specialite: "Microbio-Infectiologie", anglais: "Aerosol-Generating Procedure (AGP)", verifie: true }
  ] },
  { abr: "PII", sens: [
    { nom: "Plan d'Intervention Interdisciplinaire", texte: "Plan de soins fait par plusieurs professionnels, avec la personne.", type: "Administratif", specialite: "Général", anglais: "Interdisciplinary Care Plan", verifie: true }
  ] },
  { abr: "pMMR", sens: [
    { nom: "Système de Réparation de l'ADN Fonctionnel", texte: "Résultat d'analyse d'un cancer : la réparation de l'ADN est normale. Aide à choisir le traitement.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mismatch Repair Proficient (pMMR)", verifie: true }
  ] },
  { abr: "PMP", sens: [
    { nom: "PaceMaker Permanent", texte: "Petit appareil placé sous la peau, qui aide le cœur à battre assez vite.", type: "Intervention", specialite: "Cardiologie", anglais: "Permanent Pacemaker (PPM)", appele: "stimulateur cardiaque", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stimulateur%20cardiaque" }
  ] },
  { abr: "PMR", sens: [
    { nom: "PolyMyalgie Rhumatica", texte: "Douleur et raideur des épaules et des hanches, après 50 ans.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Polymyalgia Rheumatica (PMR)", appelee: "pseudopolyarthrite rhizomélique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pseudopolyarthrite%20rhizom%C3%A9lique" }
  ] },
  { abr: "PNA", aussi: ["P.N.A."], sens: [
    { nom: "PyéloNéphrite Aiguë", texte: "Infection d'un rein : fièvre, frissons et mal de dos.", type: "Diagnostic", specialite: "Urologie", anglais: "Acute Pyelonephritis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=py%C3%A9lon%C3%A9phrite%20aig%C3%BCe" }
  ] },
  { abr: "pneumol.", sens: [
    { nom: "Pneumologie", texte: "Spécialité des maladies des poumons.", type: "Général", specialite: "Pneumologie", anglais: "Pulmonology", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/pneumologie/61878" }
  ] },
  { abr: "PNSP", aussi: ["P.N.S.P."], sens: [
    { nom: "Programme National de Santé Publique", texte: "Plan du Québec pour protéger et améliorer la santé de la population.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "PO", aussi: ["P.O."], sens: [
    { nom: "PostOpératoire", texte: "Après l'opération.", type: "Général", specialite: "Général", anglais: "Postoperative (Post-op)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/postop%c3%a9ratoire/62939" },
    { nom: "Pression à l'Ouverture", texte: "Pression du liquide mesurée au début d'une ponction lombaire.", type: "Examen", specialite: "Neurologie", anglais: "Opening Pressure (OP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ponction%20lombaire" }
  ] },
  { abr: "po", aussi: ["p.o.", "PO", "P.O."], sens: [
    { nom: "Par la Bouche", texte: "Du latin « per os ». Façon de prendre un médicament.", type: "Médication", specialite: "Général", anglais: "By Mouth (PO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=per%20os" }
  ] },
  { abr: "POG", aussi: ["P.O.G."], sens: [
    { nom: "Pression de l'Oreillette Gauche", texte: "Pression du sang dans une des cavités du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Left Atrial Pressure (LAP)", verifie: true }
  ] },
  { abr: "Pos.", aussi: ["pos."], sens: [
    { nom: "Positif", texte: "Présence de ce que l'on cherchait.", type: "Général", specialite: "Général", anglais: "Positive", verifie: true }
  ] },
  { abr: "Post.", sens: [
    { nom: "Postérieur", texte: "À l'arrière du corps ou d'un organe.", type: "Anatomie", specialite: "Général", anglais: "Posterior", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=post%C3%A9rieur" }
  ] },
  { abr: "Post-op.", aussi: ["postop"], sens: [
    { nom: "Postopératoire", texte: "Après l'opération.", type: "Général", specialite: "Général", anglais: "Postoperative", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/postop%c3%a9ratoire/62939" }
  ] },
  { abr: "PP", aussi: ["P.P."], sens: [
    { nom: "Post-Partum", texte: "Période après l'accouchement, d'environ six semaines.", type: "Général", specialite: "Gynécologie", anglais: "Postpartum (PP)", verifie: true },
    { nom: "Pouls Paradoxal", texte: "Pouls qui faiblit beaucoup quand la personne inspire. Peut être le signe d'un problème grave du cœur ou des poumons.", type: "Examen", specialite: "Cardiologie", anglais: "Pulsus Paradoxus", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pouls%20paradoxal" }
  ] },
  { abr: "PP/", sens: [
    { nom: "Prothèse Dentaire Partielle Supérieure", texte: "Dentier qui remplace quelques dents du haut.", type: "Intervention", specialite: "ORL", anglais: "Partial Upper Denture (PUD)", verifie: true }
  ] },
  { abr: "PPA", aussi: ["P.P.A."], sens: [
    { nom: "Pneumonie Primaire Atypique", texte: "Infection des poumons qui ne ressemble pas à une pneumonie habituelle, souvent plus légère.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Primary Atypical Pneumonia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumonie%20atypique" }
  ] },
  { abr: "PPC", aussi: ["P.P.C."], sens: [
    { nom: "Pneumonie à Pneumocystis Carinii", texte: "Infection des poumons par un champignon, chez les personnes dont les défenses sont faibles.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Pneumocystis Pneumonia (PCP)", appelee: "pneumocystose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumocystose" },
    { nom: "Pression Positive Continue", texte: "Appareil avec masque, qui garde la gorge ouverte pendant le sommeil.", type: "Intervention", specialite: "Pneumologie", anglais: "Continuous Positive Airway Pressure (CPAP)", appelee: "CPAP", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/apn%C3%A9e-du-sommeil/apn%C3%A9e-du-sommeil" }
  ] },
  { abr: "PPD", aussi: ["P.P.D."], sens: [
    { nom: "Test de la Tuberculine", texte: "Petite piqûre dans la peau de l'avant-bras, pour dépister la tuberculose.", type: "Examen", specialite: "Microbio-Infectiologie", anglais: "Purified Protein Derivative (PPD)", appele: "test de Mantoux", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intradermor%C3%A9action" }
  ] },
  { abr: "PPFE", aussi: ["P.P.F.E."], sens: [
    { nom: "Pression Positive en Fin d'Expiration", texte: "Réglage du respirateur, qui garde les poumons un peu ouverts.", type: "Intervention", specialite: "Pneumologie", anglais: "Positive End-Expiratory Pressure (PEEP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20expiratoire%20positive" }
  ] },
  { abr: "PPI", aussi: ["P.P.I."], sens: [
    { nom: "Pression Positive Intermittente", texte: "Respiration aidée par un appareil qui pousse de l'air à chaque inspiration.", type: "Intervention", specialite: "Pneumologie", anglais: "Intermittent Positive Pressure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ventilation%20m%C3%A9canique%20en%20pression%20positive" }
  ] },
  { abr: "PPL", aussi: ["P.P.L."], sens: [
    { nom: "Ne Perçoit Pas la Lumière", texte: "Œil complètement aveugle.", type: "Examen", specialite: "Ophtalmologie", anglais: "No Light Perception (NLP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=c%C3%A9cit%C3%A9" }
  ] },
  { abr: "PPP", aussi: ["P.P.P."], sens: [
    { nom: "Polyphagie, Polydipsie, Polyurie", texte: "Manger, boire et uriner beaucoup. Ce sont des signes de diabète.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Polyphagia, Polydipsia, Polyuria", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polydipsie" }
  ] },
  { abr: "PR", aussi: ["P.R."], sens: [
    { nom: "Per Rectum", texte: "Par le rectum, par exemple pour un suppositoire.", type: "Médication", specialite: "Gastrologie", anglais: "Per Rectum (PR)", verifie: true },
    { nom: "Polyarthrite Rhumatoïde", texte: "Maladie où le système de défense attaque les articulations, surtout des mains et des pieds.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Rheumatoid Arthritis (RA)", appelee: "PAR", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polyarthrite%20rhumato%C3%AFde" },
    { nom: "Premières Règles", texte: "Âge des premières menstruations.", type: "Général", specialite: "Gynécologie", anglais: "Menarche", appelee: "ménarche", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9narche" },
    { nom: "Purpura Rhumatoïde", texte: "Inflammation des petits vaisseaux, surtout chez l'enfant : taches rouges, douleurs au ventre et aux articulations.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "IgA Vasculitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=purpura%20rhumato%C3%AFde" }
  ] },
  { abr: "PrEP", sens: [
    { nom: "ProphylaxiE PréexPosition", texte: "Médicament pris avant un risque de contact avec le VIH, pour éviter l'infection.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Pre-Exposure Prophylaxis (PrEP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prophylaxie" }
  ] },
  { abr: "Pré-op.", aussi: ["préop"], sens: [
    { nom: "Préopératoire", texte: "Avant l'opération.", type: "Général", specialite: "Général", anglais: "Preoperative", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/pr%c3%a9op%c3%a9ratoire/63595" }
  ] },
  { abr: "PRL", aussi: ["P.R.L."], sens: [
    { nom: "PRoLactine", texte: "Hormone qui fait fabriquer le lait.", type: "Labos", specialite: "Endocrinologie", anglais: "Prolactin (PRL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prolactine" }
  ] },
  { abr: "PRN", aussi: ["prn", "p.r.n."], sens: [
    { nom: "Au Besoin", texte: "Du latin « pro re nata ». Médicament à prendre seulement quand c'est nécessaire.", type: "Médication", specialite: "Général", anglais: "As Needed (PRN)", verifie: true }
  ] },
  { abr: "PS", aussi: ["P.S.", "P.s."], sens: [
    { nom: "Ponction Sternale", texte: "Prélèvement de moelle osseuse dans l'os du milieu de la poitrine.", type: "Examen", specialite: "Hémato-Onco", anglais: "Sternal Puncture", verifie: true },
    { nom: "PSoriasis", texte: "Plaques rouges avec des écailles blanches sur la peau. Il n'est pas contagieux.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Psoriasis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=psoriasis" }
  ] },
  { abr: "PSA", aussi: ["P.S.A."], sens: [
    { nom: "Plaque Simple de l'Abdomen", texte: "Radiographie du ventre, sans produit spécial.", type: "Examen", specialite: "Gastrologie", anglais: "Plain Abdominal X-Ray (KUB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=abdomen%20sans%20pr%C3%A9paration" },
    { nom: "Antigène Spécifique de la Prostate", texte: "Prise de sang qui aide à dépister ou à suivre un cancer de la prostate.", type: "Labos", specialite: "Urologie", anglais: "Prostate-Specific Antigen (PSA)", appele: "APS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antig%C3%A8ne%20sp%C3%A9cifique%20de%20prostate" }
  ] },
  { abr: "PSNP", aussi: ["P.S.N.P."], sens: [
    { nom: "Paralysie SupraNucléaire Progressive", texte: "Maladie rare du cerveau : chutes, raideur et difficulté à bouger les yeux de haut en bas.", type: "Diagnostic", specialite: "Neurologie", anglais: "Progressive Supranuclear Palsy (PSP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=paralysie%20supranucl%C3%A9aire%20progressive" }
  ] },
  { abr: "Psych.", sens: [
    { nom: "Psychiatrie", texte: "Spécialité des maladies mentales.", type: "Général", specialite: "Psychiatrie", anglais: "Psychiatry", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=psychiatrie" }
  ] },
  { abr: "Psychol.", aussi: ["psycho."], sens: [
    { nom: "Psychologie", texte: "Étude et soin des pensées, des émotions et des comportements.", type: "Général", specialite: "Psychiatrie", anglais: "Psychology", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=psychologie" }
  ] },
  { abr: "pt", aussi: ["pt."], sens: [
    { nom: "Petit", texte: "De petite taille.", type: "Général", specialite: "Général", anglais: "Small", verifie: true }
  ] },
  { abr: "Pt", aussi: ["Pte"], sens: [
    { nom: "Patient, Patiente", texte: "Personne qui reçoit des soins.", type: "Général", specialite: "Général", anglais: "Patient (Pt)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=patient" }
  ] },
  { abr: "PT", aussi: ["P.T."], sens: [
    { nom: "Physiothérapie", texte: "Soins par l'exercice, le mouvement et le massage.", type: "Intervention", specialite: "Physiatrie", anglais: "Physiotherapy (PT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=physioth%C3%A9rapie" },
    { nom: "Temps de Prothrombine", texte: "Temps que le sang met à coaguler. Sert à suivre certains anticoagulants.", type: "Labos", specialite: "Hémato-Onco", anglais: "Prothrombin Time (PT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temps%20de%20Quick" }
  ] },
  { abr: "PTCA", sens: [
    { nom: "Angioplastie Coronarienne", texte: "Artère du cœur débouchée avec un ballonnet, passé par une artère du bras ou de la cuisse.", type: "Intervention", specialite: "Cardiologie", anglais: "Percutaneous Transluminal Coronary Angioplasty (PTCA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=angioplastie%20coronaire" }
  ] },
  { abr: "PTDVD", aussi: ["P.T.D.V.D."], sens: [
    { nom: "Pression TéléDiastolique du Ventricule Droit", texte: "Pression dans le côté droit du cœur, juste avant qu'il se contracte.", type: "Examen", specialite: "Cardiologie", anglais: "Right Ventricular End-Diastolic Pressure (RVEDP)", verifie: true }
  ] },
  { abr: "PTDVG", aussi: ["P.T.D.V.G."], sens: [
    { nom: "Pression TéléDiastolique du Ventricule Gauche", texte: "Pression dans le côté gauche du cœur, juste avant qu'il se contracte.", type: "Examen", specialite: "Cardiologie", anglais: "Left Ventricular End-Diastolic Pressure (LVEDP)", verifie: true }
  ] },
  { abr: "PTG", aussi: ["P.T.G."], sens: [
    { nom: "Prothèse Totale du Genou", texte: "Opération qui remplace un genou usé par une articulation artificielle.", type: "Intervention", specialite: "Orthopédie", anglais: "Total Knee Replacement (TKR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=proth%C3%A8se%20totale%20du%20genou" }
  ] },
  { abr: "PTH", aussi: ["P.T.H."], sens: [
    { nom: "Prothèse Totale de la Hanche", texte: "Opération qui remplace une hanche usée par une articulation artificielle.", type: "Intervention", specialite: "Orthopédie", anglais: "Total Hip Replacement (THR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=proth%C3%A8se%20totale%20de%20hanche" },
    { nom: "Parathormone", texte: "Hormone qui règle le calcium dans le sang.", type: "Labos", specialite: "Endocrinologie", anglais: "Parathyroid Hormone (PTH)", appelee: "hormone parathyroïdienne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parathormone" }
  ] },
  { abr: "PTI", aussi: ["P.T.I."], sens: [
    { nom: "Purpura Thrombocytopénique Idiopathique", texte: "Le système de défense détruit les plaquettes : bleus et saignements faciles.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Immune Thrombocytopenia (ITP)", appele: "thrombopénie immune", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=purpura%20thrombop%C3%A9nique%20immunologique" }
  ] },
  { abr: "PTT", aussi: ["P.T.T."], sens: [
    { nom: "Purpura Thrombotique Thrombocytopénique", texte: "Maladie rare et urgente : de petits caillots se forment partout et les plaquettes baissent.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Thrombotic Thrombocytopenic Purpura (TTP)", verifie: true },
    { nom: "Temps de Thromboplastine Partielle", texte: "Temps que le sang met à coaguler. Sert surtout à suivre l'héparine.", type: "Labos", specialite: "Hémato-Onco", anglais: "Partial Thromboplastin Time (PTT)", appele: "temps de céphaline activée", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temps%20de%20c%C3%A9phaline%20activ%C3%A9" }
  ] },
  { abr: "PTU", aussi: ["P.T.U."], sens: [
    { nom: "PropylThioUracile", texte: "Médicament contre une glande thyroïde trop active.", type: "Médication", specialite: "Endocrinologie", anglais: "Propylthiouracil (PTU)", verifie: true }
  ] },
  { abr: "PUVA", aussi: ["P.U.V.A."], sens: [
    { nom: "Psoralène et UltraViolets A", texte: "Traitement de la peau, par exemple du psoriasis : un médicament, puis une lumière spéciale.", type: "Intervention", specialite: "Dermatologie", anglais: "Psoralen and Ultraviolet A (PUVA)", appele: "PUVAthérapie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=puvath%C3%A9rapie" }
  ] },
  { abr: "PV", aussi: ["P.V."], sens: [
    { nom: "Pouls Veineux", texte: "Battement visible des veines du cou. Renseigne sur le cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Venous Pulse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pouls%20veineux" }
  ] },
  { abr: "PVA", sens: [
    { nom: "Pneumonie Sous Ventilation Assistée", texte: "Infection des poumons chez une personne branchée à un respirateur.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Ventilator-Associated Pneumonia (VAP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumonie%20nosocomiale" }
  ] },
  { abr: "PVC", aussi: ["P.V.C."], sens: [
    { nom: "Polychlorure de Vinyle", texte: "Plastique utilisé pour des tubes et des sacs de soluté.", type: "Général", specialite: "Général", anglais: "Polyvinyl Chloride (PVC)", verifie: true },
    { nom: "Pression Veineuse Centrale", texte: "Pression du sang près de l'entrée du cœur. Renseigne sur le liquide dans le corps.", type: "Examen", specialite: "Cardiologie", anglais: "Central Venous Pressure (CVP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20veineuse" }
  ] },

  /* ----- Les mots de la lettre P : des termes qui ne sont pas des abréviations ----- */

  { abr: "Pandémie", sens: [
    { nom: "Épidémie qui Touche Plusieurs Pays ou Continents", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pand%C3%A9mie" }
  ] },
  { abr: "Pelage de membrane", sens: [
    { nom: "Opération qui Enlève une Fine Peau Anormale au Fond de l'Œil", texte: "Pour améliorer la vision.", type: "Intervention", specialite: "Ophtalmologie", verifie: true }
  ] },
  { abr: "Post-radique", sens: [
    { nom: "Causé par la Radiothérapie", texte: "Ou qui arrive après elle.", type: "Général", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radique" }
  ] },
  { abr: "Ptérygion", sens: [
    { nom: "Petite Peau Rose qui Pousse sur le Blanc de l'Œil", texte: "Elle peut atteindre la cornée.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pt%C3%A9rygion" }
  ] },
  { abr: "Palliatif", sens: [
    { nom: "Soins qui Soulagent Sans Guérir", texte: "Ils diminuent la douleur et améliorent le confort, sans guérir la maladie.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=palliatif" }
  ] },
  { abr: "Palmo-", sens: [
    { nom: "Paume de la Main", texte: "Exemple : palmaire.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Palper", sens: [
    { nom: "Toucher avec les Mains Pour Examiner", type: "Examen", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/palpation/57491" }
  ] },
  { abr: "Palpitation cardiaque", sens: [
    { nom: "Sensation que le Cœur Bat Plus Vite, Plus Fort ou de Façon Irrégulière", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=palpitation" }
  ] },
  { abr: "Panaris", sens: [
    { nom: "Infection d'un Doigt ou d'un Orteil", texte: "Souvent près de l'ongle.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=panaris" }
  ] },
  { abr: "Pancréas", sens: [
    { nom: "Glande Derrière l'Estomac", texte: "Elle fabrique l'insuline et des sucs pour digérer.", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pancr%C3%A9as" }
  ] },
  { abr: "Pancréas annulaire", sens: [
    { nom: "Malformation de Naissance du Pancréas", texte: "Le pancréas entoure le début de l'intestin et peut le bloquer.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pancr%C3%A9as%20annulaire" }
  ] },
  { abr: "Paralysie", sens: [
    { nom: "Perte du Mouvement d'un Muscle ou d'une Partie du Corps", texte: "Pour un temps ou pour toujours.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=paralysie" }
  ] },
  { abr: "Paralysie générale", sens: [
    { nom: "Atteinte Tardive du Cerveau par la Syphilis Non Traitée", texte: "Elle est devenue rare.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=paralysie%20g%C3%A9n%C3%A9rale" }
  ] },
  { abr: "Para-", aussi: ["Par-"], sens: [
    { nom: "À Côté de, Autour de", texte: "Exemple : paravertébral, à côté des vertèbres.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Paraphimosis", sens: [
    { nom: "La Peau du Pénis Reste Coincée Derrière le Gland et le Serre", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=paraphimosis" }
  ] },
  { abr: "Paraplégie", sens: [
    { nom: "Paralysie des Deux Jambes", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parapl%C3%A9gie" }
  ] },
  { abr: "Parasite", sens: [
    { nom: "Être Vivant qui Vit aux Dépens d'un Autre", texte: "Comme un pou, un ver ou un microbe.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parasite" }
  ] },
  { abr: "Parasomnie", sens: [
    { nom: "Comportement Anormal Pendant le Sommeil", texte: "Comme le somnambulisme.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parasomnie" }
  ] },
  { abr: "Parasympatholytique", sens: [
    { nom: "Médicament qui Bloque une Partie des Nerfs Automatiques", texte: "Il peut assécher la bouche et accélérer le cœur.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parasympatholytique" }
  ] },
  { abr: "Parésie", sens: [
    { nom: "Faiblesse d'un Muscle, Sans Paralysie Complète", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=par%C3%A9sie" }
  ] },
  { abr: "Paresthésie", sens: [
    { nom: "Sensation Anormale, Comme des Picotements ou des Fourmis", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=paresth%C3%A9sie" }
  ] },
  { abr: "Parité", sens: [
    { nom: "Nombre d'Accouchements d'une Femme", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parit%C3%A9" }
  ] },
  { abr: "Paroxysme", sens: [
    { nom: "Moment où une Crise ou un Symptôme Est le Plus Fort", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/paroxysme/58304" }
  ] },
  { abr: "Parturition", sens: [
    { nom: "Accouchement", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=parturition" }
  ] },
  { abr: "Patell-", sens: [
    { nom: "Rotule, l'Os à l'Avant du Genou", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Patho-", sens: [
    { nom: "Maladie", texte: "Exemple : pathologie, étude des maladies.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Pathogène", sens: [
    { nom: "Qui Cause une Maladie", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pathog%C3%A8ne" }
  ] },
  { abr: "Pathogenèse", sens: [
    { nom: "Façon Dont une Maladie Commence et se Développe", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pathog%C3%A9nie" }
  ] },
  { abr: "Pathologie", sens: [
    { nom: "Étude des Maladies", texte: "Le mot veut aussi dire « maladie ».", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pathologie" }
  ] },
  { abr: "Patient controlled analgesia", sens: [
    { nom: "Pompe Contre la Douleur Contrôlée par la Personne", texte: "La personne appuie sur un bouton pour recevoir une petite dose.", type: "Médication", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=analg%C3%A9sie%20contr%C3%B4l%C3%A9e%20par%20le%20patient" }
  ] },
  { abr: "Pectus excavatum", sens: [
    { nom: "Creux au Milieu de la Poitrine", texte: "Présent dès l'enfance.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thorax%20en%20entonnoir" }
  ] },
  { abr: "Pédiatre", sens: [
    { nom: "Médecin des Enfants et des Adolescents", type: "Général", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=p%C3%A9diatrie" }
  ] },
  { abr: "Pelade", sens: [
    { nom: "Perte de Cheveux ou de Poils par Plaques Rondes", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pelade" }
  ] },
  { abr: "Pelvi-", sens: [
    { nom: "Bassin", texte: "Exemple : pelvien, qui concerne le bassin.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Pemphigus", sens: [
    { nom: "Maladie Rare qui Cause des Bulles sur la Peau et dans la Bouche", texte: "Elle vient du système de défense.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pemphigus" }
  ] },
  { abr: "Percutané", sens: [
    { nom: "À Travers la Peau, Sans Grande Ouverture", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/percutan%c3%a9/59447" }
  ] },
  { abr: "Perforation", sens: [
    { nom: "Trou dans un Organe ou un Tissu", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/perforation/59509" }
  ] },
  { abr: "Perfusion intraveineuse", sens: [
    { nom: "Liquide ou Médicament Donné Lentement dans une Veine", texte: "Goutte à goutte.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=perfusion" }
  ] },
  { abr: "Péri-", sens: [
    { nom: "Autour de", texte: "Exemple : péricarde, l'enveloppe autour du cœur.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Périmètre crânien", sens: [
    { nom: "Tour de la Tête", type: "Examen", specialite: "Pédiatrie", verifie: true }
  ] },
  { abr: "Période de latence", sens: [
    { nom: "Temps Entre une Cause et l'Apparition de ses Effets", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=latence" }
  ] },
  { abr: "Périphérique", sens: [
    { nom: "Situé Loin du Centre du Corps", texte: "Comme les nerfs des mains et des pieds.", type: "Anatomie", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=p%C3%A9riph%C3%A9rique" }
  ] },
  { abr: "Péristaltisme", sens: [
    { nom: "Mouvements de l'Intestin qui Font Avancer les Aliments", type: "Anatomie", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=p%C3%A9ristaltisme" }
  ] },
  { abr: "Péritonite", sens: [
    { nom: "Inflammation de l'Enveloppe des Organes du Ventre", texte: "Souvent une infection. C'est une urgence.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=p%C3%A9ritonite" }
  ] },
  { abr: "Peropératoire", sens: [
    { nom: "Pendant l'Opération", type: "Général", specialite: "Anesthésie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/perop%c3%a9ratoire/59724" }
  ] },
  { abr: "Perte pondérale", sens: [
    { nom: "Perte de Poids", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amaigrissement" }
  ] },
  { abr: "Pétéchie", sens: [
    { nom: "Très Petite Tache Rouge ou Mauve sur la Peau", texte: "Causée par un saignement.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=p%C3%A9t%C3%A9chie" }
  ] },
  { abr: "Pharyngite streptococcique", sens: [
    { nom: "Infection de la Gorge par le Streptocoque", texte: "Elle se traite avec un antibiotique.", type: "Diagnostic", specialite: "ORL", verifie: true }
  ] },
  { abr: "Pharyngo-", sens: [
    { nom: "Gorge", texte: "Exemple : pharyngite, mal de gorge.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Phimosis", sens: [
    { nom: "Peau du Bout du Pénis Trop Serrée", texte: "Elle ne peut pas glisser vers l'arrière.", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phimosis" }
  ] },
  { abr: "Phlébo-", sens: [
    { nom: "Veine", texte: "Exemple : phlébite, caillot dans une veine.", type: "Anatomie", specialite: "CCVT", verifie: true }
  ] },
  { abr: "Phobie", sens: [
    { nom: "Grande Peur que l'On Ne Peut Pas Contrôler", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phobie" }
  ] },
  { abr: "Phonophobie", sens: [
    { nom: "Gêne ou Peur Causée par le Bruit", texte: "Par exemple pendant une migraine.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phonophobie" }
  ] },
  { abr: "Phtiriase", sens: [
    { nom: "Présence de Poux sur le Corps ou dans les Poils", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phtiriase" }
  ] },
  { abr: "Physio-", sens: [
    { nom: "Nature, Fonctionnement du Corps", texte: "Exemple : physiologie.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Physiothérapeute", sens: [
    { nom: "Professionnel qui Aide à Retrouver le Mouvement", texte: "Il diminue aussi la douleur, par l'exercice et des techniques manuelles.", type: "Général", specialite: "Physiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=physioth%C3%A9rapie" }
  ] },
  { abr: "Placebo", sens: [
    { nom: "Produit Sans Médicament Actif", texte: "Certaines personnes se sentent quand même mieux après l'avoir pris.", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=placebo" }
  ] },
  { abr: "Plaies de lit", sens: [
    { nom: "Blessures de la Peau Causées par une Pression Trop Longue", texte: "Au même endroit. On dit maintenant « lésions de pression ».", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=escarre" }
  ] },
  { abr: "Plaquettes", sens: [
    { nom: "Petites Cellules du Sang qui Aident à Arrêter les Saignements", type: "Labos", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Plasmocytome", sens: [
    { nom: "Tumeur de Cellules qui Fabriquent des Anticorps", texte: "Dans un os ou un autre tissu.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=plasmocytome" }
  ] },
  { abr: "Plasticité neuronale", sens: [
    { nom: "Capacité du Cerveau à Créer ou Modifier ses Connexions", texte: "Par exemple après un AVC.", type: "Général", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Pleuro-", sens: [
    { nom: "Plèvre, l'Enveloppe des Poumons", texte: "Exemple : pleurésie.", type: "Anatomie", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Pneumocoque", sens: [
    { nom: "Bactérie qui Cause des Pneumonies, des Otites et des Méningites", texte: "Il existe un vaccin.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumocoque" }
  ] },
  { abr: "Pneumonie", sens: [
    { nom: "Infection des Poumons", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumonie" }
  ] },
  { abr: "Pneumonie interstitielle aigüe", sens: [
    { nom: "Inflammation Rapide et Grave des Poumons", texte: "Elle fait manquer d'oxygène.", type: "Diagnostic", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Pneumopathie", sens: [
    { nom: "Maladie des Poumons", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumopathie" }
  ] },
  { abr: "Pneumopathie d'hypersensibilité", sens: [
    { nom: "Réaction des Poumons à une Poussière Respirée Souvent", texte: "Comme des moisissures ou des plumes d'oiseaux.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/maladies-pulmonaires-interstitielles/pneumopathie-d-hypersensibilit%C3%A9" }
  ] },
  { abr: "Pneumopathie d'inhalation", sens: [
    { nom: "Maladie des Poumons Causée par une Matière Passée dans les Bronches", texte: "Des aliments, de la salive ou un liquide de l'estomac.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pneumopathie%20d%27inhalation" }
  ] },
  { abr: "Pneumopathies interstitielles diffuses", sens: [
    { nom: "Groupe de Maladies qui Épaississent ou Durcissent le Tissu des Poumons", type: "Diagnostic", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Pneumo-", aussi: ["Pneumon-"], sens: [
    { nom: "Air ou Poumon", texte: "Exemple : pneumonie, infection des poumons.", type: "Anatomie", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Podo-", aussi: ["Pod-"], sens: [
    { nom: "Pied", texte: "Exemple : podiatre, professionnel de la santé des pieds.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Poïkilocytose", sens: [
    { nom: "Globules Rouges de Formes Anormales et Variées", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/po%c3%afkilocytose/61984" }
  ] },
  { abr: "Poli-", sens: [
    { nom: "Ville", texte: "Exemple : policlinique, lieu de soins pour les personnes non hospitalisées.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Pollaki-", sens: [
    { nom: "Souvent", texte: "Exemple : pollakiurie, uriner souvent.", type: "Général", specialite: "Urologie", verifie: true }
  ] },
  { abr: "Pollakiurie", sens: [
    { nom: "Envie d'Uriner Très Souvent, en Petites Quantités", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pollakiurie" }
  ] },
  { abr: "Poly-", sens: [
    { nom: "Plusieurs", texte: "Exemple : polyarthrite, inflammation de plusieurs articulations.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Polydactylie", sens: [
    { nom: "Doigt ou Orteil en Plus, Dès la Naissance", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polydactylie" }
  ] },
  { abr: "Polydipsie", sens: [
    { nom: "Soif Très Grande, qui Fait Boire Beaucoup", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polydipsie" }
  ] },
  { abr: "Polydipsique", sens: [
    { nom: "Qui A une Soif Très Grande et Boit Beaucoup", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polydipsie" }
  ] },
  { abr: "Polykystose rénale autosomique dominante", sens: [
    { nom: "Maladie Héréditaire : Beaucoup de Kystes dans les Reins", texte: "Ils se forment surtout à l'âge adulte.", type: "Diagnostic", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polykystose%20r%C3%A9nale%20autosomique%20dominante" }
  ] },
  { abr: "Polykystose rénale autosomique récessive", sens: [
    { nom: "Maladie Héréditaire Plus Rare : Kystes des Reins Dès l'Enfance", texte: "Ils apparaissent dès la naissance ou l'enfance.", type: "Diagnostic", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polykystose%20r%C3%A9nale%20r%C3%A9cessive" }
  ] },
  { abr: "Polynucléaires neutrophiles", sens: [
    { nom: "Globules Blancs les Plus Fréquents", texte: "Ils combattent surtout les bactéries.", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polynucl%C3%A9aire%20neutrophile" }
  ] },
  { abr: "Polyphagie", sens: [
    { nom: "Faim Très Grande, qui Fait Manger Beaucoup", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/polyphagie/62383" }
  ] },
  { abr: "Polypnée", sens: [
    { nom: "Respiration Plus Rapide que la Normale", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polypn%C3%A9e" }
  ] },
  { abr: "Polyradiculonévrite", sens: [
    { nom: "Inflammation de Plusieurs Nerfs et de Leurs Racines", texte: "Elle cause une faiblesse. Exemple : syndrome de Guillain-Barré.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polyradiculon%C3%A9vrite" }
  ] },
  { abr: "Polyurique", sens: [
    { nom: "Qui Urine Beaucoup Plus que la Normale", type: "Diagnostic", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polyurie" }
  ] },
  { abr: "Ponction de moelle osseuse", aussi: ["Myélogramme"], sens: [
    { nom: "Prélèvement d'un Peu de Moelle Osseuse avec une Aiguille", texte: "Pour l'examiner au microscope.", type: "Examen", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=my%C3%A9logramme" }
  ] },
  { abr: "Ponction lombaire", sens: [
    { nom: "Aiguille Placée Entre Deux Vertèbres du Bas du Dos", texte: "Pour prélever le liquide autour de la moelle ou donner un médicament.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ponction%20lombaire" }
  ] },
  { abr: "Pondéral", sens: [
    { nom: "Qui Concerne le Poids", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/pond%c3%a9ral/62537" }
  ] },
  { abr: "Porencéphalie", sens: [
    { nom: "Cavité Remplie de Liquide dans le Cerveau", texte: "Souvent présente dès la naissance.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=porenc%C3%A9phalie" }
  ] },
  { abr: "PET scan", sens: [
    { nom: "Examen qui Montre les Zones Très Actives du Corps", texte: "Comme un cancer, avec un produit légèrement radioactif.", type: "Examen", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomographie%20par%20%C3%A9mission%20de%20positons" }
  ] },
  { abr: "Posologie", sens: [
    { nom: "Dose d'un Médicament, et Quand le Prendre", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=posologie" }
  ] },
  { abr: "Post-", sens: [
    { nom: "Après", texte: "Exemple : postopératoire, après l'opération.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Postnatal", sens: [
    { nom: "Après la Naissance", type: "Général", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=postnatal" }
  ] },
  { abr: "Post-opératoire", sens: [
    { nom: "Après l'Opération", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/postop%c3%a9ratoire/62939" }
  ] },
  { abr: "Potentiels évoqués", sens: [
    { nom: "Test qui Mesure la Réponse du Cerveau à une Stimulation", texte: "Avec de petites électrodes : un son, une image ou une stimulation. Ils peuvent être sensitifs, auditifs, visuels ou moteurs.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=potentiels%20%C3%A9voqu%C3%A9s" }
  ] },
  { abr: "Pouls", sens: [
    { nom: "Battement du Cœur, Senti au Poignet ou au Cou", type: "Examen", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pouls" }
  ] },
  { abr: "Prélèvement", sens: [
    { nom: "Échantillon Pris sur la Personne Pour une Analyse", texte: "Comme du sang ou de l'urine.", type: "Labos", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9l%C3%A8vement" }
  ] },
  { abr: "Prématuré", sens: [
    { nom: "Trop Tôt", texte: "Se dit d'un bébé né avant 37 semaines de grossesse.", type: "Général", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9matur%C3%A9" }
  ] },
  { abr: "Pré-opératoire", sens: [
    { nom: "Avant l'Opération", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/pr%c3%a9op%c3%a9ratoire/63595" }
  ] },
  { abr: "Prescription", sens: [
    { nom: "Papier du Médecin Pour un Médicament, un Examen ou un Soin", texte: "On dit aussi « ordonnance ».", type: "Administratif", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prescription" }
  ] },
  { abr: "Pression de perfusion cérébrale", sens: [
    { nom: "Pression qui Pousse le Sang dans le Cerveau", type: "Examen", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=perfusion%20c%C3%A9r%C3%A9brale" }
  ] },
  { abr: "Priapisme", sens: [
    { nom: "Érection Douloureuse qui Dure des Heures, Sans Désir", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=priapisme" }
  ] },
  { abr: "Primipare", sens: [
    { nom: "Femme qui Accouche Pour la Première Fois", type: "Général", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=primipare" }
  ] },
  { abr: "Procto-", sens: [
    { nom: "Anus et Rectum", texte: "Exemple : proctologie.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Prolapse rectal", sens: [
    { nom: "Le Rectum Descend et Sort par l'Anus", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-digestifs/maladies-de-l-anus-et-du-rectum/prolapsus-rectal" }
  ] },
  { abr: "Prolapse vaginal", sens: [
    { nom: "Les Parois du Vagin Descendent et Peuvent Sortir", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-de-la-femme/prolapsus-g%C3%A9nital/prolapsus-g%C3%A9nital" }
  ] },
  { abr: "Prolapsus génital", sens: [
    { nom: "Descente de la Vessie, de l'Utérus ou du Rectum dans le Vagin", texte: "On dit aussi « descente d'organes ».", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prolapsus%20g%C3%A9nital" }
  ] },
  { abr: "Prolifération", sens: [
    { nom: "Multiplication des Cellules", type: "Général", specialite: "Hémato-Onco", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/prolif%c3%a9ration/64255" }
  ] },
  { abr: "Pronostic", sens: [
    { nom: "Évolution Probable d'une Maladie", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pronostic" }
  ] },
  { abr: "Prophylaxie", sens: [
    { nom: "Moyens d'Éviter une Maladie", texte: "Comme un vaccin ou un médicament.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prophylaxie" }
  ] },
  { abr: "Prostatite", sens: [
    { nom: "Inflammation ou Infection de la Prostate", type: "Diagnostic", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prostatite" }
  ] },
  { abr: "Prostration", sens: [
    { nom: "Épuisement Extrême", texte: "La personne ne réagit presque plus.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/prostration/64499" }
  ] },
  { abr: "Prothèse auditive", sens: [
    { nom: "Petit Appareil Placé dans l'Oreille Pour Mieux Entendre", type: "Intervention", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=proth%C3%A8se%20auditive" }
  ] },
  { abr: "Protrusion", sens: [
    { nom: "Partie du Corps qui Avance Plus que la Normale", texte: "Comme les dents ou un disque.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/protrusion/64617" }
  ] },
  { abr: "Prurigo", sens: [
    { nom: "Petits Boutons qui Démangent Beaucoup", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prurigo" }
  ] },
  { abr: "Pseudokyste", sens: [
    { nom: "Poche de Liquide qui Ressemble à un Kyste, Sans Vraie Paroi", texte: "Par exemple après une pancréatite.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pseudokyste" }
  ] },
  { abr: "Psycho-", aussi: ["Psych-"], sens: [
    { nom: "Esprit", texte: "Exemple : psychologie.", type: "Général", specialite: "Psychiatrie", verifie: true }
  ] },
  { abr: "Ptôse", sens: [
    { nom: "Organe ou Partie du Corps qui Descend Plus Bas que la Normale", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ptose" }
  ] },
  { abr: "Ptosis", sens: [
    { nom: "Paupière du Haut qui Tombe", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ptosis" }
  ] },
  { abr: "Pulmo-", sens: [
    { nom: "Poumon", texte: "Exemple : pulmonaire.", type: "Anatomie", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Pulmonaire", sens: [
    { nom: "Qui Concerne les Poumons", type: "Anatomie", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pulmonaire" }
  ] },
  { abr: "Purpura", sens: [
    { nom: "Taches Rouges ou Mauves sur la Peau", texte: "Elles ne pâlissent pas quand on appuie dessus.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=purpura" }
  ] },
  { abr: "Pus", sens: [
    { nom: "Liquide Blanc ou Jaune qui se Forme dans une Infection", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pus" }
  ] },
  { abr: "Pyo-", sens: [
    { nom: "Pus", texte: "Exemple : pyogène, qui cause du pus.", type: "Général", specialite: "Microbio-Infectiologie", verifie: true }
  ] },
  { abr: "Pyohémie", sens: [
    { nom: "Infection du Sang qui Forme des Abcès dans Plusieurs Organes", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=septicopyoh%C3%A9mie" }
  ] },
  { abr: "Pyrosis", sens: [
    { nom: "Brûlure qui Monte de l'Estomac Vers la Gorge", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pyrosis" }
  ] },
  { abr: "Pyurie", sens: [
    { nom: "Présence de Pus dans l'Urine", texte: "Souvent à cause d'une infection.", type: "Labos", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pyurie" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-parésie", sens: [
    { nom: "Faiblesse d'un Muscle, Paralysie Partielle", texte: "Exemple : hémiparésie, une faiblesse d'un côté du corps.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=par%C3%A9sie" }
  ] },
  { abr: "-pathie", sens: [
    { nom: "Maladie de", texte: "Exemple : cardiopathie, une maladie du cœur.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-pénie", sens: [
    { nom: "Manque, Diminution", texte: "Exemple : ostéopénie, des os moins solides que la normale.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-pexie", sens: [
    { nom: "Fixer un Organe à sa Place par une Opération", texte: "Exemple : ovariopexie, l'ovaire fixé à la paroi du bassin.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-plasie", sens: [
    { nom: "Formation, Développement d'un Tissu", texte: "Exemple : dysplasie, un tissu qui se développe mal.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-plastie", sens: [
    { nom: "Opération Pour Réparer ou Refaire", texte: "Exemple : rhinoplastie, une opération du nez.", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/plastie/61496" }
  ] },
  { abr: "-plégie", sens: [
    { nom: "Paralysie", texte: "Exemple : hémiplégie, la paralysie d'un côté du corps.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-pnée", sens: [
    { nom: "Respiration", texte: "Exemple : dyspnée, la difficulté à respirer.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 17 — LETTRE Q ===== */

  { abr: "Q", aussi: ["Q."], sens: [
    { nom: "Débit", texte: "Quantité de liquide ou de gaz qui passe pendant un certain temps.", type: "Général", specialite: "Général", anglais: "Flow Rate (Q)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit" },
    { nom: "Quantité", texte: "Nombre ou volume.", type: "Général", specialite: "Général", anglais: "Quantity (Q)", verifie: true }
  ] },
  { abr: "q", aussi: ["q."], sens: [
    { nom: "Chaque", texte: "Du latin « quaque ». S'écrit devant un nombre d'heures ou de jours.", type: "Médication", specialite: "Général", anglais: "Every (q)", verifie: true }
  ] },
  { abr: "q2d", aussi: ["q. 2d"], sens: [
    { nom: "Tous les Deux Jours", texte: "Médicament pris un jour sur deux.", type: "Médication", specialite: "Général", anglais: "Every Other Day", verifie: true }
  ] },
  { abr: "q2h", aussi: ["q. 2h", "Q2H"], sens: [
    { nom: "Toutes les Deux Heures", texte: "Médicament ou soin donné aux deux heures.", type: "Médication", specialite: "Général", anglais: "Every 2 Hours (q2h)", verifie: true }
  ] },
  { abr: "q4h", aussi: ["q. 4h"], sens: [
    { nom: "Toutes les Quatre Heures", texte: "Médicament ou soin donné aux quatre heures.", type: "Médication", specialite: "Général", anglais: "Every 4 Hours (q4h)", verifie: true }
  ] },
  { abr: "q( )d", aussi: ["q. ( ) d."], sens: [
    { nom: "Tous les ( ) Jours", texte: "Le nombre de jours s'écrit entre les parenthèses.", type: "Médication", specialite: "Général", anglais: "Every ( ) Days", verifie: true }
  ] },
  { abr: "q( )h", aussi: ["q. ( ) h."], sens: [
    { nom: "Toutes les ( ) Heures", texte: "Le nombre d'heures s'écrit entre les parenthèses.", type: "Médication", specialite: "Général", anglais: "Every ( ) Hours", verifie: true }
  ] },
  { abr: "qd", aussi: ["q.d."], sens: [
    { nom: "Chaque Jour", texte: "Du latin « quaque die ». Indique de prendre un médicament tous les jours.", type: "Médication", specialite: "Général", anglais: "Once Daily", verifie: true }
  ] },
  { abr: "QI", aussi: ["Q.I."], sens: [
    { nom: "Quotient Intellectuel", texte: "Résultat d'un test qui mesure certaines capacités de raisonnement.", type: "Examen", specialite: "Psychiatrie", anglais: "Intelligence Quotient (IQ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=quotient%20intellectuel" }
  ] },
  { abr: "QID", aussi: ["Q.I.D."], sens: [
    { nom: "Quadrant Inférieur Droit", texte: "Quart du bas à droite, pour situer un problème au sein ou au ventre.", type: "Anatomie", specialite: "Général", anglais: "Right Lower Quadrant (RLQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "qid", aussi: ["q.i.d.", "QID"], sens: [
    { nom: "Quatre Fois par Jour", texte: "Du latin « quater in die ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Four Times a Day (QID)", verifie: true }
  ] },
  { abr: "QIE", aussi: ["Q.I.E."], sens: [
    { nom: "Quadrant Inférieur Externe", texte: "Quart du sein, en bas et du côté de l'aisselle.", type: "Anatomie", specialite: "Gynécologie", anglais: "Lower Outer Quadrant (LOQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "QIG", aussi: ["Q.I.G."], sens: [
    { nom: "Quadrant Inférieur Gauche", texte: "Quart du bas à gauche, pour situer un problème au ventre.", type: "Anatomie", specialite: "Général", anglais: "Left Lower Quadrant (LLQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "QII", aussi: ["Q.I.I."], sens: [
    { nom: "Quadrant Inférieur Interne", texte: "Quart du sein, en bas et du côté du milieu de la poitrine.", type: "Anatomie", specialite: "Gynécologie", anglais: "Lower Inner Quadrant (LIQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "qn", aussi: ["q.n."], sens: [
    { nom: "Chaque Nuit", texte: "Du latin « quaque nocte ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Every Night", verifie: true }
  ] },
  { abr: "QNS", aussi: ["q.n.s."], sens: [
    { nom: "Quantité Non Suffisante", texte: "Il n'y a pas assez de sang ou d'urine pour faire l'analyse.", type: "Labos", specialite: "Général", anglais: "Quantity Not Sufficient (QNS)", verifie: true }
  ] },
  { abr: "qq.", sens: [
    { nom: "Quelques", texte: "Un petit nombre.", type: "Général", specialite: "Général", anglais: "A Few", verifie: true }
  ] },
  { abr: "qs", aussi: ["q.s.", "QS"], sens: [
    { nom: "Quantité Suffisante", texte: "Assez de produit pour compléter une préparation ou un traitement.", type: "Médication", specialite: "Général", anglais: "Sufficient Quantity (q.s.)", verifie: true }
  ] },
  { abr: "QSD", aussi: ["Q.S.D."], sens: [
    { nom: "Quadrant Supérieur Droit", texte: "Quart du haut à droite du ventre. Le foie s'y trouve.", type: "Anatomie", specialite: "Général", anglais: "Right Upper Quadrant (RUQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "QSE", aussi: ["Q.S.E."], sens: [
    { nom: "Quadrant Supéro-Externe", texte: "Quart du sein, en haut et du côté de l'aisselle.", type: "Anatomie", specialite: "Gynécologie", anglais: "Upper Outer Quadrant (UOQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "QSG", aussi: ["Q.S.G."], sens: [
    { nom: "Quadrant Supérieur Gauche", texte: "Quart du haut à gauche du ventre. La rate s'y trouve.", type: "Anatomie", specialite: "Général", anglais: "Left Upper Quadrant (LUQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "QSI", aussi: ["Q.S.I."], sens: [
    { nom: "Quadrant Supéro-Interne", texte: "Quart du sein, en haut et du côté du milieu de la poitrine.", type: "Anatomie", specialite: "Gynécologie", anglais: "Upper Inner Quadrant (UIQ)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/quadrant/65402" }
  ] },
  { abr: "QT", aussi: ["Q-T"], sens: [
    { nom: "Espace Entre l'Onde Q et l'Onde T", texte: "Mesure de l'électrocardiogramme. S'il est trop long, le rythme du cœur peut devenir dangereux.", type: "Examen", specialite: "Cardiologie", anglais: "QT Interval", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intervalle%20QT" }
  ] },
  { abr: "quad.", aussi: ["Quadr."], sens: [
    { nom: "Quadriplégique", texte: "Dont les bras et les jambes sont paralysés.", type: "Diagnostic", specialite: "Neurologie", anglais: "Quadriplegic", appele: "tétraplégique", verifie: true }
  ] },

  /* ----- Les mots de la lettre Q : des termes qui ne sont pas des abréviations ----- */

  { abr: "Quadranopsie supérieure", sens: [
    { nom: "Perte du Quart du Haut de la Vision", texte: "Comme une pointe de tarte qui manque (en anglais : « pie in the sky »). Elle vient d'une lésion du cerveau.", type: "Diagnostic", specialite: "Ophtalmologie", verifie: true }
  ] },


  /* ===== 18 — LETTRE R ===== */

  { abr: "R", aussi: ["R.", "r"], sens: [
    { nom: "Respiration", texte: "Faire entrer et sortir l'air des poumons.", type: "Examen", specialite: "Pneumologie", anglais: "Respiration (R)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=respiration" },
    { nom: "Röntgen", texte: "Ancienne unité qui mesure les radiations.", type: "Général", specialite: "Général", anglais: "Roentgen (R)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/r%c3%b6ntgen/69853" },
    { nom: "Régime", texte: "Façon de manger choisie pour la santé.", type: "Général", specialite: "Général", anglais: "Diet", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9gime" },
    { nom: "Région", texte: "Partie du corps ou d'un territoire.", type: "Anatomie", specialite: "Général", anglais: "Region", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9gion" },
    { nom: "Résistance", texte: "Capacité d'un microbe à survivre à un antibiotique, ou opposition au passage de l'air ou du sang.", type: "Général", specialite: "Général", anglais: "Resistance (R)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9sistance" }
  ] },
  { abr: "RA", aussi: ["R.A."], sens: [
    { nom: "Facteur Rhumatoïde", texte: "Anticorps recherché dans le sang, surtout pour la polyarthrite rhumatoïde. On écrit aussi « FR ».", type: "Labos", specialite: "Rhumatologie", anglais: "Rheumatoid Factor (RF)", appele: "FR", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=facteur%20rhumato%C3%AFde" },
    { nom: "Raison d'Admission", texte: "Problème qui a mené à l'hospitalisation.", type: "Administratif", specialite: "Général", anglais: "Reason for Admission", verifie: true },
    { nom: "Réflexe Achilléen", texte: "Mouvement du pied quand on frappe doucement le tendon d'Achille.", type: "Examen", specialite: "Neurologie", anglais: "Ankle Jerk", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9flexe%20achill%C3%A9en" },
    { nom: "Réserve Alcaline", texte: "Capacité du sang à neutraliser l'acide.", type: "Labos", specialite: "Néphrologie", anglais: "Alkali Reserve", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9serve%20alcaline" },
    { nom: "Rétrécissement Aortique", texte: "Valve du cœur trop serrée, qui laisse mal passer le sang vers le corps.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Aortic Stenosis (AS)", appele: "sténose aortique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9tr%C3%A9cissement%20aortique" }
  ] },
  { abr: "Ra", sens: [
    { nom: "Radium", texte: "Métal radioactif, autrefois utilisé contre le cancer.", type: "Général", specialite: "Hémato-Onco", anglais: "Radium (Ra)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radium" }
  ] },
  { abr: "RAA", aussi: ["R.A.A."], sens: [
    { nom: "Rhumatisme Articulaire Aigu", texte: "Maladie qui suit une infection de la gorge non traitée. Elle touche les articulations et parfois le cœur.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Acute Rheumatic Fever (ARF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhumatisme%20articulaire%20aigu" }
  ] },
  { abr: "RAAA", aussi: ["R.A.A.A."], sens: [
    { nom: "Résection d'un Anévrisme de l'Aorte Abdominale", texte: "Opération qui répare une artère gonflée dans le ventre.", type: "Intervention", specialite: "CCVT", anglais: "Abdominal Aortic Aneurysm Repair (AAA Repair)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9vrysme%20de%20l%27aorte%20abdominale" }
  ] },
  { abr: "RAAT", aussi: ["R.A.A.T."], sens: [
    { nom: "Résection d'un Anévrisme de l'Aorte Thoracique", texte: "Opération qui répare une artère gonflée dans la poitrine.", type: "Intervention", specialite: "CCVT", anglais: "Thoracic Aortic Aneurysm Repair (TAA Repair)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=an%C3%A9vrysme%20de%20l%27aorte" }
  ] },
  { abr: "RAD", aussi: ["R.A.D."], sens: [
    { nom: "Retour À Domicile", texte: "La personne quitte l'hôpital et rentre chez elle.", type: "Administratif", specialite: "Général", anglais: "Discharge Home", verifie: true }
  ] },
  { abr: "RAM", aussi: ["R.A.M."], sens: [
    { nom: "Rupture Artificielle des Membranes", texte: "Le soignant crève les eaux, pour aider l'accouchement.", type: "Intervention", specialite: "Gynécologie", anglais: "Artificial Rupture of Membranes (AROM)", appelee: "amniotomie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=amniotomie" },
    { nom: "Réanimation", texte: "Soins donnés pour ramener les fonctions vitales, comme la respiration.", type: "Intervention", specialite: "Général", anglais: "Resuscitation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9animation" }
  ] },
  { abr: "RAMQ", sens: [
    { nom: "Régie de l'Assurance Maladie du Québec", texte: "Organisme qui gère la carte-soleil et paie les soins couverts.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "RAN", aussi: ["R.A.N."], sens: [
    { nom: "Rien À Noter", texte: "Aucun problème trouvé.", type: "Général", specialite: "Général", anglais: "Nothing to Note", verifie: true }
  ] },
  { abr: "RAP", aussi: ["R.A.P."], sens: [
    { nom: "Rétrécissement de l'Artère Pulmonaire", texte: "L'artère qui va du cœur aux poumons est trop serrée.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Pulmonary Artery Stenosis", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/maladies-des-valvules-cardiaques/st%C3%A9nose-pulmonaire" }
  ] },
  { abr: "RAS", aussi: ["R.A.S."], sens: [
    { nom: "Rien À Signaler", texte: "Aucun problème trouvé.", type: "Général", specialite: "Général", anglais: "Nothing to Report", verifie: true },
    { nom: "Résection Antérieure du Sigmoïde", texte: "Opération qui enlève la dernière partie du gros intestin.", type: "Intervention", specialite: "Gastrologie", anglais: "Anterior Resection", verifie: true }
  ] },
  { abr: "RB", aussi: ["R.B."], sens: [
    { nom: "Repas Baryté", texte: "Radiographie de l'estomac, après avoir bu un liquide qui se voit aux rayons X.", type: "Examen", specialite: "Gastrologie", anglais: "Barium Meal", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=transit%20oesogastroduod%C3%A9nal" }
  ] },
  { abr: "RC", aussi: ["R.C.", "r. card."], sens: [
    { nom: "Rachis Cervical", texte: "Partie de la colonne située dans le cou.", type: "Anatomie", specialite: "Orthopédie", anglais: "Cervical Spine (C-Spine)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rachis%20cervical" },
    { nom: "Raison de Consultation", texte: "Problème qui amène la personne à consulter.", type: "Administratif", specialite: "Général", anglais: "Chief Complaint (CC)", verifie: true },
    { nom: "Rhumatisme Cardiaque", texte: "Valves du cœur abîmées après un rhumatisme articulaire aigu.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Rheumatic Heart Disease (RHD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhumatisme%20articulaire%20aigu" },
    { nom: "Rythme Cardiaque", texte: "Nombre et régularité des battements du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Heart Rhythm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20cardiaque" }
  ] },
  { abr: "RCD", aussi: ["R.C.D."], sens: [
    { nom: "Rebord Costal Droit", texte: "Bord du bas des côtes, à droite. Sert de repère pour mesurer le foie.", type: "Anatomie", specialite: "Gastrologie", anglais: "Right Costal Margin (RCM)", verifie: true }
  ] },
  { abr: "RCG", aussi: ["R.C.G."], sens: [
    { nom: "Rebord Costal Gauche", texte: "Bord du bas des côtes, à gauche. Sert de repère pour mesurer la rate.", type: "Anatomie", specialite: "Gastrologie", anglais: "Left Costal Margin (LCM)", verifie: true }
  ] },
  { abr: "RCH", aussi: ["R.C.H."], sens: [
    { nom: "RectoColite Hémorragique", texte: "Inflammation de longue durée du gros intestin, avec diarrhée et sang. Au Québec, on dit surtout « colite ulcéreuse ».", type: "Diagnostic", specialite: "Gastrologie", anglais: "Ulcerative Colitis (UC)", appelee: "colite ulcéreuse", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rectocolite%20h%C3%A9morragique" }
  ] },
  { abr: "RCIU", aussi: ["R.C.I.U."], sens: [
    { nom: "Retard de Croissance Intra-Utérin", texte: "Bébé qui ne grossit pas assez pendant la grossesse.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Intrauterine Growth Restriction (IUGR)", verifie: true }
  ] },
  { abr: "RCM", aussi: ["R.C.M."], sens: [
    { nom: "Routine de Chirurgie Majeure", texte: "Analyses et examens faits avant une grande opération.", type: "Examen", specialite: "Général", anglais: "Major Surgery Workup", verifie: true }
  ] },
  { abr: "RCN", aussi: ["R.C.N."], sens: [
    { nom: "Rythme Cardiaque Normal", texte: "Le cœur bat à une vitesse et d'une façon normales.", type: "Examen", specialite: "Cardiologie", anglais: "Normal Heart Rhythm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20cardiaque" }
  ] },
  { abr: "RCR", aussi: ["R.C.R."], sens: [
    { nom: "Rythme Cardiaque Régulier", texte: "Les battements du cœur sont réguliers.", type: "Examen", specialite: "Cardiologie", anglais: "Regular Heart Rhythm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20cardiaque" },
    { nom: "Réanimation CardioRespiratoire", texte: "Pressions sur la poitrine et respirations, quand le cœur s'arrête.", type: "Intervention", specialite: "Cardiologie", anglais: "Cardiopulmonary Resuscitation (CPR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9animation%20cardiorespiratoire" }
  ] },
  { abr: "RD", aussi: ["R.D."], sens: [
    { nom: "Rachis Dorsal", texte: "Partie du milieu de la colonne, à la hauteur des côtes.", type: "Anatomie", specialite: "Orthopédie", anglais: "Thoracic Spine (T-Spine)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dorsal%20%28rachis%29" },
    { nom: "Rein Droit", texte: "Rein situé du côté droit.", type: "Anatomie", specialite: "Néphrologie", anglais: "Right Kidney (RK)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rein" },
    { nom: "Rétinopathie Diabétique", texte: "Vaisseaux du fond de l'œil abîmés par le diabète. Elle peut faire perdre la vue.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Diabetic Retinopathy (DR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9tinopathie%20diab%C3%A9tique" }
  ] },
  { abr: "rd", aussi: ["RD"], sens: [
    { nom: "Rad", texte: "Ancienne unité de dose de radiation. 100 rads font 1 gray.", type: "Général", specialite: "Hémato-Onco", anglais: "Rad (rd)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rad" }
  ] },
  { abr: "RDS", aussi: ["R.D.S."], sens: [
    { nom: "Revue Des Systèmes", texte: "Questions sur chaque partie du corps, pour ne rien oublier.", type: "Examen", specialite: "Général", anglais: "Review of Systems (ROS)", verifie: true }
  ] },
  { abr: "RDV", aussi: ["R.D.V."], sens: [
    { nom: "RenDez-Vous", texte: "Date et heure prévues pour une consultation.", type: "Administratif", specialite: "Général", anglais: "Appointment (Appt)", verifie: true }
  ] },
  { abr: "Réf.", aussi: ["re.", "RE"], sens: [
    { nom: "Référence", texte: "Envoi vers un autre professionnel, ou source d'une information.", type: "Administratif", specialite: "Général", anglais: "Referral", verifie: true }
  ] },
  { abr: "rect.", sens: [
    { nom: "Rectal", texte: "Qui concerne le rectum, la fin du gros intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Rectal", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rectal" }
  ] },
  { abr: "rég.", aussi: ["REG"], sens: [
    { nom: "Régulier", texte: "Qui a un rythme stable.", type: "Général", specialite: "Général", anglais: "Regular", verifie: true }
  ] },
  { abr: "REM", aussi: ["R.E.M."], sens: [
    { nom: "Mouvements Oculaires Rapides", texte: "Partie du sommeil où l'on rêve, avec des mouvements rapides des yeux.", type: "Examen", specialite: "Neurologie", anglais: "Rapid Eye Movement (REM)", appele: "MOR, sommeil paradoxal", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sommeil" }
  ] },
  { abr: "rép.", aussi: ["rept."], sens: [
    { nom: "Répéter", texte: "Faire de nouveau ; renouveler une ordonnance.", type: "Médication", specialite: "Général", anglais: "Repeat", verifie: true }
  ] },
  { abr: "resp.", aussi: ["RESP."], sens: [
    { nom: "Respiration", texte: "Qui concerne l'air et les poumons. Veut aussi dire « respiratoire ».", type: "Général", specialite: "Pneumologie", anglais: "Respiration", appelee: "respiratoire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=respiration" }
  ] },
  { abr: "RFC", aussi: ["R.F.C."], sens: [
    { nom: "Réaction de Fixation du Complément", texte: "Ancien test de laboratoire qui cherche des anticorps.", type: "Labos", specialite: "Immuno-Allergie", anglais: "Complement Fixation Test (CFT)", verifie: true }
  ] },
  { abr: "RG", aussi: ["R.G."], sens: [
    { nom: "Rein Gauche", texte: "Rein situé du côté gauche.", type: "Anatomie", specialite: "Néphrologie", anglais: "Left Kidney (LK)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rein" }
  ] },
  { abr: "RGCH", sens: [
    { nom: "Réaction du Greffon Contre l'Hôte", texte: "Complication d'une greffe de moelle : les cellules du donneur attaquent le corps de la personne greffée.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Graft-Versus-Host Disease (GVHD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9action%20du%20greffon%20contre%20l%27h%C3%B4te" }
  ] },
  { abr: "RGO", aussi: ["R.G.O."], sens: [
    { nom: "Reflux Gastro-Œsophagien", texte: "Le contenu acide de l'estomac remonte et brûle.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Gastroesophageal Reflux Disease (GERD)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-digestifs/maladies-de-l-%C5%93sophage-et-de-la-d%C3%A9glutition/reflux-gastro-%C5%93sophagien-rgo" }
  ] },
  { abr: "Rh", aussi: ["RH"], sens: [
    { nom: "Facteur Rhésus", texte: "Marqueur des globules rouges. Il explique le + ou le − du groupe sanguin.", type: "Labos", specialite: "Hémato-Onco", anglais: "Rhesus Factor (Rh)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=facteur%20Rh%C3%A9sus" }
  ] },
  { abr: "Rh+", sens: [
    { nom: "Facteur Rhésus Positif", texte: "Les globules rouges portent le marqueur rhésus.", type: "Labos", specialite: "Hémato-Onco", anglais: "Rh-Positive", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=facteur%20Rh%C3%A9sus" }
  ] },
  { abr: "Rh-", sens: [
    { nom: "Facteur Rhésus Négatif", texte: "Les globules rouges n'ont pas le marqueur rhésus. Important pendant la grossesse.", type: "Labos", specialite: "Hémato-Onco", anglais: "Rh-Negative", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=facteur%20Rh%C3%A9sus" }
  ] },
  { abr: "RHJ", aussi: ["R.H.J."], sens: [
    { nom: "Reflux HépatoJugulaire", texte: "Veines du cou qui gonflent quand on appuie sur le foie. Peut indiquer une insuffisance cardiaque.", type: "Examen", specialite: "Cardiologie", anglais: "Hepatojugular Reflux (HJR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=reflux%20h%C3%A9patojugulaire" }
  ] },
  { abr: "RICEN", sens: [
    { nom: "Repos, Glace, Compression, Élévation, Anti-Inflammatoire", texte: "Premiers soins d'une entorse ou d'un coup.", type: "Intervention", specialite: "Orthopédie", anglais: "Rest, Ice, Compression, Elevation, NSAID (RICEN)", verifie: true }
  ] },
  { abr: "RIND", aussi: ["R.I.N.D."], sens: [
    { nom: "Déficit Neurologique Ischémique Réversible", texte: "Ancien nom d'un petit AVC dont les signes disparaissent en quelques jours.", type: "Diagnostic", specialite: "Neurologie", anglais: "Reversible Ischemic Neurological Deficit (RIND)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=accident%20isch%C3%A9mique%20c%C3%A9r%C3%A9bral%20transitoire" }
  ] },
  { abr: "RIV", aussi: ["R.I.V."], sens: [
    { nom: "Rythme IdioVentriculaire", texte: "Le cœur bat lentement, commandé par le bas du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Idioventricular Rhythm (IVR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20idioventriculaire" }
  ] },
  { abr: "RIVA", aussi: ["R.I.V.A."], sens: [
    { nom: "Rythme IdioVentriculaire Accéléré", texte: "Rythme commandé par le bas du cœur, souvent vu quand une artère vient d'être débouchée.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Accelerated Idioventricular Rhythm (AIVR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20idioventriculaire" }
  ] },
  { abr: "r. jonct.", sens: [
    { nom: "Rythme Jonctionnel", texte: "Les battements sont commandés par le milieu du cœur, et non par le haut.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Junctional Rhythm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20jonctionnel" }
  ] },
  { abr: "RL", aussi: ["R.L."], sens: [
    { nom: "Rachis Lombaire", texte: "Partie du bas de la colonne.", type: "Anatomie", specialite: "Orthopédie", anglais: "Lumbar Spine (L-Spine)", verifie: true }
  ] },
  { abr: "RLS", aussi: ["R.L.S."], sens: [
    { nom: "Rachis LomboSacré", texte: "Bas de la colonne et sacrum.", type: "Anatomie", specialite: "Orthopédie", anglais: "Lumbosacral Spine (LS Spine)", verifie: true }
  ] },
  { abr: "RM", aussi: ["R.M."], sens: [
    { nom: "Rétrécissement Mitral", texte: "Valve du cœur trop serrée, entre les deux cavités gauches.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Mitral Stenosis (MS)", appele: "sténose mitrale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9tr%C3%A9cissement%20mitral" }
  ] },
  { abr: "RMI", sens: [
    { nom: "Reconstruction Mammaire Immédiate", texte: "Le sein est refait pendant la même opération que son ablation.", type: "Intervention", specialite: "Gynécologie", anglais: "Immediate Breast Reconstruction (IBR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=reconstruction%20mammaire" }
  ] },
  { abr: "RMN", aussi: ["R.M.N."], sens: [
    { nom: "Résonance Magnétique Nucléaire", texte: "Ancien nom de l'IRM, un examen fait avec un gros aimant.", type: "Examen", specialite: "Général", anglais: "Nuclear Magnetic Resonance (NMR)", appelee: "IRM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9sonance%20magn%C3%A9tique%20nucl%C3%A9aire" }
  ] },
  { abr: "RN", aussi: ["R.N."], sens: [
    { nom: "Rythme Nodal", texte: "Ancien nom du rythme jonctionnel : les battements sont commandés par le milieu du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Nodal Rhythm", appele: "rythme jonctionnel", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20jonctionnel" },
    { nom: "Résultat Négatif", texte: "Le test n'a pas trouvé ce qu'il cherchait.", type: "Labos", specialite: "Général", anglais: "Negative Result", verifie: true }
  ] },
  { abr: "R/O", aussi: ["R.O."], sens: [
    { nom: "À Éliminer", texte: "De l'anglais « rule out ». Maladie que l'on veut vérifier pour l'écarter.", type: "Général", specialite: "Général", anglais: "Rule Out (R/O)", verifie: true }
  ] },
  { abr: "RO", aussi: ["R.O."], sens: [
    { nom: "Région Ombilicale", texte: "Partie du ventre autour du nombril.", type: "Anatomie", specialite: "Gastrologie", anglais: "Umbilical Region", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9gion%20ombilicale" }
  ] },
  { abr: "ROFI", aussi: ["R.O.F.I."], sens: [
    { nom: "Réduction Ouverte avec Fixation Interne", texte: "Opération qui replace un os cassé et le fixe avec des plaques ou des vis.", type: "Intervention", specialite: "Orthopédie", anglais: "Open Reduction and Internal Fixation (ORIF)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ost%C3%A9osynth%C3%A8se" }
  ] },
  { abr: "ROH", sens: [
    { nom: "Alcool", texte: "Formule chimique de l'alcool. Sert à noter la consommation d'alcool.", type: "Général", specialite: "Psychiatrie", anglais: "Alcohol (EtOH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=alcool" }
  ] },
  { abr: "Rot. ext.", sens: [
    { nom: "Rotation Externe", texte: "Tourner un bras ou une jambe vers l'extérieur.", type: "Examen", specialite: "Orthopédie", anglais: "External Rotation (ER)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rotation" }
  ] },
  { abr: "Rot. int.", aussi: ["Ro. int."], sens: [
    { nom: "Rotation Interne", texte: "Tourner un bras ou une jambe vers l'intérieur.", type: "Examen", specialite: "Orthopédie", anglais: "Internal Rotation (IR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rotation" }
  ] },
  { abr: "RoTx", aussi: ["R.O.R.X.", "RoRx"], sens: [
    { nom: "Radiothérapie", texte: "Traitement du cancer par des rayons.", type: "Intervention", specialite: "Hémato-Onco", anglais: "Radiotherapy (RT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radioth%C3%A9rapie" }
  ] },
  { abr: "ROT", aussi: ["R.O.T."], sens: [
    { nom: "Réflexe OstéoTendineux", texte: "Mouvement automatique quand on frappe doucement un tendon, par exemple sous le genou.", type: "Examen", specialite: "Neurologie", anglais: "Deep Tendon Reflex (DTR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9flexe%20ost%C3%A9otendineux" }
  ] },
  { abr: "RP", aussi: ["R.P."], sens: [
    { nom: "RhinoPharyngien", texte: "Qui concerne l'arrière du nez et le haut de la gorge.", type: "Anatomie", specialite: "ORL", anglais: "Nasopharyngeal (NP)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/rhinopharynx/69266" },
    { nom: "Rénine Plasmatique", texte: "Enzyme du rein mesurée dans le sang, pour chercher la cause d'une haute pression.", type: "Labos", specialite: "Néphrologie", anglais: "Plasma Renin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9nine" },
    { nom: "Résultat Positif", texte: "Le test a trouvé ce qu'il cherchait.", type: "Labos", specialite: "Général", anglais: "Positive Result", verifie: true },
    { nom: "Rétrécissement Pulmonaire", texte: "La valve entre le cœur et les poumons est trop serrée.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Pulmonary Stenosis (PS)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/maladies-des-valvules-cardiaques/st%C3%A9nose-pulmonaire" }
  ] },
  { abr: "RPA", sens: [
    { nom: "Résidence Privée pour Aînés", texte: "Logement pour personnes âgées, avec des services comme les repas ou l'aide aux soins.", type: "Administratif", specialite: "Gériatrie", anglais: "Private Seniors' Residence", verifie: true }
  ] },
  { abr: "RPDE", sens: [
    { nom: "Rupture de la Poche Des Eaux", texte: "Les eaux sont crevées, avant ou pendant l'accouchement.", type: "Examen", specialite: "Gynécologie", anglais: "Rupture of Membranes (ROM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rupture%20des%20membranes" }
  ] },
  { abr: "RPFP", aussi: ["R.P.F.P."], sens: [
    { nom: "Radiographie Pulmonaire Face et Profil", texte: "Deux radiographies des poumons : de face et de côté.", type: "Examen", specialite: "Pneumologie", anglais: "Chest X-Ray, PA and Lateral", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radiographie%20thoracique" }
  ] },
  { abr: "RPK", aussi: ["R.P.K."], sens: [
    { nom: "Rein PolyKystique", texte: "Rein rempli de kystes, souvent à cause d'une maladie héréditaire.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Polycystic Kidney Disease (PKD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=polykystose%20r%C3%A9nale" }
  ] },
  { abr: "RPM", aussi: ["R.P.M."], sens: [
    { nom: "Rupture Prématurée des Membranes", texte: "Les eaux crèvent avant le début de l'accouchement.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Premature Rupture of Membranes (PROM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rupture%20pr%C3%A9matur%C3%A9e%20des%20membranes" },
    { nom: "Réflexes PhotoMoteurs", texte: "Les pupilles rétrécissent quand on les éclaire.", type: "Examen", specialite: "Ophtalmologie", anglais: "Pupillary Light Reflex (PLR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9flexe%20photomoteur" },
    { nom: "Réflexes PsychoMoteurs", texte: "Réactions qui demandent de penser et de bouger en même temps.", type: "Examen", specialite: "Neurologie", anglais: "Psychomotor Reflexes", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/psychomoteur/64857" }
  ] },
  { abr: "rpm", aussi: ["RPM"], sens: [
    { nom: "Révolutions Par Minute", texte: "Vitesse d'un appareil qui tourne.", type: "Général", specialite: "Général", anglais: "Revolutions per Minute (rpm)", verifie: true }
  ] },
  { abr: "RPMC", aussi: ["R.P.M.C."], sens: [
    { nom: "Réflexes PhotoMoteurs et Cornéens", texte: "Réactions de la pupille à la lumière et de la paupière au toucher de l'œil.", type: "Examen", specialite: "Neurologie", anglais: "Pupillary and Corneal Reflexes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9flexe%20corn%C3%A9en" }
  ] },
  { abr: "RPN", aussi: ["R.P.N."], sens: [
    { nom: "Réflexes Pupillaires Normaux", texte: "Les pupilles réagissent bien à la lumière.", type: "Examen", specialite: "Neurologie", anglais: "Normal Pupillary Reflexes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9flexe%20photomoteur" }
  ] },
  { abr: "RPPC", aussi: ["R.P.P.C."], sens: [
    { nom: "Respiration en Pression Positive Continue", texte: "Appareil avec masque, qui pousse de l'air sans arrêt pour aider à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Continuous Positive Airway Pressure (CPAP)", appelee: "CPAP", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/apn%C3%A9e-du-sommeil/apn%C3%A9e-du-sommeil" }
  ] },
  { abr: "RPPI", aussi: ["R.P.P.I."], sens: [
    { nom: "Respiration en Pression Positive Intermittente", texte: "Appareil qui pousse de l'air à chaque inspiration, pour aider à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Intermittent Positive Pressure Breathing (IPPB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ventilation%20m%C3%A9canique%20en%20pression%20positive" }
  ] },
  { abr: "RPPM", sens: [
    { nom: "Rupture Prématurée Préterme des Membranes", texte: "Les eaux crèvent avant 37 semaines de grossesse.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Preterm Premature Rupture of Membranes (PPROM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rupture%20pr%C3%A9matur%C3%A9e%20des%20membranes" }
  ] },
  { abr: "RPVP", aussi: ["R.P.V.P."], sens: [
    { nom: "Région Pubo-Vulvo-Périnéale", texte: "Zone du pubis, de la vulve et du périnée.", type: "Anatomie", specialite: "Gynécologie", anglais: "Pubic, Vulvar and Perineal Region", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=p%C3%A9rin%C3%A9e" },
    { nom: "Région Pubo-Vésico-Périnéale", texte: "Zone du pubis, de la vessie et du périnée.", type: "Anatomie", specialite: "Urologie", anglais: "Pubic, Bladder and Perineal Region", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=p%C3%A9rin%C3%A9e" }
  ] },
  { abr: "RR", aussi: ["R.R."], sens: [
    { nom: "Respiration Régulière", texte: "La personne respire à un rythme stable.", type: "Examen", specialite: "Pneumologie", anglais: "Regular Breathing", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=respiration" },
    { nom: "Rythme Respiratoire", texte: "Nombre de respirations par minute.", type: "Examen", specialite: "Pneumologie", anglais: "Respiratory Rate (RR)", appele: "fréquence respiratoire", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fr%C3%A9quence%20respiratoire" }
  ] },
  { abr: "RRO", aussi: ["R.R.O."], sens: [
    { nom: "Vaccin Rougeole, Rubéole, Oreillons", texte: "Vaccin donné aux enfants contre trois maladies.", type: "Médication", specialite: "Pédiatrie", anglais: "Measles, Mumps, Rubella Vaccine (MMR)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/infections/immunisation/vaccin-contre-la-rougeole-les-oreillons-et-la-rub%C3%A9ole" }
  ] },
  { abr: "RRR", aussi: ["R.R.R."], sens: [
    { nom: "Rythme Respiratoire Régulier", texte: "La personne respire à un rythme stable.", type: "Examen", specialite: "Pneumologie", anglais: "Regular Respiratory Rhythm", verifie: true }
  ] },
  { abr: "RS", aussi: ["R.S.", "R-S"], sens: [
    { nom: "Espace Entre l'Onde R et l'Onde S", texte: "Petite mesure sur l'électrocardiogramme.", type: "Examen", specialite: "Cardiologie", anglais: "RS Interval", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=complexe%20QRS" },
    { nom: "Revue des Systèmes", texte: "Questions sur chaque partie du corps, pour ne rien oublier.", type: "Examen", specialite: "Général", anglais: "Review of Systems (ROS)", appelee: "RDS", verifie: true },
    { nom: "Rythme Sinusal", texte: "Rythme normal du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Sinus Rhythm (SR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20sinusal" }
  ] },
  { abr: "RSA", sens: [
    { nom: "Rhinite Saisonnière Allergique", texte: "« Rhume des foins » : nez qui coule et éternuements, à cause du pollen.", type: "Diagnostic", specialite: "Immuno-Allergie", anglais: "Seasonal Allergic Rhinitis (SAR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhinite%20allergique" }
  ] },
  { abr: "RSM", aussi: ["R.S.M."], sens: [
    { nom: "Rupture Spontanée des Membranes", texte: "Les eaux crèvent d'elles-mêmes.", type: "Examen", specialite: "Gynécologie", anglais: "Spontaneous Rupture of Membranes (SROM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rupture%20des%20membranes" },
    { nom: "Résection Sous-Muqueuse", texte: "Opération qui redresse la cloison du nez.", type: "Intervention", specialite: "ORL", anglais: "Submucous Resection (SMR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=septoplastie" },
    { nom: "Résonance Magnétique", texte: "Examen fait avec un gros aimant. L'abréviation courante est « IRM ».", type: "Examen", specialite: "Général", anglais: "Magnetic Resonance Imaging (MRI)", appelee: "IRM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=imagerie%20par%20r%C3%A9sonance%20magn%C3%A9tique" }
  ] },
  { abr: "RSOSi", sens: [
    { nom: "Recherche de Sang Occulte dans les Selles par Test Immunochimique", texte: "Test qui cherche du sang invisible dans les selles, pour dépister le cancer du côlon.", type: "Labos", specialite: "Gastrologie", anglais: "Fecal Immunochemical Test (FIT)", verifie: true }
  ] },
  { abr: "RSPM", aussi: ["R.S.P.M."], sens: [
    { nom: "Rupture Spontanée Prématurée des Membranes", texte: "Les eaux crèvent d'elles-mêmes, avant le début de l'accouchement.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Spontaneous Premature Rupture of Membranes", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rupture%20pr%C3%A9matur%C3%A9e%20des%20membranes" }
  ] },
  { abr: "RSS", aussi: ["R.S.S."], sens: [
    { nom: "Régime Sans Sel", texte: "Alimentation avec très peu de sel, surtout pour le cœur et les reins.", type: "Général", specialite: "Cardiologie", anglais: "Low-Sodium Diet", verifie: true }
  ] },
  { abr: "RSSS", sens: [
    { nom: "Réseau de la Santé et des Services Sociaux", texte: "Ensemble des établissements publics de santé du Québec.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "RSV", aussi: ["R.S.V."], sens: [
    { nom: "Virus Respiratoire Syncytial", texte: "Virus qui cause des rhumes et des bronchiolites, surtout chez le bébé.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Respiratory Syncytial Virus (RSV)", appele: "VRS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=virus%20respiratoire%20syncytial" }
  ] },
  { abr: "RT", aussi: ["R.T."], sens: [
    { nom: "RadioThérapie", texte: "Traitement du cancer par des rayons.", type: "Intervention", specialite: "Hémato-Onco", anglais: "Radiotherapy (RT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radioth%C3%A9rapie" },
    { nom: "Rétrécissement Tricuspidien", texte: "Valve du côté droit du cœur trop serrée.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Tricuspid Stenosis (TS)", verifie: true }
  ] },
  { abr: "RTA", aussi: ["R.T.A."], sens: [
    { nom: "Rapport Tissu-Air", texte: "Calcul utilisé pour préparer une radiothérapie.", type: "Général", specialite: "Hémato-Onco", anglais: "Tissue-Air Ratio (TAR)", verifie: true },
    { nom: "Acidose Tubulaire Rénale", texte: "Les reins n'éliminent pas assez d'acide, et le sang devient trop acide.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Renal Tubular Acidosis (RTA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acidose%20tubulaire%20r%C3%A9nale" }
  ] },
  { abr: "RTAC", aussi: ["R.T.A.C."], sens: [
    { nom: "Réflexe Tonique Asymétrique du Cou", texte: "Quand on tourne la tête du bébé, son bras et sa jambe s'étendent du même côté.", type: "Examen", specialite: "Pédiatrie", anglais: "Asymmetric Tonic Neck Reflex (ATNR)", verifie: true }
  ] },
  { abr: "RTC", aussi: ["R.T.C."], sens: [
    { nom: "Réflexe Tonique du Cou", texte: "Les bras et les jambes du bébé bougent selon la position de son cou.", type: "Examen", specialite: "Pédiatrie", anglais: "Tonic Neck Reflex", verifie: true }
  ] },
  { abr: "RTF", aussi: ["R.T.F."], sens: [
    { nom: "Ressource de Type Familial", texte: "Famille d'accueil ou résidence qui héberge quelques personnes ayant besoin d'aide.", type: "Administratif", specialite: "Général", anglais: "Family-Type Resource", verifie: true }
  ] },
  { abr: "RTL", aussi: ["R.T.L."], sens: [
    { nom: "Réflexe Tonique Labyrinthique", texte: "Le corps du bébé se raidit ou se replie selon la position de sa tête.", type: "Examen", specialite: "Pédiatrie", anglais: "Tonic Labyrinthine Reflex (TLR)", verifie: true }
  ] },
  { abr: "RTP", aussi: ["R.T.P."], sens: [
    { nom: "Radiographie Thoracique (Pulmonaire)", texte: "Image des poumons et du cœur, faite avec des rayons X.", type: "Examen", specialite: "Pneumologie", anglais: "Chest X-Ray (CXR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radiographie%20thoracique" }
  ] },
  { abr: "RTS", sens: [
    { nom: "Réseau Territorial de Services", texte: "Ensemble des services de santé d'un territoire.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "RTU", aussi: ["R.T.U."], sens: [
    { nom: "Résection Trans-Urétrale", texte: "Opération faite par le canal de l'urine, sans ouvrir le ventre.", type: "Intervention", specialite: "Urologie", anglais: "Transurethral Resection (TUR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9section%20transur%C3%A9trale" }
  ] },
  { abr: "RTUP", aussi: ["R.T.U.P."], sens: [
    { nom: "Résection TransUrétrale de la Prostate", texte: "Opération qui enlève une partie de la prostate par le canal de l'urine, pour mieux uriner.", type: "Intervention", specialite: "Urologie", anglais: "Transurethral Resection of the Prostate (TURP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9section%20transur%C3%A9trale%20de%20la%20prostate" }
  ] },
  { abr: "RTUTV", aussi: ["R.T.U.T.V."], sens: [
    { nom: "Résection TransUrétrale d'une Tumeur de la Vessie", texte: "Opération qui enlève une tumeur de la vessie par le canal de l'urine.", type: "Intervention", specialite: "Urologie", anglais: "Transurethral Resection of Bladder Tumor (TURBT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9section%20transur%C3%A9trale" }
  ] },
  { abr: "RTUV", sens: [
    { nom: "Résection TransUrétrale de la Vessie", texte: "Opération qui enlève une partie malade de la paroi de la vessie, par le canal de l'urine.", type: "Intervention", specialite: "Urologie", anglais: "Transurethral Resection of the Bladder", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9section%20transur%C3%A9trale" }
  ] },
  { abr: "RUISSS", sens: [
    { nom: "Réseau Universitaire Intégré de Santé et de Services Sociaux", texte: "Partenariat entre une université et des hôpitaux, pour les soins, l'enseignement et la recherche.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "RV", aussi: ["R.V."], sens: [
    { nom: "RectoVaginal", texte: "Entre le rectum et le vagin. Se dit d'un examen ou d'une fistule.", type: "Anatomie", specialite: "Gynécologie", anglais: "Rectovaginal (RV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rectovaginal" },
    { nom: "Rythme Ventriculaire", texte: "Battements du bas du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Ventricular Rhythm", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rythme%20idioventriculaire" }
  ] },
  { abr: "RVA", aussi: ["R.V.A."], sens: [
    { nom: "Remplacement de la Valve Aortique", texte: "Valve du cœur remplacée par une valve artificielle ou animale.", type: "Intervention", specialite: "Cardiologie", anglais: "Aortic Valve Replacement (AVR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=remplacement%20valvulaire" }
  ] },
  { abr: "RVM", aussi: ["R.V.M."], sens: [
    { nom: "Remplacement de la Valve Mitrale", texte: "Valve du cœur remplacée par une valve artificielle ou animale.", type: "Intervention", specialite: "Cardiologie", anglais: "Mitral Valve Replacement (MVR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=proth%C3%A8se%20valvulaire%20cardiaque" }
  ] },
  { abr: "RVPAP", aussi: ["R.V.P.A.P."], sens: [
    { nom: "Retour Veineux Pulmonaire Anormal Partiel", texte: "Malformation de naissance : certaines veines des poumons arrivent au mauvais endroit du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Partial Anomalous Pulmonary Venous Return (PAPVR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=retour%20veineux%20anormal" }
  ] },
  { abr: "RVPAT", aussi: ["R.V.P.A.T."], sens: [
    { nom: "Retour Veineux Pulmonaire Anormal Total", texte: "Malformation de naissance grave : toutes les veines des poumons arrivent au mauvais endroit du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Total Anomalous Pulmonary Venous Return (TAPVR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=retour%20veineux%20anormal" }
  ] },
  { abr: "RVSQ", sens: [
    { nom: "Rendez-Vous Santé Québec", texte: "Site du gouvernement du Québec pour prendre un rendez-vous médical.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "RVU", aussi: ["R.V.U."], sens: [
    { nom: "Reflux Vésico-Urétéral", texte: "L'urine remonte de la vessie vers les reins, surtout chez l'enfant.", type: "Diagnostic", specialite: "Urologie", anglais: "Vesicoureteral Reflux (VUR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=reflux%20v%C3%A9sico-ur%C3%A9t%C3%A9ror%C3%A9nal" }
  ] },
  { abr: "Rx", aussi: ["RX", "℞", "Px"], sens: [
    { nom: "Prescription", texte: "Papier du médecin pour un médicament, un examen ou un soin.", type: "Médication", specialite: "Général", anglais: "Prescription (Rx)", appelee: "ordonnance", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=prescription" },
    { nom: "Rayon X", texte: "Image de l'intérieur du corps, surtout des os et des poumons.", type: "Examen", specialite: "Général", anglais: "X-Ray", appele: "radiographie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radiographie" },
    { nom: "Traitement", texte: "Ce qui est fait ou donné pour soigner.", type: "Médication", specialite: "Général", anglais: "Treatment (Tx)", appele: "Tx", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/traitement/78979" }
  ] },

  /* ----- Les mots de la lettre R : des termes qui ne sont pas des abréviations ----- */

  { abr: "Réduction", sens: [
    { nom: "Remettre les Morceaux d'un Os Cassé à leur Place", type: "Intervention", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9duction" }
  ] },
  { abr: "Risankizumab", sens: [
    { nom: "Médicament en Piqûre Contre le Psoriasis", texte: "Aussi contre certaines maladies de l'intestin.", type: "Médication", specialite: "Dermatologie", verifie: true }
  ] },
  { abr: "Rachi-", sens: [
    { nom: "Colonne Vertébrale", texte: "Exemple : rachidien, qui concerne la colonne.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Radico-", aussi: ["Radic-"], sens: [
    { nom: "Racine d'un Nerf", texte: "Exemple : radiculite, inflammation de la racine d'un nerf.", type: "Anatomie", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Radiochirurgie", sens: [
    { nom: "Radiation Forte et Très Précise", texte: "Elle vise une petite zone sans abîmer ce qui l'entoure.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radiochirurgie" }
  ] },
  { abr: "Radiographie", sens: [
    { nom: "Image de l'Intérieur du Corps Faite avec des Rayons X", texte: "L'examen ne fait pas mal.", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radiographie" }
  ] },
  { abr: "Radiothérapie", sens: [
    { nom: "Traitement du Cancer par des Rayons", texte: "Les rayons détruisent les cellules malades.", type: "Intervention", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=radioth%C3%A9rapie" }
  ] },
  { abr: "Réaction inflammatoire", sens: [
    { nom: "Réponse du Corps à une Blessure ou à un Microbe", texte: "Rougeur, chaleur, enflure, douleur.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=inflammation" }
  ] },
  { abr: "Rechute", sens: [
    { nom: "Retour d'une Maladie qui Était en Train de Guérir", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rechute" }
  ] },
  { abr: "Récidive", sens: [
    { nom: "Retour d'une Maladie Après la Guérison", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9cidive" }
  ] },
  { abr: "Rectocèle", sens: [
    { nom: "Le Rectum Pousse la Paroi du Vagin Vers l'Avant", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rectoc%C3%A8le" }
  ] },
  { abr: "Recto-", aussi: ["Rect-"], sens: [
    { nom: "Rectum, la Fin du Gros Intestin", texte: "Exemple : rectal.", type: "Anatomie", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Réflexe", sens: [
    { nom: "Réaction Automatique du Corps", texte: "Comme retirer sa main du feu.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9flexe" }
  ] },
  { abr: "Reflux hépato-jugulaire", sens: [
    { nom: "Veines du Cou qui Gonflent Quand On Appuie sur le Foie", texte: "Peut indiquer une insuffisance cardiaque.", type: "Examen", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=reflux%20h%C3%A9patojugulaire" }
  ] },
  { abr: "Régurgitation", sens: [
    { nom: "Retour des Aliments dans la Bouche, Sans Effort", texte: "Se dit aussi du sang qui revient en arrière dans le cœur.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9gurgitation" }
  ] },
  { abr: "Rémission", sens: [
    { nom: "Les Signes de la Maladie Diminuent ou Disparaissent", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/r%c3%a9mission/68016" }
  ] },
  { abr: "Résection", sens: [
    { nom: "Enlever une Partie d'un Organe ou d'un Tissu", texte: "Pendant une opération.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9section" }
  ] },
  { abr: "Rétention", sens: [
    { nom: "Accumulation de Ce qui Devrait Sortir du Corps", texte: "Comme l'urine ou l'eau.", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/r%c3%a9tention/68835" }
  ] },
  { abr: "Rhabdomyolyse", sens: [
    { nom: "Destruction de Muscles, qui Peut Bloquer les Reins", texte: "L'urine devient foncée. C'est une urgence.", type: "Diagnostic", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhabdomyolyse" }
  ] },
  { abr: "Rhinite", sens: [
    { nom: "Inflammation du Nez", texte: "Nez qui coule, bouché ou qui pique.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-nez-de-la-gorge-et-de-l-oreille/troubles-du-nez-et-des-sinus/rhinite" }
  ] },
  { abr: "Rhinite allergique", sens: [
    { nom: "Nez qui Coule et Éternuements Causés par une Allergie", texte: "Par exemple au pollen.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhinite%20allergique" }
  ] },
  { abr: "Rhinite vasomotrice", sens: [
    { nom: "Nez qui Coule Sans Allergie", texte: "Par exemple à cause du froid ou d'une odeur.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhinite%20vasomotrice" }
  ] },
  { abr: "Rhino-", sens: [
    { nom: "Nez", texte: "Exemple : rhinite, inflammation du nez.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Rhinophyma", sens: [
    { nom: "Nez Gros, Rouge et Bosselé", texte: "Causé par une forme de rosacée.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rhinophyma" }
  ] },
  { abr: "Rupture", sens: [
    { nom: "Déchirure Soudaine d'un Vaisseau, d'un Muscle ou d'un Organe", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/rupture/70272" }
  ] },
  { abr: "Rythme nycthéméral", sens: [
    { nom: "Changements du Corps Selon le Jour et la Nuit", texte: "Comme le sommeil.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cycle%20nycth%C3%A9m%C3%A9ral" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-rragie", sens: [
    { nom: "Saignement, Écoulement Soudain", texte: "Exemple : rhinorragie, un saignement de nez.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-rrhée", sens: [
    { nom: "Écoulement", texte: "Exemple : rhinorrhée, le nez qui coule.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 19 — LETTRE S ===== */

  { abr: "S", aussi: ["s."], sens: [
    { nom: "Sensible", texte: "Se dit d'une bactérie que l'antibiotique peut détruire.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Susceptible (S)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=antibiogramme" }
  ] },
  { abr: "s̄", aussi: ["s̅"], sens: [
    { nom: "Sans", texte: "Du latin « sine ».", type: "Général", specialite: "Général", anglais: "Without", verifie: true }
  ] },
  { abr: "S1, S2, etc.", sens: [
    { nom: "Vertèbres Sacrées", texte: "Os du sacrum, entre le bas du dos et le coccyx, numérotés de 1 à 5.", type: "Anatomie", specialite: "Orthopédie", anglais: "Sacral Vertebrae (S1-S5)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sacrum" }
  ] },
  { abr: "SA", aussi: ["S.A."], sens: [
    { nom: "Sino-Auriculaire", texte: "Qui concerne la zone du cœur qui donne le rythme des battements.", type: "Anatomie", specialite: "Cardiologie", anglais: "Sinoatrial (SA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=noeud%20sinusal" },
    { nom: "Spondylarthrite Ankylosante", texte: "Maladie qui enflamme et raidit la colonne et le bassin, souvent chez le jeune adulte.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Ankylosing Spondylitis (AS)", appelee: "SPA", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=spondylarthrite%20ankylosante" },
    { nom: "Sténose Aortique", texte: "Valve du cœur trop serrée, qui laisse mal passer le sang vers le corps.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Aortic Stenosis (AS)", appelee: "rétrécissement aortique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9tr%C3%A9cissement%20aortique" }
  ] },
  { abr: "SAG", aussi: ["S.A.G."], sens: [
    { nom: "Sous Anesthésie Générale", texte: "Pendant que la personne est complètement endormie.", type: "Intervention", specialite: "Anesthésie", anglais: "Under General Anesthesia", verifie: true },
    { nom: "Syndrome d'Allure Grippale", texte: "Fièvre, toux, courbatures et fatigue, comme dans une grippe.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Influenza-Like Illness (ILI)", verifie: true }
  ] },
  { abr: "SAHOS", sens: [
    { nom: "Syndrome d'Apnée et d'Hypopnée Obstructive du Sommeil", texte: "La gorge se ferme pendant le sommeil : la respiration s'arrête par moments.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Obstructive Sleep Apnea (OSA)", appele: "apnée du sommeil", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20d%27apn%C3%A9e%20du%20sommeil" }
  ] },
  { abr: "SAHS", sens: [
    { nom: "Syndrome d'Apnées et d'Hypopnées du Sommeil", texte: "La respiration s'arrête ou ralentit souvent pendant le sommeil.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Sleep Apnea", appele: "apnée du sommeil", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20d%27apn%C3%A9e%20du%20sommeil" }
  ] },
  { abr: "SaO2", aussi: ["SAO2"], sens: [
    { nom: "Saturation en Oxygène", texte: "Part du sang qui transporte de l'oxygène, mesurée dans une artère.", type: "Examen", specialite: "Pneumologie", anglais: "Arterial Oxygen Saturation (SaO2)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=saturation%20du%20sang%20en%20oxyg%C3%A8ne" }
  ] },
  { abr: "SAPA", sens: [
    { nom: "Soutien à l'Autonomie des Personnes Âgées", texte: "Services du réseau de la santé pour aider les personnes âgées.", type: "Administratif", specialite: "Gériatrie", verifie: true }
  ] },
  { abr: "SARM", sens: [
    { nom: "Staphylocoque Aureus Résistant à la Méthicilline", texte: "Bactérie qui résiste à plusieurs antibiotiques. Elle circule surtout dans les hôpitaux.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Methicillin-Resistant Staphylococcus Aureus (MRSA)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/infections/infections-bact%C3%A9riennes-bact%C3%A9ries-gram-positives/infections-%C3%A0-staphylococcus-aureus" }
  ] },
  { abr: "SARO", sens: [
    { nom: "Staphylocoque Aureus Résistant à l'Oxacilline", texte: "Bactérie qui résiste à plusieurs antibiotiques. C'est un autre nom du SARM.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Oxacillin-Resistant Staphylococcus Aureus (ORSA)", appele: "SARM", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/infections/infections-bact%C3%A9riennes-bact%C3%A9ries-gram-positives/infections-%C3%A0-staphylococcus-aureus" }
  ] },
  { abr: "SASC", sens: [
    { nom: "Services d'Aide en Situation de Crise", texte: "Aide rapide pour une personne en détresse psychologique.", type: "Administratif", specialite: "Psychiatrie", verifie: true }
  ] },
  { abr: "SAT", aussi: ["S.A.T."], sens: [
    { nom: "Sérum AntiTétanique", texte: "Anticorps donnés en piqûre pour prévenir le tétanos après une blessure.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Tetanus Antitoxin (TAT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=s%C3%A9rum%20antit%C3%A9tanique" }
  ] },
  { abr: "SBA", sens: [
    { nom: "Sécrétion Basale d'Acide", texte: "Mesure de l'acide fabriqué par l'estomac au repos.", type: "Labos", specialite: "Gastrologie", anglais: "Basal Acid Output (BAO)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20acide" }
  ] },
  { abr: "SBA/SMA", sens: [
    { nom: "Rapport Entre la Sécrétion Basale et la Sécrétion Maximale d'Acide", texte: "Comparaison de l'acide de l'estomac au repos et après stimulation.", type: "Labos", specialite: "Gastrologie", anglais: "BAO/MAO Ratio", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20acide" }
  ] },
  { abr: "SBAU", sens: [
    { nom: "Symptômes du Bas Appareil Urinaire", texte: "Problèmes pour uriner : envies fréquentes, jet faible, fuites.", type: "Diagnostic", specialite: "Urologie", anglais: "Lower Urinary Tract Symptoms (LUTS)", verifie: true }
  ] },
  { abr: "SC", aussi: ["S.C.", "S/C", "sc"], sens: [
    { nom: "Sous-Cutané", texte: "Sous la peau. Façon de donner un médicament, comme l'insuline.", type: "Médication", specialite: "Général", anglais: "Subcutaneous (SC)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/sous-cutan%c3%a9/73799" },
    { nom: "Sans Correction", texte: "Sans lunettes ni lentilles.", type: "Examen", specialite: "Ophtalmologie", anglais: "Without Correction (sc)", verifie: true }
  ] },
  { abr: "SCA", aussi: ["S.C.A."], sens: [
    { nom: "Syndrome Coronarien Aigu", texte: "Manque soudain de sang au cœur, comme dans une crise cardiaque. C'est une urgence.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Acute Coronary Syndrome (ACS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20coronarien%20aigu" }
  ] },
  { abr: "SCC", aussi: ["S.C.C."], sens: [
    { nom: "Syndrome du Canal Carpien", texte: "Nerf coincé au poignet : engourdissement et douleur à la main.", type: "Diagnostic", specialite: "Orthopédie", anglais: "Carpal Tunnel Syndrome (CTS)", appele: "syndrome du tunnel carpien", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20du%20canal%20carpien" }
  ] },
  { abr: "SCD", aussi: ["S.C.D.", "S.C.D"], sens: [
    { nom: "Sous-Clavière Droite", texte: "Artère ou veine située sous la clavicule droite.", type: "Anatomie", specialite: "CCVT", anglais: "Right Subclavian", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20subclavi%C3%A8re" }
  ] },
  { abr: "Sch.", sens: [
    { nom: "Schizophrénie", texte: "Maladie mentale où la personne perd parfois le contact avec la réalité.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Schizophrenia (SCZ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=schizophr%C3%A9nie" }
  ] },
  { abr: "SCI", aussi: ["S.C.I."], sens: [
    { nom: "Syndrome du Côlon Irritable", texte: "Maux de ventre, ballonnements, diarrhée ou constipation, sans lésion de l'intestin.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Irritable Bowel Syndrome (IBS)", appele: "syndrome de l'intestin irritable", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intestin%20irritable%20%28syndrome%20de%20l%27%29" }
  ] },
  { abr: "Scint.", sens: [
    { nom: "Scintigraphie", texte: "Examen qui montre le travail d'un organe, avec un produit légèrement radioactif.", type: "Examen", specialite: "Général", anglais: "Scintigraphy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scintigraphie" }
  ] },
  { abr: "S-clav.", sens: [
    { nom: "Sous-Clavière", texte: "Artère ou veine située sous la clavicule.", type: "Anatomie", specialite: "CCVT", anglais: "Subclavian", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20subclavi%C3%A8re" }
  ] },
  { abr: "SCM", aussi: ["S.C.M."], sens: [
    { nom: "Sterno-Cléido-Mastoïdien", texte: "Muscle du côté du cou, qui fait tourner la tête.", type: "Anatomie", specialite: "ORL", anglais: "Sternocleidomastoid (SCM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=muscle%20sternocl%C3%A9idomasto%C3%AFdien" }
  ] },
  { abr: "SCO", aussi: ["S.C.O."], sens: [
    { nom: "Syndrome Cérébral Organique", texte: "Ancien nom d'une confusion ou d'une perte de mémoire causée par une maladie du cerveau.", type: "Diagnostic", specialite: "Neurologie", anglais: "Organic Brain Syndrome (OBS)", appele: "trouble neurocognitif", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/syndrome-confusionnel-et-d%C3%A9mence/d%C3%A9mence" }
  ] },
  { abr: "Scoto.", sens: [
    { nom: "Scotométrie", texte: "Mesure des taches aveugles dans la vision.", type: "Examen", specialite: "Ophtalmologie", anglais: "Scotometry", verifie: true }
  ] },
  { abr: "SCP", sens: [
    { nom: "Sous-Capsulaire Postérieur", texte: "Derrière le cristallin. Se dit d'un type de cataracte.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Posterior Subcapsular (PSC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cataracte" }
  ] },
  { abr: "SCPD", sens: [
    { nom: "Symptômes Comportementaux et Psychologiques de la Démence", texte: "Agitation, cris, errance, anxiété ou méfiance chez une personne atteinte de démence.", type: "Diagnostic", specialite: "Gériatrie", anglais: "Behavioral and Psychological Symptoms of Dementia (BPSD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9mence" }
  ] },
  { abr: "SCT", sens: [
    { nom: "Syndrome du Choc Toxique", texte: "Réaction grave à une toxine de bactérie : forte fièvre, rougeur de la peau et chute de pression. C'est une urgence.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Toxic Shock Syndrome (TSS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=choc%20toxique" }
  ] },
  { abr: "SCV", aussi: ["S.C.V."], sens: [
    { nom: "Système CardioVasculaire", texte: "Le cœur et les vaisseaux sanguins.", type: "Anatomie", specialite: "Cardiologie", anglais: "Cardiovascular System (CVS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syst%C3%A8me%20cardiovasculaire" }
  ] },
  { abr: "SD", aussi: ["S.D."], sens: [
    { nom: "Système Digestif", texte: "Les organes qui digèrent les aliments, de la bouche à l'anus.", type: "Anatomie", specialite: "Gastrologie", anglais: "Digestive System", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-digestifs/biologie-de-l-appareil-digestif/pr%C3%A9sentation-de-l-appareil-digestif" }
  ] },
  { abr: "SDF", aussi: ["S.D.F."], sens: [
    { nom: "Sans Domicile Fixe", texte: "Personne qui n'a pas de logement.", type: "Général", specialite: "Général", anglais: "Homeless", verifie: true }
  ] },
  { abr: "SDI", aussi: ["S.D.I."], sens: [
    { nom: "Souple, Dépressible, Indolore", texte: "Se dit d'un ventre normal à l'examen : mou et sans douleur.", type: "Examen", specialite: "Gastrologie", anglais: "Soft, Non-Tender", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/palpation/57491" }
  ] },
  { abr: "SDR", aussi: ["S.D.R."], sens: [
    { nom: "Syndrome de Détresse Respiratoire", texte: "Grande difficulté à respirer, avec manque d'oxygène. C'est une urgence.", type: "Diagnostic", specialite: "Pneumologie", anglais: "Respiratory Distress Syndrome (RDS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20de%20d%C3%A9tresse%20respiratoire%20de%20l%27adulte" }
  ] },
  { abr: "sec.", aussi: ["s"], sens: [
    { nom: "Seconde", texte: "Unité de temps. Il y en a 60 dans une minute.", type: "Général", specialite: "Général", anglais: "Second (s)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/seconde/71726" }
  ] },
  { abr: "sécr.", sens: [
    { nom: "Sécrétion", texte: "Liquide fabriqué par le corps, comme la salive ou le mucus.", type: "Général", specialite: "Général", anglais: "Secretion", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=s%C3%A9cr%C3%A9tion" }
  ] },
  { abr: "séd.", aussi: ["SED"], sens: [
    { nom: "Sédimentation", texte: "Prise de sang qui aide à repérer une inflammation.", type: "Labos", specialite: "Hémato-Onco", anglais: "Sedimentation Rate (ESR)", appelee: "VS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitesse%20de%20s%C3%A9dimentation" }
  ] },
  { abr: "SEHO", aussi: ["S.E.H.O."], sens: [
    { nom: "Sclérose, Exsudat, Hémorragie, Œdème", texte: "Quatre signes cherchés au fond de l'œil, surtout en cas de haute pression ou de diabète.", type: "Examen", specialite: "Ophtalmologie", anglais: "Sclerosis, Exudate, Hemorrhage, Edema", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fond%20d%27oeil" }
  ] },
  { abr: "sem.", sens: [
    { nom: "Semaine", texte: "Durée de sept jours.", type: "Général", specialite: "Général", anglais: "Week (wk)", verifie: true }
  ] },
  { abr: "Semi-Fowler", sens: [
    { nom: "Position Demi-Assise", texte: "Couché sur le dos, la tête du lit levée d'environ 30 degrés.", type: "Général", specialite: "Général", anglais: "Semi-Fowler Position", verifie: true }
  ] },
  { abr: "SEP", aussi: ["S.E.P."], sens: [
    { nom: "Sclérose En Plaques", texte: "Maladie où le système de défense attaque les nerfs du cerveau et de la moelle.", type: "Diagnostic", specialite: "Neurologie", anglais: "Multiple Sclerosis (MS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scl%C3%A9rose%20en%20plaques" }
  ] },
  { abr: "SES", aussi: ["S.E.S."], sens: [
    { nom: "Stimulation ÉlectroSystolique", texte: "Petites décharges qui aident le cœur à battre, avec un stimulateur.", type: "Intervention", specialite: "Cardiologie", anglais: "Cardiac Pacing", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stimulation%20cardiaque" }
  ] },
  { abr: "SFA", aussi: ["S.F.A."], sens: [
    { nom: "Artère Fémorale Superficielle", texte: "Grosse artère de la cuisse.", type: "Anatomie", specialite: "CCVT", anglais: "Superficial Femoral Artery (SFA)", appelee: "AFS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20f%C3%A9morale" }
  ] },
  { abr: "SFSA", aussi: ["S.F.S.A."], sens: [
    { nom: "Sortie de Fin de Semaine Autorisée", texte: "La personne hospitalisée peut sortir pour la fin de semaine.", type: "Administratif", specialite: "Général", anglais: "Weekend Pass", verifie: true }
  ] },
  { abr: "SGA", aussi: ["S.G.A."], sens: [
    { nom: "Sans Gras Animal", texte: "Alimentation sans gras venant des animaux.", type: "Général", specialite: "Général", anglais: "No Animal Fat", verifie: true }
  ] },
  { abr: "SGI", aussi: ["S.G.I."], sens: [
    { nom: "Système Gastro-Intestinal", texte: "L'estomac et l'intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Gastrointestinal System", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-digestifs/biologie-de-l-appareil-digestif/pr%C3%A9sentation-de-l-appareil-digestif" },
    { nom: "Sérum Glucosé Isotonique", texte: "Eau sucrée donnée dans une veine.", type: "Médication", specialite: "Général", anglais: "Dextrose 5% in Water (D5W)", verifie: true }
  ] },
  { abr: "SGOT", aussi: ["S.G.O.T."], sens: [
    { nom: "Transaminase Glutamique-Oxaloacétique", texte: "Enzyme qui monte dans le sang quand le foie ou un muscle est abîmé. On écrit maintenant « AST ».", type: "Labos", specialite: "Gastrologie", anglais: "Serum Glutamic Oxaloacetic Transaminase (SGOT)", appelee: "AST, TGO", verifie: true }
  ] },
  { abr: "SGPT", aussi: ["S.G.P.T."], sens: [
    { nom: "Transaminase Glutamique-Pyruvique", texte: "Enzyme qui monte dans le sang quand le foie est abîmé. On écrit maintenant « ALT ».", type: "Labos", specialite: "Gastrologie", anglais: "Serum Glutamic Pyruvic Transaminase (SGPT)", appelee: "ALT, TGP", verifie: true }
  ] },
  { abr: "SGU", aussi: ["S.G.U."], sens: [
    { nom: "Système Génito-Urinaire", texte: "Les organes génitaux et les voies urinaires.", type: "Anatomie", specialite: "Urologie", anglais: "Genitourinary System", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/g%c3%a9nito-urinaire/36586" }
  ] },
  { abr: "SH", aussi: ["S.H."], sens: [
    { nom: "Hormone Somatotrope", texte: "Hormone de l'hypophyse qui fait grandir les enfants.", type: "Labos", specialite: "Endocrinologie", anglais: "Growth Hormone (GH)", appelee: "hormone de croissance", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20de%20croissance" }
  ] },
  { abr: "SHP", aussi: ["S.H.P."], sens: [
    { nom: "Sténose Hypertrophique du Pylore", texte: "La sortie de l'estomac du bébé est trop serrée : il vomit en jet après le boire.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Hypertrophic Pyloric Stenosis", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-infantiles/troubles-gastro-intestinaux-chez-l-enfant/st%C3%A9nose-hypertrophique-du-pylore" }
  ] },
  { abr: "SHS", aussi: ["S.H.S."], sens: [
    { nom: "Souffle HoloSystolique", texte: "Bruit anormal du cœur, qui dure pendant toute sa contraction.", type: "Examen", specialite: "Cardiologie", anglais: "Holosystolic Murmur", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=holosystolique" }
  ] },
  { abr: "SI", aussi: ["S.I."], sens: [
    { nom: "Sacro-Iliaque", texte: "Articulation entre le bas de la colonne et le bassin.", type: "Anatomie", specialite: "Orthopédie", anglais: "Sacroiliac (SI)", verifie: true },
    { nom: "Soins Intensifs", texte: "Unité pour les personnes gravement malades, surveillées sans arrêt.", type: "Administratif", specialite: "Général", anglais: "Intensive Care Unit (ICU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=soins%20intensifs" }
  ] },
  { abr: "SIADH", aussi: ["S.I.A.D.H."], sens: [
    { nom: "Sécrétion Inappropriée d'Hormone Antidiurétique", texte: "Le corps garde trop d'eau, et le sodium du sang devient trop bas.", type: "Diagnostic", specialite: "Endocrinologie", anglais: "Syndrome of Inappropriate Antidiuretic Hormone (SIADH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20de%20s%C3%A9cr%C3%A9tion%20inappropri%C3%A9e%20d%27hormone%20antidiur%C3%A9tique" }
  ] },
  { abr: "SIDA", aussi: ["S.I.D.A."], sens: [
    { nom: "Syndrome d'ImmunoDéficience Acquise", texte: "Stade avancé de l'infection par le VIH : les défenses du corps sont très faibles.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Acquired Immunodeficiency Syndrome (AIDS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20d%27immunod%C3%A9ficience%20acquise" }
  ] },
  { abr: "SIDP", aussi: ["S.I.D.P."], sens: [
    { nom: "Sacro-Iliaque Droite Postérieure", texte: "Position du bébé à l'accouchement : il se présente par les fesses, le sacrum vers l'arrière et la droite de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Sacroposterior (RSP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20si%C3%A8ge" }
  ] },
  { abr: "SIDT", aussi: ["S.I.D.T."], sens: [
    { nom: "Sacro-Iliaque Droite Transverse", texte: "Position du bébé à l'accouchement : il se présente par les fesses, le sacrum vers le côté droit de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Right Sacrotransverse (RST)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20si%C3%A8ge" }
  ] },
  { abr: "SIGA", aussi: ["S.I.G.A."], sens: [
    { nom: "Sacro-Iliaque Gauche Antérieure", texte: "Position du bébé à l'accouchement : il se présente par les fesses, le sacrum vers l'avant et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Sacroanterior (LSA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20si%C3%A8ge" }
  ] },
  { abr: "SIGP", aussi: ["S.I.G.P."], sens: [
    { nom: "Sacro-Iliaque Gauche Postérieure", texte: "Position du bébé à l'accouchement : il se présente par les fesses, le sacrum vers l'arrière et la gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Sacroposterior (LSP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20si%C3%A8ge" }
  ] },
  { abr: "SIGT", aussi: ["S.I.G.T."], sens: [
    { nom: "Sacro-Iliaque Gauche Transverse", texte: "Position du bébé à l'accouchement : il se présente par les fesses, le sacrum vers le côté gauche de la mère.", type: "Examen", specialite: "Gynécologie", anglais: "Left Sacrotransverse (LST)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pr%C3%A9sentation%20du%20si%C3%A8ge" }
  ] },
  { abr: "SIM", sens: [
    { nom: "Suivi Intensif dans le Milieu", texte: "Équipe qui suit de près, chez elle, une personne ayant une maladie mentale grave.", type: "Administratif", specialite: "Psychiatrie", anglais: "Assertive Community Treatment (ACT)", verifie: true }
  ] },
  { abr: "SIMAD", sens: [
    { nom: "Service Intensif de Maintien À Domicile", texte: "Soins donnés à la maison plusieurs fois par semaine, pour éviter l'hôpital.", type: "Administratif", specialite: "Général", verifie: true }
  ] },
  { abr: "SIT", sens: [
    { nom: "Sonde d'InTubation", texte: "Tube placé dans la trachée pour aider la personne à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Endotracheal Tube (ETT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" }
  ] },
  { abr: "SIU", sens: [
    { nom: "Système Intra-Utérin", texte: "Petit appareil placé dans l'utérus, qui libère une hormone pour éviter une grossesse.", type: "Intervention", specialite: "Gynécologie", anglais: "Intrauterine System (IUS)", appele: "stérilet hormonal", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-de-la-femme/planning-familial/dispositifs-intra-ut%C3%A9rins-diu" }
  ] },
  { abr: "SIV", sens: [
    { nom: "Soutien d'Intensité Variable", texte: "Équipe qui suit, dans la communauté, une personne ayant une maladie mentale, selon ses besoins.", type: "Administratif", specialite: "Psychiatrie", anglais: "Flexible Assertive Community Treatment", verifie: true }
  ] },
  { abr: "S/J", sens: [
    { nom: "Sous-Jacent", texte: "Situé en dessous, ou à l'origine d'un problème.", type: "Général", specialite: "Général", anglais: "Underlying", verifie: true }
  ] },
  { abr: "SK", aussi: ["S.K."], sens: [
    { nom: "SKiascopie", texte: "Examen qui mesure la force des lunettes nécessaires, avec une lumière dans l'œil.", type: "Examen", specialite: "Ophtalmologie", anglais: "Retinoscopy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=skiascopie" },
    { nom: "StreptoKinase", texte: "Médicament qui dissout les caillots.", type: "Médication", specialite: "Cardiologie", anglais: "Streptokinase (SK)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=streptokinase" }
  ] },
  { abr: "SL", aussi: ["S.L.", "S/L"], sens: [
    { nom: "SubLingual", texte: "Sous la langue. Façon de prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Sublingual (SL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sublingual" }
  ] },
  { abr: "SLA", aussi: ["S.L.A."], sens: [
    { nom: "Sclérose Latérale Amyotrophique", texte: "Maladie qui détruit peu à peu les nerfs des muscles et cause une paralysie.", type: "Diagnostic", specialite: "Neurologie", anglais: "Amyotrophic Lateral Sclerosis (ALS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scl%C3%A9rose%20lat%C3%A9rale%20amyotrophique" }
  ] },
  { abr: "SLI", aussi: ["S.L.I."], sens: [
    { nom: "Stimulation Lumineuse Intermittente", texte: "Flashs de lumière pendant l'enregistrement du cerveau, pour chercher une épilepsie.", type: "Examen", specialite: "Neurologie", anglais: "Intermittent Photic Stimulation (IPS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stimulation%20lumineuse%20intermittente" }
  ] },
  { abr: "Sloc.", aussi: ["S.L.M."], sens: [
    { nom: "Système Locomoteur", texte: "Les os, les articulations et les muscles, qui servent à bouger.", type: "Anatomie", specialite: "Orthopédie", anglais: "Musculoskeletal System (MSK)", verifie: true }
  ] },
  { abr: "SLPT", sens: [
    { nom: "Syndrome LymphoProlifératif Post-Transplantation", texte: "Trop de globules blancs se forment après une greffe. Cela peut devenir un cancer.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Post-Transplant Lymphoproliferative Disorder (PTLD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20lymphoprolif%C3%A9ratif" }
  ] },
  { abr: "SM", aussi: ["S.M."], sens: [
    { nom: "Sténose Mitrale", texte: "Valve du cœur trop serrée, entre les deux cavités gauches.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Mitral Stenosis (MS)", appelee: "rétrécissement mitral", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=r%C3%A9tr%C3%A9cissement%20mitral" },
    { nom: "Surcharge Médicamenteuse", texte: "Trop de médicament dans le corps, par accident ou volontairement.", type: "Diagnostic", specialite: "Général", anglais: "Medication Overdose", appelee: "surdose", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=surdose" }
  ] },
  { abr: "SMA", sens: [
    { nom: "Artère Mésentérique Supérieure", texte: "Artère qui nourrit presque tout l'intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Superior Mesenteric Artery (SMA)", verifie: true }
  ] },
  { abr: "SMAF", aussi: ["S.M.A.F."], sens: [
    { nom: "Système de Mesure de l'Autonomie Fonctionnelle", texte: "Évaluation québécoise de ce qu'une personne peut faire seule.", type: "Examen", specialite: "Gériatrie", anglais: "Functional Autonomy Measurement System (SMAF)", verifie: true }
  ] },
  { abr: "SMS", aussi: ["S.M.S."], sens: [
    { nom: "Syndrome de Mort Subite du Nouveau-Né", texte: "Décès soudain d'un bébé, souvent pendant son sommeil, sans cause trouvée.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Sudden Infant Death Syndrome (SIDS)", appele: "SMSN", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mort%20subite%20du%20nourrisson" }
  ] },
  { abr: "SMSN", aussi: ["S.M.S.N."], sens: [
    { nom: "Syndrome de Mort Subite du Nourrisson", texte: "Décès soudain d'un bébé de moins d'un an, souvent pendant son sommeil, sans cause trouvée.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Sudden Infant Death Syndrome (SIDS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=mort%20subite%20du%20nourrisson" }
  ] },
  { abr: "SN", aussi: ["S.N."], sens: [
    { nom: "Syndrome Néphrotique", texte: "Les reins laissent passer trop de protéines dans l'urine, et le corps enfle.", type: "Diagnostic", specialite: "Néphrologie", anglais: "Nephrotic Syndrome (NS)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-r%C3%A9naux/troubles-de-la-filtration-r%C3%A9nale/syndrome-n%C3%A9phrotique" },
    { nom: "Système Nerveux", texte: "Le cerveau, la moelle épinière et les nerfs.", type: "Anatomie", specialite: "Neurologie", anglais: "Nervous System (NS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syst%C3%A8me%20nerveux" }
  ] },
  { abr: "SNA", aussi: ["S.N.A."], sens: [
    { nom: "Système Nerveux Autonome", texte: "Nerfs qui règlent sans y penser le cœur, la respiration et la digestion.", type: "Anatomie", specialite: "Neurologie", anglais: "Autonomic Nervous System (ANS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syst%C3%A8me%20nerveux%20autonome" }
  ] },
  { abr: "SNC", aussi: ["S.N.C."], sens: [
    { nom: "Système Nerveux Central", texte: "Le cerveau et la moelle épinière.", type: "Anatomie", specialite: "Neurologie", anglais: "Central Nervous System (CNS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syst%C3%A8me%20nerveux%20central" }
  ] },
  { abr: "SNP", aussi: ["S.N.P."], sens: [
    { nom: "Système Nerveux Périphérique", texte: "Les nerfs situés en dehors du cerveau et de la moelle épinière.", type: "Anatomie", specialite: "Neurologie", anglais: "Peripheral Nervous System (PNS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syst%C3%A8me%20nerveux%20p%C3%A9riph%C3%A9rique" }
  ] },
  { abr: "SNUC", sens: [
    { nom: "Carcinome Indifférencié de la Cavité Nasale", texte: "Cancer rare et agressif du nez et des sinus.", type: "Diagnostic", specialite: "ORL", anglais: "Sinonasal Undifferentiated Carcinoma (SNUC)", verifie: true }
  ] },
  { abr: "SO", aussi: ["S.O.", "s. op.", "s/o"], sens: [
    { nom: "Salle d'Opération", texte: "Salle où se font les opérations.", type: "Administratif", specialite: "Général", anglais: "Operating Room (OR)", verifie: true },
    { nom: "Salpingo-Ovariectomie", texte: "Opération qui enlève une trompe et un ovaire.", type: "Intervention", specialite: "Gynécologie", anglais: "Salpingo-Oophorectomy", verifie: true },
    { nom: "Sans Objet", texte: "Qui ne s'applique pas à la situation.", type: "Général", specialite: "Général", anglais: "Not Applicable (N/A)", verifie: true }
  ] },
  { abr: "SOB", aussi: ["S.O.B."], sens: [
    { nom: "Salpingo-Ovariectomie Bilatérale", texte: "Opération qui enlève les deux trompes et les deux ovaires.", type: "Intervention", specialite: "Gynécologie", anglais: "Bilateral Salpingo-Oophorectomy (BSO)", verifie: true }
  ] },
  { abr: "SOD", aussi: ["S.O.D."], sens: [
    { nom: "Salpingo-Ovariectomie Droite", texte: "Opération qui enlève la trompe et l'ovaire du côté droit.", type: "Intervention", specialite: "Gynécologie", anglais: "Right Salpingo-Oophorectomy (RSO)", verifie: true }
  ] },
  { abr: "SOG", aussi: ["S.O.G."], sens: [
    { nom: "Salpingo-Ovariectomie Gauche", texte: "Opération qui enlève la trompe et l'ovaire du côté gauche.", type: "Intervention", specialite: "Gynécologie", anglais: "Left Salpingo-Oophorectomy (LSO)", verifie: true }
  ] },
  { abr: "sol.", aussi: ["S.O.L."], sens: [
    { nom: "Soluté", texte: "Liquide donné dans une veine ; on écrit aussi « sol. » pour « solution ».", type: "Médication", specialite: "Général", anglais: "IV Solution", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=solut%C3%A9" }
  ] },
  { abr: "SOL", aussi: ["S.O.L."], sens: [
    { nom: "Sommeil à Ondes Lentes", texte: "Partie profonde du sommeil, qui repose le corps.", type: "Examen", specialite: "Neurologie", anglais: "Slow-Wave Sleep (SWS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sommeil" }
  ] },
  { abr: "SOS", aussi: ["S.O.S."], sens: [
    { nom: "Signal de Détresse", texte: "Appel à l'aide, en cas d'urgence.", type: "Général", specialite: "Général", anglais: "Distress Signal (SOS)", verifie: true }
  ] },
  { abr: "S/P", sens: [
    { nom: "Après", texte: "De l'anglais « status post ». S'écrit devant une opération ou une maladie passée.", type: "Général", specialite: "Général", anglais: "Status Post (S/P)", appele: "état après", verifie: true }
  ] },
  { abr: "SP", aussi: ["S.P."], sens: [
    { nom: "Sclérose en Plaques", texte: "Maladie où le système de défense attaque les nerfs du cerveau et de la moelle.", type: "Diagnostic", specialite: "Neurologie", anglais: "Multiple Sclerosis (MS)", appelee: "SEP", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scl%C3%A9rose%20en%20plaques" },
    { nom: "Signes Physiques", texte: "Ce que le soignant voit, entend ou sent en examinant la personne.", type: "Examen", specialite: "Général", anglais: "Physical Signs", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=signe" },
    { nom: "Sérum Physiologique", texte: "Eau salée à 0,9 %, donnée dans une veine ou pour nettoyer une plaie.", type: "Médication", specialite: "Général", anglais: "Normal Saline (NS)", appele: "normal salin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=solut%C3%A9%20physiologique" }
  ] },
  { abr: "SPA", aussi: ["S.P.A.", "SPAA"], sens: [
    { nom: "SPondylarthrite Ankylosante", texte: "Maladie qui enflamme et raidit la colonne et le bassin, souvent chez le jeune adulte.", type: "Diagnostic", specialite: "Rhumatologie", anglais: "Ankylosing Spondylitis (AS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=spondylarthrite%20ankylosante" },
    { nom: "Substances PsychoActives", texte: "Produits qui changent l'humeur ou les pensées, comme l'alcool, le cannabis ou d'autres drogues.", type: "Général", specialite: "Psychiatrie", anglais: "Psychoactive Substances", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=psychotrope" }
  ] },
  { abr: "SPC", aussi: ["S.P.C."], sens: [
    { nom: "Shunt PortoCave", texte: "Passage créé entre deux veines du ventre, pour faire baisser la pression dans le foie.", type: "Intervention", specialite: "Gastrologie", anglais: "Portacaval Shunt", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anastomose%20portocave" }
  ] },
  { abr: "SPM", aussi: ["S.P.M."], sens: [
    { nom: "Syndrome PréMenstruel", texte: "Irritabilité, seins sensibles et ballonnements avant les menstruations.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Premenstrual Syndrome (PMS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20pr%C3%A9menstruel" },
    { nom: "Saignement PostMénopause", texte: "Saignement du vagin après la ménopause. Il faut en chercher la cause.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Postmenopausal Bleeding (PMB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9trorragie" }
  ] },
  { abr: "SpO2", sens: [
    { nom: "Saturation Pulsée en Oxygène", texte: "Part du sang qui transporte de l'oxygène, mesurée avec une pince au doigt.", type: "Examen", specialite: "Pneumologie", anglais: "Peripheral Oxygen Saturation (SpO2)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=oxym%C3%A8tre%20de%20pouls" }
  ] },
  { abr: "SR", aussi: ["S.R."], sens: [
    { nom: "Salle de Réanimation", texte: "Salle de l'urgence pour les personnes en danger de mort.", type: "Administratif", specialite: "Général", anglais: "Resuscitation Room", verifie: true },
    { nom: "Salle de Réveil", texte: "Salle où la personne se réveille après une opération.", type: "Administratif", specialite: "Anesthésie", anglais: "Recovery Room (RR)", verifie: true },
    { nom: "Système Respiratoire", texte: "Le nez, la gorge, les bronches et les poumons.", type: "Anatomie", specialite: "Pneumologie", anglais: "Respiratory System", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-pulmonaires-et-des-voies-a%C3%A9riennes/biologie-des-poumons-et-des-voies-respiratoires/pr%C3%A9sentation-du-syst%C3%A8me-respiratoire" }
  ] },
  { abr: "SRIS", sens: [
    { nom: "Syndrome de Réponse Inflammatoire Systémique", texte: "Réaction de tout le corps à une infection ou à une blessure : fièvre, cœur et respiration rapides.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Systemic Inflammatory Response Syndrome (SIRS)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20de%20r%C3%A9ponse%20inflammatoire%20g%C3%A9n%C3%A9ralis%C3%A9e" }
  ] },
  { abr: "SS", aussi: ["S.S."], sens: [
    { nom: "Gauche", texte: "Côté gauche. Peu courant : « G » est plus clair.", type: "Général", specialite: "Général", anglais: "Left", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gauche" },
    { nom: "Sans Salière", texte: "Repas servi sans sel à ajouter.", type: "Général", specialite: "Cardiologie", anglais: "No Added Salt (NAS)", verifie: true },
    { nom: "Souffle Systolique", texte: "Bruit anormal du cœur, entendu pendant sa contraction.", type: "Examen", specialite: "Cardiologie", anglais: "Systolic Murmur", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=souffle%20systolique" }
  ] },
  { abr: "SSA", aussi: ["S.S.A."], sens: [
    { nom: "Sans Sel Ajouté", texte: "Alimentation sans ajouter de sel, en cuisine ou à table.", type: "Général", specialite: "Cardiologie", anglais: "No Added Salt (NAS)", verifie: true }
  ] },
  { abr: "SSH", aussi: ["S.S.H."], sens: [
    { nom: "Sténose Subaortique Hypertrophique", texte: "Le muscle du cœur est trop épais et gêne la sortie du sang.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Hypertrophic Subaortic Stenosis", appelee: "cardiomyopathie hypertrophique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Cardiomyopathie%20hypertrophique" }
  ] },
  { abr: "SSO", aussi: ["S.S.O."], sens: [
    { nom: "Sphincter Supérieur de l'Œsophage", texte: "Muscle qui ferme le haut de l'œsophage.", type: "Anatomie", specialite: "Gastrologie", anglais: "Upper Esophageal Sphincter (UES)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sphincter%20sup%C3%A9rieur%20de%20l%27oesophage" }
  ] },
  { abr: "SSPT", aussi: ["S.S.P.T."], sens: [
    { nom: "Syndrome de Stress Post-Traumatique", texte: "Peur, cauchemars et souvenirs envahissants après un événement très grave.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Post-Traumatic Stress Disorder (PTSD)", appele: "trouble de stress post-traumatique", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-mentaux/anxi%C3%A9t%C3%A9-et-troubles-associ%C3%A9s-%C3%A0-un-traumatisme-ou-%C3%A0-des-facteurs-de-stress/trouble-de-stress-post-traumatique-tspt" }
  ] },
  { abr: "SSZ", sens: [
    { nom: "SulfaSalaZine", texte: "Médicament contre la polyarthrite et les maladies inflammatoires de l'intestin.", type: "Médication", specialite: "Rhumatologie", anglais: "Sulfasalazine (SSZ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sulfasalazine" }
  ] },
  { abr: "ST", aussi: ["S-T", "S.T."], sens: [
    { nom: "Segment ST", texte: "Partie de l'électrocardiogramme entre l'onde S et l'onde T. Elle change pendant un infarctus.", type: "Examen", specialite: "Cardiologie", anglais: "ST Segment", verifie: true },
    { nom: "Stress Test", texte: "Test du cœur pendant un effort, sur un tapis ou un vélo.", type: "Examen", specialite: "Cardiologie", anglais: "Stress Test (ST)", appele: "épreuve d'effort", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9preuve%20d%27effort" }
  ] },
  { abr: "staph.", sens: [
    { nom: "Staphylocoque", texte: "Bactérie fréquente sur la peau, qui peut causer des infections.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Staphylococcus (Staph)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=staphylocoque" }
  ] },
  { abr: "STAT", aussi: ["stat"], sens: [
    { nom: "Immédiatement", texte: "Du latin « statim ». À faire tout de suite.", type: "Général", specialite: "Général", anglais: "Immediately (STAT)", verifie: true }
  ] },
  { abr: "STC", aussi: ["S.T.C."], sens: [
    { nom: "Stimulation TransCutanée", texte: "Petit courant électrique à travers la peau, pour diminuer la douleur.", type: "Intervention", specialite: "Physiatrie", anglais: "Transcutaneous Electrical Nerve Stimulation (TENS)", appelee: "TENS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neurostimulation" }
  ] },
  { abr: "STEMI", sens: [
    { nom: "Infarctus avec Élévation du Segment ST", texte: "Crise cardiaque où une artère du cœur est complètement bouchée. C'est une urgence.", type: "Diagnostic", specialite: "Cardiologie", anglais: "ST-Elevation Myocardial Infarction (STEMI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=infarctus%20du%20myocarde" }
  ] },
  { abr: "stér.", sens: [
    { nom: "Stérile", texte: "Sans aucun microbe.", type: "Général", specialite: "Général", anglais: "Sterile", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=st%C3%A9rile" }
  ] },
  { abr: "STH", aussi: ["S.T.H."], sens: [
    { nom: "Hormone Somatotrope", texte: "Hormone de l'hypophyse qui fait grandir les enfants.", type: "Labos", specialite: "Endocrinologie", anglais: "Growth Hormone (GH)", appelee: "hormone de croissance", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hormone%20de%20croissance" }
  ] },
  { abr: "SU", aussi: ["S.U."], sens: [
    { nom: "Salle d'Urgence", texte: "Service où l'on soigne les urgences.", type: "Administratif", specialite: "Général", anglais: "Emergency Room (ER)", verifie: true }
  ] },
  { abr: "SUCC", aussi: ["S.U.C.C."], sens: [
    { nom: "SUCCinylcholine", texte: "Médicament qui détend tous les muscles, pour une opération ou une intubation.", type: "Médication", specialite: "Anesthésie", anglais: "Succinylcholine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=suxam%C3%A9thonium" }
  ] },
  { abr: "SUD", aussi: ["S.U.D."], sens: [
    { nom: "Saignement Utérin Dysfonctionnel", texte: "Saignements anormaux de l'utérus, souvent à cause des hormones.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Dysfunctional Uterine Bleeding (DUB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9nom%C3%A9trorragie" }
  ] },
  { abr: "SUNA", sens: [
    { nom: "Céphalée Unilatérale de Courte Durée avec Signes Autonomes", texte: "Douleurs très brèves et très fortes d'un côté de la tête, avec un œil ou un nez qui coule.", type: "Diagnostic", specialite: "Neurologie", anglais: "Short-Lasting Unilateral Neuralgiform Headache Attacks (SUNA)", verifie: true }
  ] },
  { abr: "sup.", sens: [
    { nom: "Supérieur", texte: "Situé plus haut.", type: "Anatomie", specialite: "Général", anglais: "Superior", verifie: true }
  ] },
  { abr: "supp.", sens: [
    { nom: "Suppositoire", texte: "Médicament à placer dans le rectum.", type: "Médication", specialite: "Gastrologie", anglais: "Suppository", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=suppositoire" }
  ] },
  { abr: "SV", aussi: ["S.V."], sens: [
    { nom: "Signes Vitaux", texte: "Pression, pouls, respiration, température et oxygène.", type: "Examen", specialite: "Général", anglais: "Vital Signs (VS)", verifie: true },
    { nom: "Système Visuel", texte: "Les yeux et les parties du cerveau qui servent à voir.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Visual System", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=voies%20optiques" }
  ] },
  { abr: "SVP", aussi: ["S.V.P."], sens: [
    { nom: "S'Il Vous Plaît", texte: "Formule de politesse.", type: "Général", specialite: "Général", anglais: "Please", verifie: true }
  ] },
  { abr: "Swan", aussi: ["SWAN"], sens: [
    { nom: "Cathéter de Swan-Ganz", texte: "Tube passé par une veine jusqu'au cœur et aux poumons, pour mesurer des pressions.", type: "Intervention", specialite: "Cardiologie", anglais: "Swan-Ganz Catheter", verifie: true }
  ] },
  { abr: "Sym.", sens: [
    { nom: "Symétrique", texte: "Pareil des deux côtés.", type: "Général", specialite: "Général", anglais: "Symmetric", verifie: true }
  ] },
  { abr: "sympt.", sens: [
    { nom: "Symptôme", texte: "Ce que la personne ressent, comme une douleur ou une nausée.", type: "Général", specialite: "Général", anglais: "Symptom (Sx)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sympt%C3%B4me" }
  ] },
  { abr: "syst.", aussi: ["SYST."], sens: [
    { nom: "Systolique", texte: "Qui concerne la contraction du cœur. C'est le premier chiffre de la pression.", type: "Examen", specialite: "Cardiologie", anglais: "Systolic", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/systolique/76268" }
  ] },
  { abr: "SZ", aussi: ["S.Z."], sens: [
    { nom: "SchiZophrénie", texte: "Maladie mentale où la personne perd parfois le contact avec la réalité.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Schizophrenia (SCZ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=schizophr%C3%A9nie" }
  ] },

  /* ----- Les mots de la lettre S : des termes qui ne sont pas des abréviations ----- */

  { abr: "Sacro-", sens: [
    { nom: "Sacrum, l'Os au Bas de la Colonne", texte: "Exemple : sacro-iliaque.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Saignée", sens: [
    { nom: "Retrait de Sang par une Veine", texte: "Pour traiter certaines maladies, comme un surplus de fer.", type: "Intervention", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=saign%C3%A9e" }
  ] },
  { abr: "Salmonelle", sens: [
    { nom: "Bactérie qui Cause une Infection de l'Intestin", texte: "Souvent par des œufs ou de la volaille mal cuits. La chaleur la détruit.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=salmonelle" }
  ] },
  { abr: "Salpingite", sens: [
    { nom: "Infection d'une Trompe de l'Utérus", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=salpingite" }
  ] },
  { abr: "Sanguin", sens: [
    { nom: "Qui Concerne le Sang", type: "Général", specialite: "Hémato-Onco", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/sanguin/70851" }
  ] },
  { abr: "Sarcome des tissus mous", sens: [
    { nom: "Cancer Rare des Muscles, du Gras, des Tendons ou des Vaisseaux", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sarcomes%20des%20tissus%20mous" }
  ] },
  { abr: "Sarcopénie", sens: [
    { nom: "Perte de Muscle et de Force", texte: "Surtout avec l'âge.", type: "Diagnostic", specialite: "Gériatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sarcop%C3%A9nie" }
  ] },
  { abr: "Scanner", sens: [
    { nom: "Examen aux Rayons X qui Montre l'Intérieur du Corps en Tranches", texte: "Il ne fait pas mal. On dit aussi « tomodensitométrie » (TDM).", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" }
  ] },
  { abr: "Scapulo-", aussi: ["Scapul-"], sens: [
    { nom: "Omoplate, Épaule", texte: "Exemple : scapulaire.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Scarlatine", sens: [
    { nom: "Infection par un Streptocoque, Surtout Chez l'Enfant", texte: "Mal de gorge, fièvre et peau rouge et rugueuse.", type: "Diagnostic", specialite: "Pédiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scarlatine" }
  ] },
  { abr: "Schizocyte", sens: [
    { nom: "Morceau de Globule Rouge Brisé, Vu au Microscope", type: "Labos", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=schizocyte" }
  ] },
  { abr: "Scintigraphie par MIBG", sens: [
    { nom: "Examen avec un Produit Légèrement Radioactif", texte: "Il cherche certaines tumeurs, comme le neuroblastome.", type: "Examen", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=scintigraphie" }
  ] },
  { abr: "Sclérose tubéreuse de Bourneville", sens: [
    { nom: "Maladie Génétique qui Cause des Tumeurs Bénignes dans Plusieurs Organes", texte: "Et souvent de l'épilepsie.", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/probl%C3%A8mes-de-sant%C3%A9-infantiles/syndromes-neurocutan%C3%A9s-chez-l-enfant/scl%C3%A9rose-tub%C3%A9reuse-de-bourneville" }
  ] },
  { abr: "Secousses musculaires", sens: [
    { nom: "Mouvements Brusques et Involontaires des Muscles", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/troubles-du-mouvement/myoclonie" }
  ] },
  { abr: "Sécrétions", sens: [
    { nom: "Liquides Fabriqués par le Corps", texte: "Comme la salive ou le mucus.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=s%C3%A9cr%C3%A9tion" }
  ] },
  { abr: "Sédatif", sens: [
    { nom: "Médicament qui Calme ou Endort", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=s%C3%A9datif" }
  ] },
  { abr: "Sédation", sens: [
    { nom: "Calmer ou Endormir une Personne avec un Médicament", type: "Intervention", specialite: "Anesthésie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=s%C3%A9dation" }
  ] },
  { abr: "Selle", sens: [
    { nom: "Matière Évacuée par l'Anus", texte: "On dit « aller à la selle ».", type: "Général", specialite: "Gastrologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/selle/71908" }
  ] },
  { abr: "Sepsis", sens: [
    { nom: "Réaction Grave du Corps à une Infection, qui Abîme les Organes", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sepsis" }
  ] },
  { abr: "Septo-", aussi: ["Sept-"], sens: [
    { nom: "Cloison", texte: "Exemple : septoplastie, opération de la cloison du nez.", type: "Anatomie", specialite: "Général", verifie: true }
  ] },
  { abr: "Séquelle", sens: [
    { nom: "Problème qui Reste Après une Maladie ou une Blessure", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=s%C3%A9quelle" }
  ] },
  { abr: "Sevrage", sens: [
    { nom: "Arrêt d'une Drogue, de l'Alcool ou d'un Médicament", texte: "Se dit aussi de l'arrêt de l'allaitement.", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sevrage" }
  ] },
  { abr: "Shunt cardiaque", sens: [
    { nom: "Passage Anormal du Sang Entre les Deux Côtés du Cœur", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=shunt" }
  ] },
  { abr: "Signe clinique", sens: [
    { nom: "Ce que le Soignant Observe en Examinant la Personne", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=signe" }
  ] },
  { abr: "Signe de Chvostek", sens: [
    { nom: "Contraction du Visage Quand On Tapote la Joue", texte: "Peut indiquer un manque de calcium.", type: "Examen", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Chvostek%20%28signe%20de%29" }
  ] },
  { abr: "Sleeve gastrectomie", sens: [
    { nom: "Opération Contre l'Obésité qui Enlève une Grande Partie de l'Estomac", texte: "On dit aussi « gastrectomie en manchon ».", type: "Intervention", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gastrectomie" }
  ] },
  { abr: "Sodium", sens: [
    { nom: "Sel Minéral du Sang, qui Règle l'Eau dans le Corps", type: "Labos", specialite: "Néphrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sodium" }
  ] },
  { abr: "Solution de continuité", sens: [
    { nom: "Rupture d'un Tissu", texte: "Comme une plaie ou une fracture.", type: "Diagnostic", specialite: "Général", verifie: true }
  ] },
  { abr: "Somnifère", sens: [
    { nom: "Médicament qui Fait Dormir", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=somnif%C3%A8re" }
  ] },
  { abr: "Somnolence", sens: [
    { nom: "Envie de Dormir Pendant la Journée", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=somnolence" }
  ] },
  { abr: "Sous-cutané", sens: [
    { nom: "Sous la Peau", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/sous-cutan%c3%a9/73799" }
  ] },
  { abr: "Spanioménorrhée", sens: [
    { nom: "Menstruations Trop Espacées", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=spaniom%C3%A9norrh%C3%A9e" }
  ] },
  { abr: "Spectroscopie par résonance magnétique", sens: [
    { nom: "Examen qui Mesure des Substances dans un Tissu", texte: "Fait avec un appareil d'IRM, par exemple dans le cerveau.", type: "Examen", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=spectroscopie%20par%20r%C3%A9sonance%20magn%C3%A9tique" }
  ] },
  { abr: "Spin-", sens: [
    { nom: "Colonne ou Moelle Épinière", texte: "Exemple : spinal.", type: "Anatomie", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Spiro-", sens: [
    { nom: "Respiration", texte: "Exemple : spirométrie, test des poumons.", type: "Général", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Spirométrie", sens: [
    { nom: "Test qui Mesure l'Air Soufflé par les Poumons", texte: "Sert à repérer l'asthme ou la MPOC.", type: "Examen", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=spirom%C3%A9trie" }
  ] },
  { abr: "Splén-", sens: [
    { nom: "Rate", texte: "Exemple : splénectomie, opération qui enlève la rate.", type: "Anatomie", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Splénectomie", sens: [
    { nom: "Opération qui Enlève la Rate", type: "Intervention", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=spl%C3%A9nectomie" }
  ] },
  { abr: "Spondylo-", aussi: ["Spondyl-"], sens: [
    { nom: "Vertèbre", texte: "Exemple : spondylarthrite, inflammation de la colonne.", type: "Anatomie", specialite: "Rhumatologie", verifie: true }
  ] },
  { abr: "Stade tumoral", sens: [
    { nom: "Étendue d'un Cancer dans le Corps", texte: "De 1 à 4.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Stapédectomie", sens: [
    { nom: "Opération de l'Oreille qui Remplace l'Étrier, un Petit Os", texte: "Pour mieux entendre.", type: "Intervention", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stap%C3%A9dectomie" }
  ] },
  { abr: "Stase", sens: [
    { nom: "Sang ou Autre Liquide qui Circule Mal et s'Accumule", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stase" }
  ] },
  { abr: "Stéatorrhée", sens: [
    { nom: "Selles Grasses, Pâles et Collantes", texte: "Quand le gras est mal digéré.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=st%C3%A9atorrh%C3%A9e" }
  ] },
  { abr: "Stéréotaxie", sens: [
    { nom: "Méthode Pour Atteindre un Point Précis du Cerveau", texte: "Avec un cadre fixé sur la tête.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/st%c3%a9r%c3%a9otaxie/74650" }
  ] },
  { abr: "Stérile", sens: [
    { nom: "Sans Aucun Microbe", texte: "Se dit aussi d'une personne qui ne peut pas avoir d'enfant.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=st%C3%A9rile" }
  ] },
  { abr: "Sterno-", aussi: ["Stern-"], sens: [
    { nom: "Sternum, l'Os au Milieu de la Poitrine", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Stimulation transcutanée", sens: [
    { nom: "Petit Courant Électrique à Travers la Peau Contre la Douleur", texte: "Donné par un appareil portatif.", type: "Intervention", specialite: "Physiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=neurostimulation" }
  ] },
  { abr: "Stomatite aphteuse", sens: [
    { nom: "Petites Plaies Douloureuses dans la Bouche", texte: "Appelées « aphtes ».", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=aphte" }
  ] },
  { abr: "Stomato-", aussi: ["Stom-"], sens: [
    { nom: "Bouche", texte: "Exemple : stomatite, inflammation de la bouche.", type: "Anatomie", specialite: "ORL", verifie: true }
  ] },
  { abr: "Stridor", sens: [
    { nom: "Bruit Aigu en Inspirant", texte: "Quand la gorge ou la trachée est bloquée en partie.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stridor" }
  ] },
  { abr: "Subluxation", sens: [
    { nom: "Os qui Sort en Partie de sa Place dans une Articulation", type: "Diagnostic", specialite: "Orthopédie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=subluxation" }
  ] },
  { abr: "Surdité", sens: [
    { nom: "Perte de l'Audition, en Partie ou au Complet", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=surdit%C3%A9" }
  ] },
  { abr: "Survie à 5 ans", sens: [
    { nom: "Part des Personnes Encore en Vie Cinq Ans Après le Diagnostic", texte: "D'un cancer.", type: "Général", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Survie sans progression", sens: [
    { nom: "Temps Pendant Lequel un Cancer n'Avance Pas", texte: "Après le début du traitement.", type: "Général", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Suturer", sens: [
    { nom: "Fermer une Plaie avec des Points", type: "Intervention", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=suture" }
  ] },
  { abr: "Symptôme", sens: [
    { nom: "Ce que la Personne Ressent", texte: "Comme une douleur ou une nausée.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=sympt%C3%B4me" }
  ] },
  { abr: "Syncinésie", sens: [
    { nom: "Mouvement Involontaire qui Accompagne un Mouvement Voulu", texte: "Comme un œil qui se ferme quand on sourit.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syncin%C3%A9sie" }
  ] },
  { abr: "Syndactylie", sens: [
    { nom: "Doigts ou Orteils Collés Ensemble Dès la Naissance", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndactylie" }
  ] },
  { abr: "Syndrome", sens: [
    { nom: "Groupe de Signes et de Symptômes qui Vont Ensemble", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome" }
  ] },
  { abr: "Syndrome carcinoïde", sens: [
    { nom: "Rougeurs au Visage, Diarrhée et Respiration Sifflante", texte: "Causées par une tumeur qui fabrique des hormones.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20carcino%C3%AFde" }
  ] },
  { abr: "Syndrome de Beckwith-Wiedemann", sens: [
    { nom: "Maladie Génétique : Bébé Très Grand et Grosse Langue", texte: "Avec un risque plus élevé de certaines tumeurs.", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Beckwith-Wiedmann%20%28syndrome%20de%29" }
  ] },
  { abr: "Syndrome de Landau-Kleffner", sens: [
    { nom: "Maladie Rare de l'Enfant qui Fait Perdre le Langage", texte: "Souvent avec des crises d'épilepsie.", type: "Diagnostic", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Syndrome de la veine cave supérieure", sens: [
    { nom: "Grosse Veine de la Poitrine Bloquée", texte: "Souvent par une tumeur : visage et bras enflés.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20de%20la%20veine%20cave%20sup%C3%A9rieure" }
  ] },
  { abr: "Syndrome de libération de cytokines", sens: [
    { nom: "Réaction Forte du Système de Défense à Certains Traitements du Cancer", texte: "Fièvre et chute de pression.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Syndrome de l'X fragile", sens: [
    { nom: "Maladie Génétique qui Cause une Déficience Intellectuelle", texte: "Surtout chez les garçons.", type: "Diagnostic", specialite: "Génétique", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20de%20l%27X%20fragile" }
  ] },
  { abr: "Syndrome de Muir-Torre", sens: [
    { nom: "Maladie Héréditaire Rare : Tumeurs de la Peau et Cancers", texte: "Surtout de l'intestin.", type: "Diagnostic", specialite: "Génétique", verifie: true }
  ] },
  { abr: "Syndrome hépato-pulmonaire", sens: [
    { nom: "Manque d'Oxygène Causé par une Maladie du Foie", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20h%C3%A9patopulmonaire" }
  ] },
  { abr: "Syndrome métabolique", sens: [
    { nom: "Au Moins Trois Problèmes de Santé Ensemble", texte: "Gros tour de taille, haute pression, sucre élevé, triglycérides élevés ou peu de « bon » cholestérol.", type: "Diagnostic", specialite: "Endocrinologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20m%C3%A9tabolique" }
  ] },
  { abr: "Syndrome myélodysplasique", sens: [
    { nom: "La Moelle des Os Fabrique Mal les Cellules du Sang", texte: "Il peut devenir une leucémie.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20my%C3%A9lodysplasique" }
  ] },
  { abr: "Syndrome myéloprolifératif", sens: [
    { nom: "La Moelle des Os Fabrique Trop de Cellules du Sang", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20my%C3%A9loprolif%C3%A9ratif" }
  ] },
  { abr: "Syndrome paranéoplasique", sens: [
    { nom: "Problèmes Causés par un Cancer, Mais Loin de la Tumeur", texte: "Par exemple par une hormone.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20paran%C3%A9oplasique" }
  ] },
  { abr: "Syndrome post-commotionnel", sens: [
    { nom: "Symptômes qui Durent Après une Commotion Cérébrale", texte: "Maux de tête, étourdissements et fatigue.", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syndrome%20postcommotionnel" }
  ] },
  { abr: "Syphilis", sens: [
    { nom: "Infection Transmise par le Sexe", texte: "Elle se traite avec un antibiotique, mais peut abîmer les organes si elle n'est pas soignée.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syphilis" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-scopie", sens: [
    { nom: "Examen Pour Regarder à l'Intérieur", texte: "Exemple : coloscopie, l'examen de l'intestin avec une caméra.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "-stase", sens: [
    { nom: "Arrêt ou Ralentissement", texte: "Exemple : hémostase, l'arrêt d'un saignement.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=stase" }
  ] },
  { abr: "-synthèse", sens: [
    { nom: "Réunir, Assembler", texte: "Exemple : ostéosynthèse, réparer une fracture avec des vis ou des plaques.", type: "Général", specialite: "Général", verifie: true }
  ] },


  /* ===== 20 — LETTRE T ===== */

  { abr: "T", aussi: ["T°", "To", "tal."], sens: [
    { nom: "Température", texte: "Chaleur du corps. La normale est d'environ 37 °C.", type: "Examen", specialite: "Général", anglais: "Temperature (T)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temp%C3%A9rature" },
    { nom: "Taille", texte: "Hauteur du corps.", type: "Examen", specialite: "Général", anglais: "Height (Ht)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=taille" },
    { nom: "Tesla", texte: "Unité de force d'un aimant, par exemple celui d'un appareil d'IRM.", type: "Général", specialite: "Général", anglais: "Tesla (T)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tesla" },
    { nom: "Travail", texte: "Métier ou emploi. En obstétrique, les contractions qui mènent à l'accouchement.", type: "Général", specialite: "Général", anglais: "Work / Labour", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=travail" },
    { nom: "Tumeur", texte: "Masse formée de cellules qui se multiplient trop. Elle est bénigne ou cancéreuse.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Tumor (T)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tumeur" }
  ] },
  { abr: "T3", sens: [
    { nom: "Triiodothyronine", texte: "Hormone de la glande thyroïde, qui règle l'énergie du corps.", type: "Labos", specialite: "Endocrinologie", anglais: "Triiodothyronine (T3)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=triiodothyronine" }
  ] },
  { abr: "T4", sens: [
    { nom: "Thyroxine", texte: "Principale hormone de la glande thyroïde.", type: "Labos", specialite: "Endocrinologie", anglais: "Thyroxine (T4)", appelee: "tétra-iodothyronine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thyroxine" }
  ] },
  { abr: "T4L", sens: [
    { nom: "Thyroxine Libre", texte: "Partie active de l'hormone thyroïdienne dans le sang.", type: "Labos", specialite: "Endocrinologie", anglais: "Free Thyroxine (FT4)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thyroxine" }
  ] },
  { abr: "TA", aussi: ["T.A."], sens: [
    { nom: "Température Axillaire", texte: "Température prise sous le bras.", type: "Examen", specialite: "Général", anglais: "Axillary Temperature", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temp%C3%A9rature" },
    { nom: "Tension Artérielle", texte: "Pression du sang dans les artères.", type: "Examen", specialite: "Cardiologie", anglais: "Blood Pressure (BP)", appelee: "pression artérielle", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle" }
  ] },
  { abr: "Tab.", aussi: ["TAB"], sens: [
    { nom: "Tablette", texte: "Comprimé.", type: "Médication", specialite: "Général", anglais: "Tablet", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=comprim%C3%A9" }
  ] },
  { abr: "TAC", sens: [
    { nom: "Trouble de l'Acquisition de la Coordination", texte: "Enfant maladroit : difficulté à s'habiller, à écrire ou à faire du sport. On dit aussi « dyspraxie ».", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Developmental Coordination Disorder (DCD)", appele: "dyspraxie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=dyspraxie" }
  ] },
  { abr: "Tachy.", sens: [
    { nom: "Tachycardie", texte: "Cœur qui bat trop vite : plus de 100 battements par minute chez l'adulte au repos.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Tachycardia", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachycardie" }
  ] },
  { abr: "Tachy A.", sens: [
    { nom: "Tachycardie Auriculaire", texte: "Cœur trop rapide, à cause d'un problème dans le haut du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Atrial Tachycardia (AT)", verifie: true }
  ] },
  { abr: "Tachy AP", aussi: ["Tachy A.P."], sens: [
    { nom: "Tachycardie Auriculaire Paroxystique", texte: "Crises où le cœur s'emballe soudainement, à partir du haut du cœur.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Paroxysmal Atrial Tachycardia (PAT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachycardie%20paroxystique" }
  ] },
  { abr: "Tachy S.", sens: [
    { nom: "Tachycardie Sinusale", texte: "Cœur rapide mais régulier, par exemple avec la fièvre ou le stress.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Sinus Tachycardia", verifie: true }
  ] },
  { abr: "Tachy V.", sens: [
    { nom: "Tachycardie Ventriculaire", texte: "Cœur trop rapide, à cause d'un problème dans le bas du cœur. Elle peut être mortelle.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Ventricular Tachycardia (VT)", appelee: "TV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachycardie%20ventriculaire" }
  ] },
  { abr: "TACO", aussi: ["T.A.C.O."], sens: [
    { nom: "Tomographie Axiale Calculée par Ordinateur", texte: "Ancien nom du scan, un examen aux rayons X qui montre le corps en tranches.", type: "Examen", specialite: "Général", anglais: "Computed Axial Tomography (CAT Scan)", appelee: "TDM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" }
  ] },
  { abr: "TAD", sens: [
    { nom: "Tension Artérielle Diastolique", texte: "Deuxième chiffre de la pression : quand le cœur se repose.", type: "Examen", specialite: "Cardiologie", anglais: "Diastolic Blood Pressure (DBP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle%20diastolique" }
  ] },
  { abr: "TAG", sens: [
    { nom: "Trouble d'Anxiété Généralisée", texte: "Inquiétude presque tous les jours, pour plusieurs sujets, difficile à contrôler.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Generalized Anxiety Disorder (GAD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=anxi%C3%A9t%C3%A9%20g%C3%A9n%C3%A9ralis%C3%A9e" }
  ] },
  { abr: "TAM", aussi: ["T.A.M."], sens: [
    { nom: "Tachycardie Auriculaire Multifocale", texte: "Cœur rapide et irrégulier, surtout chez les personnes ayant une maladie des poumons.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Multifocal Atrial Tachycardia (MAT)", verifie: true }
  ] },
  { abr: "TANI", aussi: ["T.A.N.I."], sens: [
    { nom: "Tension Artérielle Non Invasive", texte: "Pression mesurée avec un brassard, sans piqûre.", type: "Examen", specialite: "Cardiologie", anglais: "Non-Invasive Blood Pressure (NIBP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle" }
  ] },
  { abr: "TAO", aussi: ["T.A.O."], sens: [
    { nom: "Tomodensitométrie Assistée par Ordinateur", texte: "Examen aux rayons X qui montre l'intérieur du corps en tranches. On dit aussi « scan ».", type: "Examen", specialite: "Général", anglais: "Computed Tomography (CT)", appelee: "TDM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" },
    { nom: "Traitement par Agonistes Opioïdes", texte: "Médicament, comme la méthadone, qui remplace une drogue opioïde et aide à arrêter.", type: "Médication", specialite: "Psychiatrie", anglais: "Opioid Agonist Therapy (OAT)", verifie: true }
  ] },
  { abr: "TAP", aussi: ["T.A.P."], sens: [
    { nom: "Technicien Ambulancier Paramédic", texte: "Personne qui donne les premiers soins et conduit l'ambulance.", type: "Administratif", specialite: "Général", anglais: "Paramedic", verifie: true }
  ] },
  { abr: "TAS", sens: [
    { nom: "Tension Artérielle Systolique", texte: "Premier chiffre de la pression : quand le cœur se contracte.", type: "Examen", specialite: "Cardiologie", anglais: "Systolic Blood Pressure (SBP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle%20systolique" }
  ] },
  { abr: "TB", aussi: ["T.B."], sens: [
    { nom: "Température Buccale", texte: "Température prise dans la bouche.", type: "Examen", specialite: "Général", anglais: "Oral Temperature", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temp%C3%A9rature" },
    { nom: "TuBerculose", texte: "Infection grave par une bactérie, surtout dans les poumons. Elle se transmet par l'air.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Tuberculosis (TB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tuberculose" }
  ] },
  { abr: "TbPP", aussi: ["T.b.P.P."], sens: [
    { nom: "ThromboPhlébite Profonde", texte: "Caillot dans une veine profonde, souvent dans une jambe.", type: "Diagnostic", specialite: "CCVT", anglais: "Deep Vein Thrombosis (DVT)", appelee: "TVP", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thrombose%20veineuse%20profonde" }
  ] },
  { abr: "TC", aussi: ["T.C."], sens: [
    { nom: "Traumatisme Crânien", texte: "Coup à la tête, qui peut toucher le cerveau.", type: "Diagnostic", specialite: "Neurologie", anglais: "Head Injury", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=traumatisme%20cr%C3%A2nien" },
    { nom: "Tumeur Cérébrale", texte: "Masse dans le cerveau. Elle est bénigne ou cancéreuse.", type: "Diagnostic", specialite: "Hémato-Onco", anglais: "Brain Tumor", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tumeurs%20c%C3%A9r%C3%A9brales" },
    { nom: "Tunnel Carpien", texte: "Passage du poignet où un nerf peut être coincé.", type: "Anatomie", specialite: "Orthopédie", anglais: "Carpal Tunnel", appele: "canal carpien", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=canal%20carpien" },
    { nom: "TétraCycline", texte: "Antibiotique, utilisé par exemple contre l'acné et certaines infections.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Tetracycline", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9tracycline" }
  ] },
  { abr: "TCA", sens: [
    { nom: "Temps de Céphaline Activée", texte: "Temps que le sang met à coaguler. Sert surtout à suivre l'héparine.", type: "Labos", specialite: "Hémato-Onco", anglais: "Activated Partial Thromboplastin Time (aPTT)", appele: "PTT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temps%20de%20c%C3%A9phaline%20activ%C3%A9" }
  ] },
  { abr: "TCC", aussi: ["T.C.C."], sens: [
    { nom: "Trauma Crânien-Cervical", texte: "Blessure de la tête et du cou.", type: "Diagnostic", specialite: "Neurologie", anglais: "Head and Neck Injury", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=traumatisme%20cr%C3%A2nien" },
    { nom: "Traumatisme CranioCérébral", texte: "Coup à la tête qui touche le cerveau : perte de mémoire, confusion ou coma.", type: "Diagnostic", specialite: "Neurologie", anglais: "Traumatic Brain Injury (TBI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=traumatisme%20cr%C3%A2nien" },
    { nom: "Thérapie Cognitivo-Comportementale", texte: "Thérapie qui aide à changer des pensées et des habitudes nuisibles.", type: "Intervention", specialite: "Psychiatrie", anglais: "Cognitive Behavioral Therapy (CBT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=th%C3%A9rapie%20comportementale" }
  ] },
  { abr: "TCK", aussi: ["T.C.K."], sens: [
    { nom: "Temps de Céphaline-Kaolin", texte: "Temps que le sang met à coaguler. Sert surtout à suivre l'héparine.", type: "Labos", specialite: "Hémato-Onco", anglais: "Partial Thromboplastin Time (PTT)", appele: "PTT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temps%20de%20c%C3%A9phaline%20activ%C3%A9" }
  ] },
  { abr: "TCL", aussi: ["T.C.L."], sens: [
    { nom: "Tache Café au Lait", texte: "Tache brun clair sur la peau, présente dès l'enfance. Plusieurs taches peuvent indiquer une maladie génétique.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Café-au-Lait Spot", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tache%20caf%C3%A9%20au%20lait" }
  ] },
  { abr: "TCMHb", aussi: ["TCMH"], sens: [
    { nom: "Teneur Corpusculaire Moyenne en Hémoglobine", texte: "Quantité moyenne d'hémoglobine dans un globule rouge.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Hemoglobin (MCH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=teneur%20corpusculaire%20moyenne%20en%20h%C3%A9moglobine" }
  ] },
  { abr: "TD", aussi: ["T.D."], sens: [
    { nom: "Volume Courant", texte: "Quantité d'air à chaque respiration normale. De l'anglais « tidal volume ».", type: "Examen", specialite: "Pneumologie", anglais: "Tidal Volume (TV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20courant" },
    { nom: "Tube Digestif", texte: "Trajet des aliments, de la bouche à l'anus.", type: "Anatomie", specialite: "Gastrologie", anglais: "Digestive Tract", verifie: true },
    { nom: "Typage Sanguin et Dépistage d'Anticorps", texte: "Test fait avant une transfusion, pour choisir un sang compatible.", type: "Labos", specialite: "Hémato-Onco", anglais: "Type and Screen (T&S)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=groupe%20sanguin" }
  ] },
  { abr: "TDAH", sens: [
    { nom: "Trouble Déficitaire de l'Attention avec Hyperactivité", texte: "Difficulté à se concentrer, à rester calme ou à s'organiser.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Attention-Deficit/Hyperactivity Disorder (ADHD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperactivit%C3%A9%20avec%20d%C3%A9ficit%20de%20l%27attention" }
  ] },
  { abr: "TDD", sens: [
    { nom: "Travers De Doigt", texte: "Largeur d'un doigt, utilisée pour mesurer sur le corps, par exemple sous les côtes.", type: "Examen", specialite: "Général", anglais: "Fingerbreadth", verifie: true }
  ] },
  { abr: "TDM", sens: [
    { nom: "TomoDensitoMétrie", texte: "Examen aux rayons X qui montre l'intérieur du corps en tranches. On dit aussi « scan ».", type: "Examen", specialite: "Général", anglais: "Computed Tomography (CT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" }
  ] },
  { abr: "TDS", aussi: ["T.D.S."], sens: [
    { nom: "Tube Digestif Supérieur", texte: "L'œsophage, l'estomac et le début de l'intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Upper Gastrointestinal Tract (UGI)", verifie: true }
  ] },
  { abr: "TEC", sens: [
    { nom: "Thérapie ÉlectroConvulsive", texte: "Traitement d'une dépression grave par un courant électrique au cerveau, sous anesthésie.", type: "Intervention", specialite: "Psychiatrie", anglais: "Electroconvulsive Therapy (ECT)", appelee: "électrochocs", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9lectroconvulsivoth%C3%A9rapie" }
  ] },
  { abr: "Tens. V.", sens: [
    { nom: "Tension Veineuse", texte: "Pression du sang dans les veines.", type: "Examen", specialite: "Cardiologie", anglais: "Venous Pressure", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20veineuse" }
  ] },
  { abr: "T. en T", sens: [
    { nom: "Tube en T", texte: "Petit tube en forme de T, branché au tube de respiration pour donner de l'air humide. Aussi un drain des voies de la bile.", type: "Intervention", specialite: "Général", anglais: "T-Tube / T-Piece", verifie: true }
  ] },
  { abr: "TET", aussi: ["T.E.T."], sens: [
    { nom: "Tube EndoTrachéal", texte: "Tube placé dans la trachée pour aider la personne à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Endotracheal Tube (ETT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" }
  ] },
  { abr: "TF", aussi: ["T.F."], sens: [
    { nom: "Tension Finale", texte: "Pression mesurée à la fin d'un examen ou d'une ponction.", type: "Examen", specialite: "Général", anglais: "Final Pressure", verifie: true }
  ] },
  { abr: "TFG", sens: [
    { nom: "Taux de Filtration Glomérulaire", texte: "Mesure du travail des reins. Plus il est bas, moins ils filtrent bien.", type: "Labos", specialite: "Néphrologie", anglais: "Glomerular Filtration Rate (GFR)", appele: "DFG", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9bit%20de%20filtration%20glom%C3%A9rulaire" }
  ] },
  { abr: "TFH", aussi: ["T.F.H."], sens: [
    { nom: "Tests de Fonction Hépatique", texte: "Prises de sang qui vérifient le foie.", type: "Labos", specialite: "Gastrologie", anglais: "Liver Function Tests (LFTs)", verifie: true }
  ] },
  { abr: "TFPL", aussi: ["T.F.P.L."], sens: [
    { nom: "Tests de Fonction PLaquettaire", texte: "Prises de sang qui vérifient si les plaquettes fonctionnent bien.", type: "Labos", specialite: "Hémato-Onco", anglais: "Platelet Function Tests", verifie: true }
  ] },
  { abr: "TFT", aussi: ["T.F.T."], sens: [
    { nom: "Tests de Fonction Thyroïdienne", texte: "Prises de sang qui vérifient la glande thyroïde.", type: "Labos", specialite: "Endocrinologie", anglais: "Thyroid Function Tests (TFTs)", verifie: true }
  ] },
  { abr: "TG", sens: [
    { nom: "TriGlycérides", texte: "Type de gras dans le sang.", type: "Labos", specialite: "Med Interne", anglais: "Triglycerides (TG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=triglyc%C3%A9ride" }
  ] },
  { abr: "TGB", aussi: ["T.G.B."], sens: [
    { nom: "ThyroGloBuline", texte: "Protéine de la glande thyroïde, mesurée pour suivre un cancer de la thyroïde.", type: "Labos", specialite: "Endocrinologie", anglais: "Thyroglobulin (Tg)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thyroglobuline" }
  ] },
  { abr: "TGMH", aussi: ["T.G.M.H."], sens: [
    { nom: "Teneur Globulaire Moyenne en Hémoglobine", texte: "Quantité moyenne d'hémoglobine dans un globule rouge.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Hemoglobin (MCH)", appele: "TCMH", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=teneur%20corpusculaire%20moyenne%20en%20h%C3%A9moglobine" }
  ] },
  { abr: "TGO", aussi: ["T.G.O."], sens: [
    { nom: "Transaminase Glutamique-Oxaloacétique", texte: "Enzyme qui monte dans le sang quand le foie ou un muscle est abîmé. On écrit maintenant « AST ».", type: "Labos", specialite: "Gastrologie", anglais: "Aspartate Aminotransferase (AST)", appelee: "AST, SGOT", verifie: true }
  ] },
  { abr: "TGP", aussi: ["T.G.P."], sens: [
    { nom: "Transaminase Glutamique-Pyruvique", texte: "Enzyme qui monte dans le sang quand le foie est abîmé. On écrit maintenant « ALT ».", type: "Labos", specialite: "Gastrologie", anglais: "Alanine Aminotransferase (ALT)", appelee: "ALT, SGPT", verifie: true }
  ] },
  { abr: "TH", aussi: ["Th."], sens: [
    { nom: "THallium", texte: "Produit légèrement radioactif, utilisé pour des images du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Thallium", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thallium" }
  ] },
  { abr: "Thor.", sens: [
    { nom: "Thoracique", texte: "Qui concerne la poitrine.", type: "Anatomie", specialite: "Général", anglais: "Thoracic", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thoracique" }
  ] },
  { abr: "TI", aussi: ["T.I."], sens: [
    { nom: "Tension Initiale", texte: "Pression mesurée au début d'un examen ou d'une ponction.", type: "Examen", specialite: "Général", anglais: "Initial Pressure", verifie: true }
  ] },
  { abr: "TID", aussi: ["t.i.d."], sens: [
    { nom: "Trois Fois par Jour", texte: "Du latin « ter in die ». Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Three Times a Day (TID)", verifie: true }
  ] },
  { abr: "t.i.d.a.", sens: [
    { nom: "Trois Fois par Jour, Avant les Repas", texte: "Indique quand prendre un médicament.", type: "Médication", specialite: "Général", anglais: "Three Times a Day Before Meals", verifie: true }
  ] },
  { abr: "TIPMP", sens: [
    { nom: "Tumeur Intracanalaire Papillaire et Mucineuse du Pancréas", texte: "Tumeur qui pousse dans les canaux du pancréas. Elle peut devenir un cancer.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Intraductal Papillary Mucinous Neoplasm (IPMN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tumeur%20intracanalaire%20papillaire%20mucineuse%20du%20pancr%C3%A9as" }
  ] },
  { abr: "tjrs", sens: [
    { nom: "Toujours", texte: "Tout le temps.", type: "Général", specialite: "Général", anglais: "Always", verifie: true }
  ] },
  { abr: "TM", sens: [
    { nom: "Gélose de Thayer-Martin", texte: "Produit de laboratoire qui fait pousser la bactérie de la gonorrhée, pour la repérer.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Thayer-Martin Agar (TM)", verifie: true }
  ] },
  { abr: "TMB", sens: [
    { nom: "Taux Métabolique Basal", texte: "Énergie dépensée au repos pour faire fonctionner le corps.", type: "Examen", specialite: "Endocrinologie", anglais: "Basal Metabolic Rate (BMR)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=m%C3%A9tabolisme%20basal" }
  ] },
  { abr: "TNC", sens: [
    { nom: "Trouble NeuroCognitif", texte: "Perte de mémoire ou de raisonnement, qui peut nuire à la vie de tous les jours.", type: "Diagnostic", specialite: "Gériatrie", anglais: "Neurocognitive Disorder (NCD)", appele: "démence", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-du-cerveau-de-la-moelle-%C3%A9pini%C3%A8re-et-des-nerfs/syndrome-confusionnel-et-d%C3%A9mence/d%C3%A9mence" }
  ] },
  { abr: "TNG", aussi: ["T.N.G."], sens: [
    { nom: "Tube NasoGastrique", texte: "Tube passé par le nez jusqu'à l'estomac, pour nourrir la personne ou vider l'estomac.", type: "Intervention", specialite: "Gastrologie", anglais: "Nasogastric Tube (NGT)", verifie: true }
  ] },
  { abr: "TNM", sens: [
    { nom: "Classification Tumeur-Nodule-Métastase", texte: "Façon de décrire l'étendue d'un cancer : sa taille, les ganglions touchés et sa propagation.", type: "Examen", specialite: "Hémato-Onco", anglais: "Tumor, Node, Metastasis (TNM)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=TNM%20%28classification%29" }
  ] },
  { abr: "TO", aussi: ["T.O."], sens: [
    { nom: "Tension Oculaire", texte: "Pression à l'intérieur de l'œil.", type: "Examen", specialite: "Ophtalmologie", anglais: "Intraocular Pressure (IOP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20intraoculaire" },
    { nom: "Tomographie par Ordinateur", texte: "Examen aux rayons X qui montre l'intérieur du corps en tranches. On dit aussi « scan ».", type: "Examen", specialite: "Général", anglais: "Computed Tomography (CT)", appelee: "TDM", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" }
  ] },
  { abr: "TO(a)", aussi: ["T.o.(a)"], sens: [
    { nom: "Tension Oculaire à l'Aplanomètre", texte: "Pression de l'œil mesurée avec un appareil qui touche la cornée.", type: "Examen", specialite: "Ophtalmologie", anglais: "Applanation Tonometry", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tonom%C3%A9trie" }
  ] },
  { abr: "TOC", sens: [
    { nom: "Trouble Obsessionnel-Compulsif", texte: "Pensées envahissantes et gestes répétés, comme se laver les mains sans arrêt.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Obsessive-Compulsive Disorder (OCD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trouble%20obsessionnel%20compulsif" }
  ] },
  { abr: "TOG", aussi: ["T.O.G."], sens: [
    { nom: "Tension de l'Oreillette Gauche", texte: "Pression du sang dans une des cavités du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Left Atrial Pressure (LAP)", appelee: "POG", verifie: true }
  ] },
  { abr: "toil.", sens: [
    { nom: "Toilette", texte: "Soins d'hygiène, ou le fait d'aller à la toilette.", type: "Général", specialite: "Général", anglais: "Toilet", verifie: true }
  ] },
  { abr: "top.", aussi: ["TOP"], sens: [
    { nom: "Topique", texte: "À appliquer directement sur la peau, l'œil ou une muqueuse.", type: "Médication", specialite: "Dermatologie", anglais: "Topical", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=topique" }
  ] },
  { abr: "tot.", aussi: ["TOT"], sens: [
    { nom: "Total", texte: "Au complet.", type: "Général", specialite: "Général", anglais: "Total", verifie: true }
  ] },
  { abr: "TP", aussi: ["T.P."], sens: [
    { nom: "Tibiale Postérieure", texte: "Artère située derrière la cheville, où l'on peut prendre le pouls.", type: "Anatomie", specialite: "CCVT", anglais: "Posterior Tibial (PT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=art%C3%A8re%20tibiale%20post%C3%A9rieure" }
  ] },
  { abr: "TPI", aussi: ["T.P.I."], sens: [
    { nom: "Test d'Immobilisation du Tréponème", texte: "Ancienne prise de sang pour repérer la syphilis.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Treponema Pallidum Immobilization Test (TPI)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=syphilis" }
  ] },
  { abr: "TPL", sens: [
    { nom: "TrabéculoPlastie au Laser", texte: "Laser qui aide le liquide à sortir de l'œil, pour traiter le glaucome.", type: "Intervention", specialite: "Ophtalmologie", anglais: "Laser Trabeculoplasty (LTP)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trab%C3%A9culoplastie" },
    { nom: "Trouble de la Personnalité Limite", texte: "Émotions très fortes, peur d'être abandonné et relations difficiles.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Borderline Personality Disorder (BPD)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=borderline" }
  ] },
  { abr: "TPP", aussi: ["T.P.P."], sens: [
    { nom: "ThromboPhlébite Profonde", texte: "Caillot dans une veine profonde, souvent dans une jambe.", type: "Diagnostic", specialite: "CCVT", anglais: "Deep Vein Thrombosis (DVT)", appelee: "TVP", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thrombose%20veineuse%20profonde" }
  ] },
  { abr: "TPR", aussi: ["T-P-R", "T.P.R."], sens: [
    { nom: "Température, Pouls, Respiration", texte: "Trois mesures de base prises chez une personne.", type: "Examen", specialite: "Général", anglais: "Temperature, Pulse, Respiration (TPR)", verifie: true }
  ] },
  { abr: "TR", aussi: ["T.R."], sens: [
    { nom: "Toucher Rectal", texte: "Examen du rectum avec un doigt ganté, par exemple pour vérifier la prostate.", type: "Examen", specialite: "Gastrologie", anglais: "Digital Rectal Exam (DRE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=toucher%20rectal" }
  ] },
  { abr: "Tr.", sens: [
    { nom: "Trouble", texte: "Problème de santé ou de fonctionnement.", type: "Général", specialite: "Général", anglais: "Disorder", verifie: true }
  ] },
  { abr: "Trac.", aussi: ["TRAC."], sens: [
    { nom: "Tracrium", texte: "Marque d'atracurium, un médicament qui détend les muscles pendant une opération.", type: "Médication", specialite: "Anesthésie", anglais: "Tracrium (Atracurium)", appele: "atracurium", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=atracurium" }
  ] },
  { abr: "Trachéo", aussi: ["Trachéo."], sens: [
    { nom: "Trachéotomie", texte: "Ouverture faite dans le cou jusqu'à la trachée, pour respirer.", type: "Intervention", specialite: "ORL", anglais: "Tracheotomy", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trach%C3%A9otomie" }
  ] },
  { abr: "Trait.", sens: [
    { nom: "Traitement", texte: "Ce qui est fait ou donné pour soigner.", type: "Général", specialite: "Général", anglais: "Treatment (Tx)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/traitement/78979" }
  ] },
  { abr: "TRH", aussi: ["T.R.H."], sens: [
    { nom: "Hormone de Libération de la TSH", texte: "Hormone du cerveau qui commande la glande thyroïde.", type: "Labos", specialite: "Endocrinologie", anglais: "Thyrotropin-Releasing Hormone (TRH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thyr%C3%A9olib%C3%A9rine" }
  ] },
  { abr: "Trig.", sens: [
    { nom: "Triglycérides", texte: "Type de gras dans le sang.", type: "Labos", specialite: "Med Interne", anglais: "Triglycerides (TG)", appele: "TG", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=triglyc%C3%A9ride" }
  ] },
  { abr: "Tronc BC", aussi: ["Tronc B-C"], sens: [
    { nom: "Tronc BrachioCéphalique", texte: "Grosse artère de la poitrine, qui nourrit le bras droit et une partie de la tête.", type: "Anatomie", specialite: "CCVT", anglais: "Brachiocephalic Trunk", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tronc%20brachioc%C3%A9phalique" }
  ] },
  { abr: "Tronc TP", aussi: ["Tronc T-P"], sens: [
    { nom: "Tronc TibioPéronier", texte: "Artère de la jambe, située sous le genou.", type: "Anatomie", specialite: "CCVT", anglais: "Tibioperoneal Trunk", verifie: true }
  ] },
  { abr: "Tropo", sens: [
    { nom: "Troponine", texte: "Protéine qui monte dans le sang quand le muscle du cœur est abîmé. Sert à repérer un infarctus.", type: "Labos", specialite: "Cardiologie", anglais: "Troponin", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=troponine" }
  ] },
  { abr: "TRP", aussi: ["T.R.P."], sens: [
    { nom: "Thérapeute en Réadaptation Physique", texte: "Professionnel qui donne des traitements d'exercice et de physiothérapie.", type: "Administratif", specialite: "Physiatrie", anglais: "Physical Rehabilitation Therapist", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=physioth%C3%A9rapie" }
  ] },
  { abr: "TRS", aussi: ["T.R.S."], sens: [
    { nom: "Test Sans Stress", texte: "Examen en fin de grossesse : on écoute le cœur du bébé pour savoir s'il va bien.", type: "Examen", specialite: "Gynécologie", anglais: "Non-Stress Test (NST)", appele: "NST", verifie: true }
  ] },
  { abr: "TS", aussi: ["T.S."], sens: [
    { nom: "Temps de Saignement", texte: "Ancien test : temps que met une petite coupure à arrêter de saigner.", type: "Labos", specialite: "Hémato-Onco", anglais: "Bleeding Time (BT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=temps%20de%20saignement" },
    { nom: "Trou Sténopéique", texte: "Petit trou devant l'œil, qui permet de voir plus clair. Aide à savoir si des lunettes suffiraient.", type: "Examen", specialite: "Ophtalmologie", anglais: "Pinhole (PH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trou%20st%C3%A9nop%C3%A9ique" },
    { nom: "Travailleur Social, Travailleuse Sociale", texte: "Professionnel qui aide pour les problèmes familiaux, financiers ou de logement.", type: "Administratif", specialite: "Général", anglais: "Social Worker (SW)", verifie: true }
  ] },
  { abr: "ts", aussi: ["Ts"], sens: [
    { nom: "Tous", texte: "L'ensemble.", type: "Général", specialite: "Général", anglais: "All", verifie: true }
  ] },
  { abr: "TSF", sens: [
    { nom: "Transfert", texte: "Passage d'un lit, d'un service ou d'un hôpital à un autre.", type: "Administratif", specialite: "Général", anglais: "Transfer", verifie: true }
  ] },
  { abr: "TSH", sens: [
    { nom: "Thyréostimuline", texte: "Hormone du cerveau qui commande la glande thyroïde. C'est le premier test pour vérifier la thyroïde.", type: "Labos", specialite: "Endocrinologie", anglais: "Thyroid-Stimulating Hormone (TSH)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thyr%C3%A9ostimuline" }
  ] },
  { abr: "TSVP", aussi: ["T.S.V.P."], sens: [
    { nom: "Tachycardie SupraVentriculaire Paroxystique", texte: "Crises où le cœur s'emballe soudainement, puis redevient normal.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Paroxysmal Supraventricular Tachycardia (PSVT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachycardie%20supraventriculaire" }
  ] },
  { abr: "TT", sens: [
    { nom: "Turbidité de Thymol", texte: "Ancien test du foie, qui n'est plus utilisé.", type: "Labos", specialite: "Gastrologie", anglais: "Thymol Turbidity Test (TTT)", verifie: true }
  ] },
  { abr: "Tt(e)", sens: [
    { nom: "Tout, Toute", texte: "Au complet.", type: "Général", specialite: "Général", anglais: "All", verifie: true }
  ] },
  { abr: "TTG", aussi: ["tTG"], sens: [
    { nom: "TransGlutaminase Tissulaire", texte: "Anticorps recherchés dans le sang pour dépister la maladie cœliaque.", type: "Labos", specialite: "Gastrologie", anglais: "Tissue Transglutaminase (tTG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20coeliaque" },
    { nom: "Test de Tolérance au Glucose", texte: "Prises de sang avant et après une boisson sucrée, pour dépister le diabète.", type: "Labos", specialite: "Endocrinologie", anglais: "Glucose Tolerance Test (GTT)", appele: "HGPO", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperglyc%C3%A9mie%20provoqu%C3%A9e" }
  ] },
  { abr: "TTNN", sens: [
    { nom: "Tachypnée Transitoire du Nouveau-Né", texte: "Le bébé respire trop vite après la naissance. Cela passe en quelques jours.", type: "Diagnostic", specialite: "Pédiatrie", anglais: "Transient Tachypnea of the Newborn (TTN)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachypn%C3%A9e%20transitoire%20du%20nouveau-n%C3%A9" }
  ] },
  { abr: "TTT", aussi: ["T.T.T."], sens: [
    { nom: "Test à la Tuberculine", texte: "Ancien test de la peau pour dépister la tuberculose.", type: "Examen", specialite: "Microbio-Infectiologie", anglais: "Tuberculin Tine Test (TTT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intradermor%C3%A9action" },
    { nom: "Tube TransTympanique", texte: "Petit tube placé dans le tympan, surtout chez l'enfant qui fait souvent des otites.", type: "Intervention", specialite: "ORL", anglais: "Tympanostomy Tube", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=a%C3%A9rateur%20transtympanique" }
  ] },
  { abr: "Tub.", sens: [
    { nom: "Tubulure", texte: "Petit tuyau souple, par exemple pour un soluté.", type: "Général", specialite: "Général", anglais: "Tubing", verifie: true }
  ] },
  { abr: "Tube NG", aussi: ["Tube N.G."], sens: [
    { nom: "Tube NasoGastrique", texte: "Tube passé par le nez jusqu'à l'estomac, pour nourrir la personne ou vider l'estomac.", type: "Intervention", specialite: "Gastrologie", anglais: "Nasogastric Tube (NGT)", appele: "TNG", verifie: true }
  ] },
  { abr: "Tube NT", aussi: ["Tube N.T."], sens: [
    { nom: "Tube NasoTrachéal", texte: "Tube passé par le nez jusqu'à la trachée, pour aider la personne à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Nasotracheal Tube", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" }
  ] },
  { abr: "Tube OT", aussi: ["Tube O.T."], sens: [
    { nom: "Tube OroTrachéal", texte: "Tube passé par la bouche jusqu'à la trachée, pour aider la personne à respirer.", type: "Intervention", specialite: "Pneumologie", anglais: "Orotracheal Tube", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=intubation%20trach%C3%A9ale" }
  ] },
  { abr: "TUO", sens: [
    { nom: "Trouble Lié à l'Utilisation d'Opioïdes", texte: "Dépendance à des drogues ou à des médicaments comme la morphine ou le fentanyl.", type: "Diagnostic", specialite: "Psychiatrie", anglais: "Opioid Use Disorder (OUD)", verifie: true }
  ] },
  { abr: "TV", aussi: ["T.V.", "T. Vag."], sens: [
    { nom: "Toucher Vaginal", texte: "Examen du vagin et de l'utérus avec les doigts gantés.", type: "Examen", specialite: "Gynécologie", anglais: "Vaginal Exam (VE)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=toucher%20vaginal" },
    { nom: "Tachycardie Ventriculaire", texte: "Cœur trop rapide, à cause d'un problème dans le bas du cœur. Elle peut être mortelle.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Ventricular Tachycardia (VT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachycardie%20ventriculaire" }
  ] },
  { abr: "TVC", aussi: ["T.V.C."], sens: [
    { nom: "Tension Veineuse Centrale", texte: "Pression du sang près de l'entrée du cœur. Renseigne sur le liquide dans le corps.", type: "Examen", specialite: "Cardiologie", anglais: "Central Venous Pressure (CVP)", appelee: "PVC", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20veineuse" }
  ] },
  { abr: "TVNS", aussi: ["T.V.N.S."], sens: [
    { nom: "Tachycardie Ventriculaire Non Soutenue", texte: "Courtes séries de battements trop rapides du bas du cœur, qui s'arrêtent d'elles-mêmes.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Nonsustained Ventricular Tachycardia (NSVT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachycardie%20ventriculaire" }
  ] },
  { abr: "TVO", aussi: ["T.V.O."], sens: [
    { nom: "Tenir Veine Ouverte", texte: "Soluté donné très lentement, pour que la veine reste disponible.", type: "Médication", specialite: "Général", anglais: "To Keep Open (TKO)", appele: "GVO", verifie: true }
  ] },
  { abr: "TVP", sens: [
    { nom: "Thrombose Veineuse Profonde", texte: "Caillot dans une veine profonde, souvent dans une jambe. Il peut aller dans les poumons.", type: "Diagnostic", specialite: "CCVT", anglais: "Deep Vein Thrombosis (DVT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thrombose%20veineuse%20profonde" }
  ] },
  { abr: "TVT", sens: [
    { nom: "Bandelette Vaginale Sans Tension", texte: "Petite bande placée sous le canal de l'urine, pour arrêter les fuites d'urine.", type: "Intervention", specialite: "Urologie", anglais: "Tension-Free Vaginal Tape (TVT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incontinence%20urinaire" }
  ] },
  { abr: "TVTO", sens: [
    { nom: "Bandelette Vaginale Sans Tension, Voie Transobturatrice", texte: "Petite bande placée sous le canal de l'urine, en passant par le côté du bassin, pour arrêter les fuites.", type: "Intervention", specialite: "Urologie", anglais: "Tension-Free Vaginal Tape-Obturator (TVT-O)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=incontinence%20urinaire" }
  ] },
  { abr: "Tx", sens: [
    { nom: "Traitement", texte: "Ce qui est fait ou donné pour soigner.", type: "Général", specialite: "Général", anglais: "Treatment (Tx)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/traitement/78979" },
    { nom: "Traumatisme", texte: "Blessure causée par un choc ou un accident.", type: "Diagnostic", specialite: "Général", anglais: "Trauma", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=traumatisme" }
  ] },

  /* ----- Les mots de la lettre T : des termes qui ne sont pas des abréviations ----- */

  { abr: "Tachycardie", sens: [
    { nom: "Cœur qui Bat Trop Vite", texte: "Plus de 100 battements par minute chez l'adulte au repos.", type: "Diagnostic", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachycardie" }
  ] },
  { abr: "Tachypnée", sens: [
    { nom: "Respiration Plus Rapide que la Normale", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tachypn%C3%A9e" }
  ] },
  { abr: "Tomographie par émission monophotonique", aussi: ["TEMP", "TEPS"], sens: [
    { nom: "Examen d'Images en Trois Dimensions avec un Produit Légèrement Radioactif", texte: "En anglais : SPECT.", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomographie%20par%20%C3%A9mission%20monophotonique" }
  ] },
  { abr: "Tension artérielle", sens: [
    { nom: "Pression du Sang dans les Artères", type: "Examen", specialite: "Cardiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=pression%20art%C3%A9rielle" }
  ] },
  { abr: "Téno-", aussi: ["Tén-", "Tendin-"], sens: [
    { nom: "Tendon", texte: "Exemple : tendinite, inflammation d'un tendon.", type: "Anatomie", specialite: "Orthopédie", verifie: true }
  ] },
  { abr: "Tomographie par émission de positons", aussi: ["TEP"], sens: [
    { nom: "Examen qui Montre les Zones Très Actives du Corps", texte: "Comme un cancer, avec un produit légèrement radioactif. En anglais : PET.", type: "Examen", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomographie%20par%20%C3%A9mission%20de%20positons" }
  ] },
  { abr: "Tératome", sens: [
    { nom: "Tumeur Rare qui Peut Contenir Plusieurs Tissus, Comme des Cheveux ou des Dents", texte: "On la trouve surtout aux ovaires et aux testicules.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9ratome" }
  ] },
  { abr: "Test de provocation", aussi: ["Challenge test"], sens: [
    { nom: "Test qui Expose la Personne à un Produit, Sous Surveillance", texte: "Pour voir si elle réagit.", type: "Examen", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9preuve%20de%20provocation" }
  ] },
  { abr: "Test itératif de latence à l'endormissement", sens: [
    { nom: "Test qui Mesure en Combien de Temps la Personne s'Endort", texte: "Fait pendant la journée.", type: "Examen", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Tétanos", sens: [
    { nom: "Maladie Causée par une Bactérie Entrée par une Plaie", texte: "Elle cause de fortes contractions des muscles. Il existe un vaccin.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9tanos" }
  ] },
  { abr: "Tétra-", sens: [
    { nom: "Quatre", texte: "Exemple : tétraplégie, paralysie des quatre membres.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "Tétraparésie", sens: [
    { nom: "Faiblesse des Deux Bras et des Deux Jambes", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9trapar%C3%A9sie" }
  ] },
  { abr: "Tétraplégie", sens: [
    { nom: "Paralysie des Deux Bras et des Deux Jambes", type: "Diagnostic", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9trapl%C3%A9gie" }
  ] },
  { abr: "Thalamus", sens: [
    { nom: "Partie Profonde du Cerveau qui Reçoit et Transmet les Messages", texte: "Une électrode peut y être placée contre les tremblements.", type: "Anatomie", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thalamus" }
  ] },
  { abr: "Thérapie par ondes de choc", sens: [
    { nom: "Ondes Envoyées à Travers la Peau", texte: "Pour traiter un tendon ou briser une pierre au rein.", type: "Intervention", specialite: "Physiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ondes%20de%20choc" }
  ] },
  { abr: "Thoracique", sens: [
    { nom: "Qui Concerne la Poitrine", type: "Anatomie", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thoracique" }
  ] },
  { abr: "Thoraco-", aussi: ["Thorac-"], sens: [
    { nom: "Poitrine", texte: "Exemple : thoracotomie, ouverture de la poitrine.", type: "Anatomie", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Thrombo-", sens: [
    { nom: "Caillot", texte: "Exemple : thrombose, caillot dans un vaisseau.", type: "Général", specialite: "Hémato-Onco", verifie: true }
  ] },
  { abr: "Thrombopathie", sens: [
    { nom: "Plaquettes qui Fonctionnent Mal", texte: "La personne saigne plus facilement.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thrombopathie" }
  ] },
  { abr: "Thrombopénie", sens: [
    { nom: "Pas Assez de Plaquettes dans le Sang", texte: "Bleus, petites taches rouges et saignements faciles.", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thrombop%C3%A9nie" }
  ] },
  { abr: "Thrombose", sens: [
    { nom: "Caillot dans un Vaisseau Sanguin", type: "Diagnostic", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=thrombose" }
  ] },
  { abr: "Timolol", aussi: ["Timoptic"], sens: [
    { nom: "Gouttes Pour les Yeux Contre le Glaucome", texte: "Elles font baisser la pression de l'œil.", type: "Médication", specialite: "Ophtalmologie", verifie: true }
  ] },
  { abr: "Tirage", sens: [
    { nom: "La Peau se Creuse Entre les Côtes ou au-Dessus du Sternum", texte: "Quand la personne respire avec effort.", type: "Examen", specialite: "Pneumologie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/tirage/78143" }
  ] },
  { abr: "Tomodensitométrie", aussi: ["Scanographie", "Tomographie assistée par ordinateur"], sens: [
    { nom: "Examen aux Rayons X qui Montre l'Intérieur du Corps en Tranches", texte: "On dit souvent « scan » ou « scanner ».", type: "Examen", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomodensitom%C3%A9trie" }
  ] },
  { abr: "Toxicité de l'oxygène", sens: [
    { nom: "Dommages Causés par Trop d'Oxygène", texte: "Aux poumons, aux yeux ou au cerveau.", type: "Diagnostic", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Toxine", sens: [
    { nom: "Poison Fabriqué par un Être Vivant", texte: "Comme une bactérie.", type: "Général", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=toxine" }
  ] },
  { abr: "Trachéo-", sens: [
    { nom: "Trachée, le Tube qui Amène l'Air aux Poumons", texte: "Exemple : trachéotomie.", type: "Anatomie", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Transfusion sanguine", sens: [
    { nom: "Sang d'un Donneur, Donné dans une Veine", texte: "Le sang au complet ou une partie du sang.", type: "Intervention", specialite: "Hémato-Onco", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=transfusion%20sanguine" }
  ] },
  { abr: "Transsudation", sens: [
    { nom: "Liquide qui Sort des Vaisseaux, Sans Inflammation", type: "Diagnostic", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=transsudation" }
  ] },
  { abr: "Trépanation", sens: [
    { nom: "Trou Fait dans l'Os du Crâne", texte: "Par exemple pour évacuer du sang.", type: "Intervention", specialite: "Neurochirurgie", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/tr%c3%a9panation/79427" }
  ] },
  { abr: "Triade de Virchow", sens: [
    { nom: "Trois Causes d'un Caillot", texte: "Sang trop lent, vaisseau abîmé et sang qui coagule trop.", type: "Général", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=Virchow%20%28triade%20de%29" }
  ] },
  { abr: "Trichotillomanie", sens: [
    { nom: "Besoin Difficile à Contrôler de s'Arracher les Cheveux ou les Poils", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trichotillomanie" }
  ] },
  { abr: "Triglycéride", sens: [
    { nom: "Type de Gras dans le Sang", type: "Labos", specialite: "Med Interne", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=triglyc%C3%A9ride" }
  ] },
  { abr: "Trismus", sens: [
    { nom: "Mâchoire Serrée", texte: "Difficulté à ouvrir la bouche.", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=trismus" }
  ] },
  { abr: "Trouble déficit de l'attention avec ou sans hyperactivité", sens: [
    { nom: "Difficulté à se Concentrer et à s'Organiser", texte: "Parfois avec un besoin de bouger.", type: "Diagnostic", specialite: "Psychiatrie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=hyperactivit%C3%A9%20avec%20d%C3%A9ficit%20de%20l%27attention" }
  ] },
  { abr: "Trouble du comportement en sommeil paradoxal", sens: [
    { nom: "La Personne Bouge, Crie ou Frappe en Vivant ses Rêves", type: "Diagnostic", specialite: "Neurologie", verifie: true }
  ] },
  { abr: "Trouble du désir sexuel hypoactif", sens: [
    { nom: "Manque de Désir Sexuel qui Dure et Dérange la Personne", type: "Diagnostic", specialite: "Psychiatrie", verifie: true }
  ] },
  { abr: "Troubles gastro-entériques", sens: [
    { nom: "Problèmes de l'Estomac ou de l'Intestin", texte: "Nausées, diarrhée, mal de ventre.", type: "Diagnostic", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Tumescente", sens: [
    { nom: "Gonflée", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tumescence" }
  ] },
  { abr: "Tumeur du cerveau", sens: [
    { nom: "Masse dans le Cerveau", texte: "Elle est bénigne ou cancéreuse.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tumeurs%20c%C3%A9r%C3%A9brales" }
  ] },
  { abr: "Tumeur du poumon", sens: [
    { nom: "Masse dans un Poumon", texte: "Elle est bénigne ou cancéreuse.", type: "Diagnostic", specialite: "Pneumologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=cancer%20du%20poumon" }
  ] },
  { abr: "Tumeur maligne", sens: [
    { nom: "Cancer", type: "Diagnostic", specialite: "Hémato-Onco", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/tumeur/80202" }
  ] },
  { abr: "Tumeurs de la région pinéale", aussi: ["Germinome"], sens: [
    { nom: "Tumeur au Centre du Cerveau", texte: "Elle peut bloquer le liquide du cerveau, ce qui demande parfois une dérivation.", type: "Diagnostic", specialite: "Neurochirurgie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=germinome" }
  ] },

  /* ----- Les fins de mots (-algie, -tomie…) ----- */

  { abr: "-tomie", sens: [
    { nom: "Couper, Ouvrir", texte: "Exemple : trachéotomie, une ouverture faite dans la trachée.", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=tomie" }
  ] },


  /* ===== 21 — LETTRE U ===== */

  { abr: "U", sens: [
    { nom: "Unité", texte: "Mesure de dose, par exemple pour l'insuline. À écrire en toutes lettres : « U » peut être lu comme un zéro.", type: "Médication", specialite: "Général", anglais: "Unit (U)", verifie: true }
  ] },
  { abr: "UC", aussi: ["U.C."], sens: [
    { nom: "Unité Coronarienne", texte: "Unité pour les personnes gravement malades du cœur.", type: "Administratif", specialite: "Cardiologie", anglais: "Coronary Care Unit (CCU)", verifie: true },
    { nom: "Urgence Cardiaque", texte: "Problème grave et soudain du cœur.", type: "Général", specialite: "Cardiologie", anglais: "Cardiac Emergency", verifie: true }
  ] },
  { abr: "UCDG", aussi: ["U.C.D.G."], sens: [
    { nom: "Unité de Courte Durée Gériatrique", texte: "Unité de l'hôpital pour soigner et remettre sur pied les personnes âgées fragiles.", type: "Administratif", specialite: "Gériatrie", anglais: "Acute Geriatric Unit", verifie: true }
  ] },
  { abr: "UCG", aussi: ["U.C.G."], sens: [
    { nom: "Gonadotrophines Chorioniques dans les Urines", texte: "Test de grossesse fait avec l'urine.", type: "Labos", specialite: "Gynécologie", anglais: "Urinary Chorionic Gonadotropin (UCG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gonadotrophine%20chorionique" }
  ] },
  { abr: "UCSC", sens: [
    { nom: "Unité de Court Séjour Chirurgicale", texte: "Unité pour les personnes opérées qui restent quelques jours.", type: "Administratif", specialite: "Général", anglais: "Short-Stay Surgical Unit", verifie: true }
  ] },
  { abr: "UD", aussi: ["U.D."], sens: [
    { nom: "Ulcère Duodénal", texte: "Plaie au début de l'intestin, souvent à cause d'une bactérie ou d'anti-inflammatoires.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Duodenal Ulcer (DU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ulc%C3%A8re%20duod%C3%A9nal" }
  ] },
  { abr: "UDI", aussi: ["U.D.I."], sens: [
    { nom: "Utilisateur de Drogues Injectables", texte: "Personne qui s'injecte des drogues.", type: "Général", specialite: "Psychiatrie", anglais: "People Who Inject Drugs (PWID)", appele: "UDIV", verifie: true }
  ] },
  { abr: "UDII", sens: [
    { nom: "Utilisateur de Drogues par Injection ou par Inhalation", texte: "Personne qui s'injecte ou qui fume des drogues.", type: "Général", specialite: "Psychiatrie", anglais: "People Who Inject or Inhale Drugs", verifie: true }
  ] },
  { abr: "UDIV", sens: [
    { nom: "Utilisateur de Drogues IntraVeineuses", texte: "Personne qui s'injecte des drogues dans une veine.", type: "Général", specialite: "Psychiatrie", anglais: "Intravenous Drug User (IVDU)", appele: "UDI", verifie: true }
  ] },
  { abr: "UG", aussi: ["U.G."], sens: [
    { nom: "Ulcère Gastrique", texte: "Plaie dans l'estomac, souvent à cause d'une bactérie ou d'anti-inflammatoires.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Gastric Ulcer (GU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ulc%C3%A8re%20gastrique" },
    { nom: "UroGénital", texte: "Qui concerne les voies urinaires et les organes génitaux.", type: "Anatomie", specialite: "Urologie", anglais: "Urogenital (UG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urog%C3%A9nital" }
  ] },
  { abr: "UHB", sens: [
    { nom: "Unité d'Hospitalisation Brève", texte: "Unité pour un court séjour, souvent après l'urgence.", type: "Administratif", specialite: "Général", anglais: "Short-Stay Unit", verifie: true }
  ] },
  { abr: "UI", sens: [
    { nom: "Unité Internationale", texte: "Mesure de dose, par exemple pour une vitamine ou une hormone.", type: "Médication", specialite: "Général", anglais: "International Unit (IU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=unit%C3%A9%20internationale" }
  ] },
  { abr: "UIV", aussi: ["U.I.V."], sens: [
    { nom: "Urographie IntraVeineuse", texte: "Radiographie des reins et de la vessie, après l'injection d'un produit dans une veine.", type: "Examen", specialite: "Urologie", anglais: "Intravenous Urography (IVU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urographie%20intraveineuse" }
  ] },
  { abr: "Ulc.", sens: [
    { nom: "Ulcère", texte: "Plaie profonde de la peau ou d'un organe, qui guérit mal.", type: "Diagnostic", specialite: "Général", anglais: "Ulcer", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ulc%C3%A8re" }
  ] },
  { abr: "Ung.", sens: [
    { nom: "Onguent", texte: "Crème grasse à appliquer sur la peau. Du latin « unguentum ».", type: "Médication", specialite: "Dermatologie", anglais: "Ointment (Ung.)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/onguent/56044" }
  ] },
  { abr: "UNG", aussi: ["U.N.G."], sens: [
    { nom: "Urétrite Non Gonococcique", texte: "Infection du canal de l'urine, causée par une autre bactérie que celle de la gonorrhée.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Nongonococcal Urethritis (NGU)", verifie: true }
  ] },
  { abr: "UPPP", aussi: ["U.P.P.P."], sens: [
    { nom: "UvuloPalatoPharyngoPlastie", texte: "Opération de la gorge contre le ronflement et l'apnée du sommeil.", type: "Intervention", specialite: "ORL", anglais: "Uvulopalatopharyngoplasty (UPPP)", verifie: true }
  ] },
  { abr: "UPR", aussi: ["U.P.R."], sens: [
    { nom: "UrétéroPyélographie Rétrograde", texte: "Radiographie des reins et des uretères, avec un produit injecté par la vessie.", type: "Examen", specialite: "Urologie", anglais: "Retrograde Pyelogram", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ur%C3%A9t%C3%A9ropy%C3%A9lographie%20r%C3%A9trograde" }
  ] },
  { abr: "Urg.", sens: [
    { nom: "Urgence", texte: "Problème à soigner tout de suite, ou service qui s'en occupe.", type: "Général", specialite: "Général", anglais: "Emergency", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urgence" }
  ] },
  { abr: "Urol.", aussi: ["Uro."], sens: [
    { nom: "Urologie", texte: "Spécialité des voies urinaires et de la prostate.", type: "Général", specialite: "Urologie", anglais: "Urology", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urologie" }
  ] },
  { abr: "US", aussi: ["U.S."], sens: [
    { nom: "UltraSons", texte: "Sons très aigus, utilisés pour l'échographie ou certains traitements.", type: "Examen", specialite: "Général", anglais: "Ultrasound (US)", appele: "échographie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ultrasons" }
  ] },
  { abr: "USI", aussi: ["U.S.I."], sens: [
    { nom: "Unité de Soins Intensifs", texte: "Unité pour les personnes gravement malades, surveillées sans arrêt.", type: "Administratif", specialite: "Général", anglais: "Intensive Care Unit (ICU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=soins%20intensifs" }
  ] },
  { abr: "USP", aussi: ["U.S.P."], sens: [
    { nom: "Unité de Soins Palliatifs", texte: "Unité qui soulage les personnes ayant une maladie qui ne peut pas guérir.", type: "Administratif", specialite: "Hémato-Onco", anglais: "Palliative Care Unit (PCU)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=soins%20palliatifs" }
  ] },
  { abr: "USPA", aussi: ["U.S.P.A."], sens: [
    { nom: "Unité de Soins Post-Anesthésie", texte: "Salle où la personne se réveille après une opération.", type: "Administratif", specialite: "Anesthésie", anglais: "Post-Anesthesia Care Unit (PACU)", appelee: "salle de réveil", verifie: true }
  ] },
  { abr: "UTOG", aussi: ["U.T.O.G."], sens: [
    { nom: "Utérus, Trompes, Ovaires, Glaire", texte: "Ce qui est vérifié pendant un examen gynécologique.", type: "Examen", specialite: "Gynécologie", anglais: "Uterus, Tubes, Ovaries, Mucus", verifie: true }
  ] },
  { abr: "UV", aussi: ["U.V."], sens: [
    { nom: "UltraViolet", texte: "Rayons invisibles du soleil, qui peuvent brûler la peau. Servent aussi à traiter certaines maladies de la peau.", type: "Général", specialite: "Dermatologie", anglais: "Ultraviolet (UV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ultraviolet" },
    { nom: "Urographie IntraVeineuse", texte: "Radiographie des reins et de la vessie, après l'injection d'un produit dans une veine.", type: "Examen", specialite: "Urologie", anglais: "Intravenous Urography (IVU)", appelee: "UIV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urographie%20intraveineuse" }
  ] },

  /* ----- Les mots de la lettre U : des termes qui ne sont pas des abréviations ----- */

  { abr: "Ulcère œsophagien", sens: [
    { nom: "Plaie dans l'Œsophage", texte: "Souvent causée par l'acide de l'estomac.", type: "Diagnostic", specialite: "Gastrologie", verifie: true }
  ] },
  { abr: "Ungu-", sens: [
    { nom: "Ongle", texte: "Exemple : unguéal, qui concerne l'ongle.", type: "Anatomie", specialite: "Dermatologie", verifie: true }
  ] },
  { abr: "Unilatéral", sens: [
    { nom: "D'un Seul Côté", type: "Général", specialite: "Général", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/unilat%c3%a9ral/80574" }
  ] },
  { abr: "Urétér-", sens: [
    { nom: "Uretère, le Tube Entre le Rein et la Vessie", texte: "Exemple : urétérite.", type: "Anatomie", specialite: "Urologie", verifie: true }
  ] },
  { abr: "Urétr-", sens: [
    { nom: "Urètre, le Canal par où Sort l'Urine", texte: "Exemple : urétrite.", type: "Anatomie", specialite: "Urologie", verifie: true }
  ] },
  { abr: "Uro-", aussi: ["Uré-"], sens: [
    { nom: "Urine", texte: "Exemple : urologie.", type: "Général", specialite: "Urologie", verifie: true }
  ] },
  { abr: "Urinaire", sens: [
    { nom: "Qui Concerne l'Urine", type: "Général", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urinaire" }
  ] },
  { abr: "Urine", sens: [
    { nom: "Liquide Fabriqué par les Reins, qui Élimine les Déchets", texte: "On dit aussi « pipi ».", type: "Labos", specialite: "Urologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urine" }
  ] },
  { abr: "Urosepsis", sens: [
    { nom: "Infection Grave de Tout le Corps, Partie des Voies Urinaires", texte: "C'est une urgence.", type: "Diagnostic", specialite: "Urologie", verifie: true }
  ] },
  { abr: "Urticaire", sens: [
    { nom: "Plaques Rouges et Gonflées qui Démangent", texte: "Souvent à cause d'une allergie.", type: "Diagnostic", specialite: "Immuno-Allergie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urticaire" }
  ] },
  { abr: "Urticaire ecchymotique", sens: [
    { nom: "Plaques d'Urticaire qui Laissent des Marques Mauves", texte: "Comme des bleus.", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=urticaire" }
  ] },
  { abr: "Utéro-", aussi: ["Utér-"], sens: [
    { nom: "Utérus", texte: "Exemple : utérin, qui concerne l'utérus.", type: "Anatomie", specialite: "Gynécologie", verifie: true }
  ] },
  { abr: "Uvulo-palato-pharyngoplastie", sens: [
    { nom: "Opération de la Gorge Contre le Ronflement et l'Apnée du Sommeil", type: "Intervention", specialite: "ORL", verifie: true }
  ] },


  /* ===== 22 — LETTRE V ===== */

  { abr: "V°", sens: [
    { nom: "Vomissement", texte: "Le fait de rejeter par la bouche ce qui est dans l'estomac.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Vomiting", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vomissement" }
  ] },
  { abr: "vomiss.", sens: [
    { nom: "Vomissement", texte: "Le fait de rejeter par la bouche ce qui est dans l'estomac.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Vomiting", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vomissement" }
  ] },
  { abr: "v.", aussi: ["V"], sens: [
    { nom: "Veine, Veineux", texte: "Vaisseau qui ramène le sang vers le cœur. « Veineux » : qui concerne les veines.", type: "Anatomie", specialite: "CCVT", anglais: "Vein (v.)", verifie: true }
  ] },
  { abr: "V…", aussi: ["v.", "V1 – V2"], sens: [
    { nom: "Vertèbre (avec un Chiffre)", texte: "Un des os empilés qui forment la colonne. Le chiffre qui suit dit lequel.", type: "Anatomie", specialite: "Orthopédie", anglais: "Vertebra", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vert%C3%A8bre" }
  ] },
  { abr: "V", sens: [
    { nom: "Volt", texte: "Unité de mesure de la tension électrique.", type: "Général", specialite: "Général", anglais: "Volt (V)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/volt/82478" }
  ] },
  { abr: "VA", aussi: ["V.A."], sens: [
    { nom: "Verres Actuels", texte: "Lunettes que la personne porte déjà, au moment de l'examen de la vue.", type: "Examen", specialite: "Ophtalmologie", anglais: "Current Glasses", verifie: true }
  ] },
  { abr: "VAS", aussi: ["V.A.S.", "VAES"], sens: [
    { nom: "Voies Aériennes Supérieures", texte: "Le haut du chemin de l'air : nez, bouche, gorge et larynx.", type: "Anatomie", specialite: "Pneumologie", anglais: "Upper Airways", appelee: "voies respiratoires supérieures", verifie: true }
  ] },
  { abr: "VAT", sens: [
    { nom: "Vaccin AntiTétanique", texte: "Vaccin qui protège contre le tétanos.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Tetanus Vaccine", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vaccin%20antit%C3%A9tanique" }
  ] },
  { abr: "VB", aussi: ["V.B."], sens: [
    { nom: "Vésicule Biliaire", texte: "Petite poche sous le foie qui garde la bile.", type: "Anatomie", specialite: "Gastrologie", anglais: "Gallbladder (GB)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=v%C3%A9sicule%20biliaire" },
    { nom: "Voies Biliaires", texte: "Canaux qui amènent la bile du foie vers l'intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Biliary Tract", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=voies%20biliaires" },
    { nom: "Voie Buccale", texte: "Par la bouche.", type: "Médication", specialite: "Général", anglais: "Oral Route (PO)", appelee: "voie orale", verifie: true }
  ] },
  { abr: "VC", aussi: ["V.C.", "Vt"], sens: [
    { nom: "Verres de Contact", texte: "Petites lentilles posées sur l'œil pour corriger la vue.", type: "Général", specialite: "Ophtalmologie", anglais: "Contact Lenses (CL)", appele: "lentilles cornéennes", verifie: true },
    { nom: "Volume Courant", texte: "Quantité d'air qui entre et sort des poumons à chaque respiration normale.", type: "Examen", specialite: "Pneumologie", anglais: "Tidal Volume (VT)", appele: "volume tidal", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20courant" }
  ] },
  { abr: "VCG", sens: [
    { nom: "VectoCardioGramme", texte: "Examen qui montre l'activité électrique du cœur sous forme de boucles, au lieu des tracés de l'électrocardiogramme.", type: "Examen", specialite: "Cardiologie", anglais: "Vectorcardiogram (VCG)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vectocardiogramme" }
  ] },
  { abr: "VCI", aussi: ["V.C.I."], sens: [
    { nom: "Veine Cave Inférieure", texte: "Grosse veine qui ramène au cœur le sang du bas du corps.", type: "Anatomie", specialite: "CCVT", anglais: "Inferior Vena Cava (IVC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20cave%20inf%C3%A9rieure" }
  ] },
  { abr: "VCN", aussi: ["V.C.N."], sens: [
    { nom: "Vitesse de Conduction Nerveuse", texte: "Examen qui mesure à quelle vitesse les nerfs transmettent un signal électrique.", type: "Examen", specialite: "Neurologie", anglais: "Nerve Conduction Velocity (NCV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitesse%20de%20conduction" }
  ] },
  { abr: "VCS", aussi: ["V.C.S."], sens: [
    { nom: "Veine Cave Supérieure", texte: "Grosse veine qui ramène au cœur le sang du haut du corps. Quand elle est bloquée (« syndrome de la veine cave supérieure »), le visage et les bras enflent.", type: "Anatomie", specialite: "CCVT", anglais: "Superior Vena Cava (SVC)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20cave%20sup%C3%A9rieure" }
  ] },
  { abr: "VD", aussi: ["V.D."], sens: [
    { nom: "Ventricule Droit", texte: "Partie du cœur qui envoie le sang vers les poumons.", type: "Anatomie", specialite: "Cardiologie", anglais: "Right Ventricle (RV)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/ventricule/81440" },
    { nom: "Maladie Vénérienne (Venereal Disease)", texte: "Ancien nom des infections transmises par les relations sexuelles. On dit maintenant ITSS.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Venereal Disease (VD)", appelee: "ITSS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=maladie%20v%C3%A9n%C3%A9rienne" }
  ] },
  { abr: "VDRL", aussi: ["V.D.R.L."], sens: [
    { nom: "Venereal Disease Research Laboratory", texte: "Prise de sang qui dépiste la syphilis.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Venereal Disease Research Laboratory test (VDRL)", verifie: true }
  ] },
  { abr: "VE", aussi: ["V.E."], sens: [
    { nom: "Volume d'Éjection", texte: "Quantité de sang que le cœur pousse à chaque battement.", type: "Examen", specialite: "Cardiologie", anglais: "Stroke Volume (SV)", appele: "volume d'éjection systolique", verifie: true },
    { nom: "Volume Expiratoire", texte: "Quantité d'air soufflée hors des poumons.", type: "Examen", specialite: "Pneumologie", anglais: "Expiratory Volume", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20expiratoire" }
  ] },
  { abr: "VEB", aussi: ["V.E.B."], sens: [
    { nom: "Virus d'Epstein-Barr", texte: "Virus très courant qui cause la mononucléose.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Epstein-Barr Virus (EBV)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/virus_d_Epstein-Barr/10910589" }
  ] },
  { abr: "VEF", aussi: ["V.E.F."], sens: [
    { nom: "Volume Expiratoire Forcé", texte: "Quantité d'air qu'on peut souffler en forçant, mesurée pendant un test de respiration.", type: "Examen", specialite: "Pneumologie", anglais: "Forced Expiratory Volume (FEV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20expiratoire%20maximal%20par%20seconde" }
  ] },
  { abr: "VEMS", aussi: ["V.E.M.S.", "VEM1"], sens: [
    { nom: "Volume Expiratoire Maximal en une Seconde", texte: "Quantité d'air soufflée en une seconde, le plus fort possible. Sert à dépister l'asthme et la MPOC.", type: "Examen", specialite: "Pneumologie", anglais: "Forced Expiratory Volume in 1 second (FEV1)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20expiratoire%20maximal%20par%20seconde" }
  ] },
  { abr: "VER", aussi: ["V.E.R."], sens: [
    { nom: "Volume Expiratoire de Réserve", texte: "Air qu'on peut encore souffler en forçant, après avoir soufflé normalement.", type: "Examen", specialite: "Pneumologie", anglais: "Expiratory Reserve Volume (ERV)", appele: "VRE", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20de%20r%C3%A9serve%20expiratoire" }
  ] },
  { abr: "VRE", aussi: ["V.R.E."], sens: [
    { nom: "Volume de Réserve Expiratoire", texte: "Air qu'on peut encore souffler en forçant, après avoir soufflé normalement.", type: "Examen", specialite: "Pneumologie", anglais: "Expiratory Reserve Volume (ERV)", appele: "VER", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20de%20r%C3%A9serve%20expiratoire" }
  ] },
  { abr: "v.g.", sens: [
    { nom: "Verbi Gratia (par Exemple)", texte: "Expression latine qui veut dire « par exemple ».", type: "Général", specialite: "Général", anglais: "For example (e.g.)", appele: "p. ex.", verifie: true }
  ] },
  { abr: "VG", aussi: ["V.G."], sens: [
    { nom: "Ventricule Gauche", texte: "Partie du cœur qui envoie le sang dans tout le corps.", type: "Anatomie", specialite: "Cardiologie", anglais: "Left Ventricle (LV)", verifie: true }
  ] },
  { abr: "VGM", sens: [
    { nom: "Volume Globulaire Moyen", texte: "Taille moyenne des globules rouges, mesurée dans la formule sanguine. Aide à trouver la cause d'une anémie.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Corpuscular Volume (MCV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20globulaire%20moyen" }
  ] },
  { abr: "VHC", aussi: ["V.H.C."], sens: [
    { nom: "Virus de l'Hépatite C", texte: "Virus qui s'attaque au foie, transmis surtout par le sang.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Hepatitis C Virus (HCV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=virus%20de%20l%27h%C3%A9patite%20c" }
  ] },
  { abr: "VIA", aussi: ["V.I.A."], sens: [
    { nom: "Voie Intra-Artérielle", texte: "Injection dans une artère.", type: "Médication", specialite: "Général", anglais: "Intra-arterial Route (IA)", verifie: true }
  ] },
  { abr: "VIH", aussi: ["V.I.H."], sens: [
    { nom: "Virus de l'Immunodéficience Humaine", texte: "Virus qui affaiblit les défenses du corps. Sans traitement, il mène au sida.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Human Immunodeficiency Virus (HIV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=virus%20de%20l%27immunod%C3%A9ficience%20humaine" }
  ] },
  { abr: "VIM", aussi: ["V.I.M."], sens: [
    { nom: "Voie IntraMusculaire", texte: "Injection dans un muscle.", type: "Médication", specialite: "Général", anglais: "Intramuscular Route (IM)", appelee: "IM", verifie: true }
  ] },
  { abr: "VIMR", aussi: ["V.I.M.R."], sens: [
    { nom: "Volume Inspiratoire Maximal de Réserve", texte: "Air qu'on peut encore inspirer en forçant, après avoir inspiré normalement.", type: "Examen", specialite: "Pneumologie", anglais: "Inspiratory Reserve Volume (IRV)", appele: "VRI", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20de%20r%C3%A9serve%20inspiratoire" }
  ] },
  { abr: "VIMS", aussi: ["V.I.M.S."], sens: [
    { nom: "Volume Inspiratoire Maximal en une Seconde", texte: "Quantité d'air qu'on peut inspirer en une seconde, le plus fort possible.", type: "Examen", specialite: "Pneumologie", anglais: "Forced Inspiratory Volume in 1 second (FIV1)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20inspiratoire%20maximal%20par%20seconde" }
  ] },
  { abr: "vit.", sens: [
    { nom: "Vitamine", texte: "Substance que le corps ne fabrique pas assez et qu'il trouve dans la nourriture.", type: "Médication", specialite: "Général", anglais: "Vitamin (vit.)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitamine" }
  ] },
  { abr: "VLDL", aussi: ["V.L.D.L."], sens: [
    { nom: "Lipoprotéines de Très Basse Densité (Very Low Density Lipoproteins)", texte: "Transporteurs de gras dans le sang, surtout des triglycérides.", type: "Labos", specialite: "Med Interne", anglais: "Very Low Density Lipoproteins (VLDL)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lipoprot%C3%A9ine%20de%20tr%C3%A8s%20basse%20densit%C3%A9" }
  ] },
  { abr: "VM", aussi: ["V.M."], sens: [
    { nom: "Valvule Mitrale", texte: "Valve du cœur entre l'oreillette gauche et le ventricule gauche.", type: "Anatomie", specialite: "Cardiologie", anglais: "Mitral Valve (MV)", appelee: "valve mitrale", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=valvule%20mitrale" },
    { nom: "Ventilation Minute", texte: "Quantité d'air respirée en une minute.", type: "Examen", specialite: "Pneumologie", anglais: "Minute Ventilation", appelee: "volume minute", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ventilation%20minute" }
  ] },
  { abr: "VMA", aussi: ["V.M.A."], sens: [
    { nom: "Acide VanillylMandélique", texte: "Substance mesurée dans l'urine pour chercher certaines tumeurs qui fabriquent de l'adrénaline.", type: "Labos", specialite: "Endocrinologie", anglais: "Vanillylmandelic Acid (VMA)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=acide%20vanillylmand%C3%A9lique" }
  ] },
  { abr: "VO", aussi: ["V.O."], sens: [
    { nom: "Voie Orale", texte: "Par la bouche.", type: "Médication", specialite: "Général", anglais: "By Mouth (PO)", appelee: "PO, per os", verifie: true }
  ] },
  { abr: "VOI", aussi: ["V.O.I."], sens: [
    { nom: "Ventilation Obligatoire Intermittente", texte: "Réglage du respirateur qui donne un nombre fixe de respirations, tout en laissant la personne respirer d'elle-même entre deux.", type: "Intervention", specialite: "Pneumologie", anglais: "Intermittent Mandatory Ventilation (IMV)", verifie: true }
  ] },
  { abr: "Vol.", sens: [
    { nom: "Volume", texte: "Espace occupé, ou quantité de liquide ou d'air.", type: "Général", specialite: "Général", anglais: "Volume (vol.)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/volume/82504" }
  ] },
  { abr: "V/P", sens: [
    { nom: "Ventilation/Perfusion", texte: "Rapport entre l'air qui arrive dans les poumons et le sang qui y circule. La « scintigraphie V/P » cherche une embolie pulmonaire.", type: "Examen", specialite: "Pneumologie", anglais: "Ventilation/Perfusion (V/Q)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=rapport%20ventilation-perfusion" }
  ] },
  { abr: "VP", aussi: ["V.P."], sens: [
    { nom: "Veine Porte", texte: "Veine qui amène au foie le sang venu de l'intestin.", type: "Anatomie", specialite: "Gastrologie", anglais: "Portal Vein (PV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20porte" },
    { nom: "Volume Plasmatique", texte: "Quantité de plasma, la partie liquide du sang.", type: "Labos", specialite: "Hémato-Onco", anglais: "Plasma Volume (PV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20plasmatique" }
  ] },
  { abr: "V&P", aussi: ["V.P."], sens: [
    { nom: "Vagotomie et Pyloroplastie", texte: "Ancienne opération contre les ulcères : on coupe le nerf qui fait produire l'acide et on élargit la sortie de l'estomac.", type: "Intervention", specialite: "Gastrologie", anglais: "Vagotomy and Pyloroplasty (V&P)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vagotomie" }
  ] },
  { abr: "VPM", aussi: ["V.P.M."], sens: [
    { nom: "Volume Plaquettaire Moyen", texte: "Taille moyenne des plaquettes, mesurée dans la formule sanguine.", type: "Labos", specialite: "Hémato-Onco", anglais: "Mean Platelet Volume (MPV)", verifie: true }
  ] },
  { abr: "VPPI", aussi: ["V.P.P.I."], sens: [
    { nom: "Ventilation en Pression Positive Intermittente", texte: "Respiration aidée par une machine qui pousse de l'air dans les poumons.", type: "Intervention", specialite: "Pneumologie", anglais: "Intermittent Positive Pressure Ventilation (IPPV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ventilation%20m%C3%A9canique%20en%20pression%20positive" }
  ] },
  { abr: "VPPB", aussi: ["V.P.P.B."], sens: [
    { nom: "Vertige Paroxystique Positionnel Bénin", texte: "Vertige court et fort quand on bouge la tête, causé par de petits cristaux déplacés dans l'oreille interne. Sans danger.", type: "Diagnostic", specialite: "ORL", anglais: "Benign Paroxysmal Positional Vertigo (BPPV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vertige%20paroxystique%20positionnel%20b%C3%A9nin" }
  ] },
  { abr: "VPB", sens: [
    { nom: "Extrasystole Ventriculaire (Ventricular Premature Beat)", texte: "Battement du cœur qui arrive trop tôt, parti d'un ventricule. Souvent sans danger.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Ventricular Premature Beat (VPB)", appelee: "ESV", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=extrasystole%20ventriculaire" }
  ] },
  { abr: "VME", sens: [
    { nom: "Version par Manœuvre Externe", texte: "Le médecin tourne le bébé à la main, à travers le ventre de la mère, pour qu'il se place la tête en bas avant l'accouchement.", type: "Intervention", specialite: "Gynécologie", anglais: "External Cephalic Version (ECV)", appelee: "version céphalique externe", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=version%20par%20man%C5%93uvres%20externes" }
  ] },
  { abr: "VR", aussi: ["V.R."], sens: [
    { nom: "Voies Respiratoires", texte: "Chemin que prend l'air pour aller aux poumons : nez, gorge, trachée, bronches.", type: "Anatomie", specialite: "Pneumologie", anglais: "Airways", verifie: true },
    { nom: "Volume Résiduel", texte: "Air qui reste dans les poumons même après avoir soufflé au maximum.", type: "Examen", specialite: "Pneumologie", anglais: "Residual Volume (RV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20r%C3%A9siduel" }
  ] },
  { abr: "VRI", aussi: ["V.R.I."], sens: [
    { nom: "Voies Respiratoires Inférieures", texte: "Trachée, bronches et poumons.", type: "Anatomie", specialite: "Pneumologie", anglais: "Lower Respiratory Tract", verifie: true },
    { nom: "Volume de Réserve Inspiratoire", texte: "Air qu'on peut encore inspirer en forçant, après avoir inspiré normalement.", type: "Examen", specialite: "Pneumologie", anglais: "Inspiratory Reserve Volume (IRV)", appele: "VIMR", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20de%20r%C3%A9serve%20inspiratoire" }
  ] },
  { abr: "VRS", aussi: ["V.R.S."], sens: [
    { nom: "Virus Respiratoire Syncytial", texte: "Virus du rhume, dangereux pour les bébés (bronchiolite) et les personnes âgées.", type: "Labos", specialite: "Microbio-Infectiologie", anglais: "Respiratory Syncytial Virus (RSV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=virus%20respiratoire%20syncytial" },
    { nom: "Voies Respiratoires Supérieures", texte: "Le haut du chemin de l'air : nez, bouche, gorge et larynx.", type: "Anatomie", specialite: "Pneumologie", anglais: "Upper Respiratory Tract", appelee: "VAS", verifie: true }
  ] },
  { abr: "VS", aussi: ["V.S."], sens: [
    { nom: "Vitesse de Sédimentation", texte: "Prise de sang qui montre s'il y a de l'inflammation dans le corps.", type: "Labos", specialite: "Hémato-Onco", anglais: "Erythrocyte Sedimentation Rate (ESR)", appelee: "VSG", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitesse%20de%20s%C3%A9dimentation" },
    { nom: "Volume Sanguin", texte: "Quantité totale de sang dans le corps.", type: "Labos", specialite: "Hémato-Onco", anglais: "Blood Volume", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volume%20sanguin" }
  ] },
  { abr: "VSG", aussi: ["V.S.G."], sens: [
    { nom: "Vitesse de Sédimentation Globulaire", texte: "Prise de sang qui montre s'il y a de l'inflammation dans le corps.", type: "Labos", specialite: "Hémato-Onco", anglais: "Erythrocyte Sedimentation Rate (ESR)", appelee: "VS", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitesse%20de%20s%C3%A9dimentation%20globulaire" }
  ] },
  { abr: "VSE", aussi: ["V.S.E."], sens: [
    { nom: "Veine Saphène Externe", texte: "Veine sous la peau, à l'arrière du mollet. Son nom actuel est « petite veine saphène ».", type: "Anatomie", specialite: "CCVT", anglais: "Small Saphenous Vein (SSV)", appelee: "petite veine saphène", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20saph%C3%A8ne%20externe" }
  ] },
  { abr: "VSI", aussi: ["V.S.I."], sens: [
    { nom: "Veine Saphène Interne", texte: "Longue veine sous la peau, à l'intérieur de la jambe. Souvent prise pour les pontages du cœur. Son nom actuel est « grande veine saphène ».", type: "Anatomie", specialite: "CCVT", anglais: "Great Saphenous Vein (GSV)", appelee: "grande veine saphène", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=veine%20saph%C3%A8ne%20interne" }
  ] },
  { abr: "VTDVD", aussi: ["V.T.D.V.D."], sens: [
    { nom: "Volume TéléDiastolique du Ventricule Droit", texte: "Quantité de sang dans le ventricule droit quand il est le plus rempli, juste avant de se contracter.", type: "Examen", specialite: "Cardiologie", anglais: "Right Ventricular End-Diastolic Volume (RVEDV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9l%C3%A9diastolique" }
  ] },
  { abr: "VTDVG", aussi: ["V.T.D.V.G."], sens: [
    { nom: "Volume TéléDiastolique du Ventricule Gauche", texte: "Quantité de sang dans le ventricule gauche quand il est le plus rempli, juste avant de se contracter.", type: "Examen", specialite: "Cardiologie", anglais: "Left Ventricular End-Diastolic Volume (LVEDV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=t%C3%A9l%C3%A9diastolique" }
  ] },
  { abr: "VV", aussi: ["V.V."], sens: [
    { nom: "Veines Variqueuses", texte: "Veines gonflées et tordues, surtout aux jambes. On dit aussi « varices ».", type: "Diagnostic", specialite: "CCVT", anglais: "Varicose Veins", appelee: "varices", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/maladies-veineuses/varices" },
    { nom: "Verrues Vulgaires", texte: "Verrues courantes, souvent sur les mains, causées par un virus.", type: "Diagnostic", specialite: "Dermatologie", anglais: "Common Warts", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cutan%C3%A9s/infections-virales-de-la-peau/verrues" },
    { nom: "VulvoVaginite", texte: "Inflammation de la vulve et du vagin, souvent à cause d'une infection.", type: "Diagnostic", specialite: "Gynécologie", anglais: "Vulvovaginitis", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vulvovaginite" }
  ] },
  { abr: "VVA", sens: [
    { nom: "Vaccin Vivant Atténué", texte: "Vaccin fait avec un microbe vivant mais affaibli, par exemple contre la rougeole. À éviter quand les défenses du corps sont affaiblies.", type: "Médication", specialite: "Microbio-Infectiologie", anglais: "Live Attenuated Vaccine (LAV)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vaccin%20vivant%20att%C3%A9nu%C3%A9" }
  ] },
  { abr: "Vx", aussi: ["VX"], sens: [
    { nom: "Vaisseaux", texte: "Tubes qui transportent le sang : artères, veines et capillaires.", type: "Anatomie", specialite: "CCVT", anglais: "Vessels", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/vaisseau/80940" }
  ] },
  { abr: "VZ", aussi: ["V.Z.", "VZV"], sens: [
    { nom: "Varicelle-Zona", texte: "Virus qui cause la varicelle. Il peut se réveiller des années plus tard et causer le zona.", type: "Diagnostic", specialite: "Microbio-Infectiologie", anglais: "Varicella-Zoster (VZ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=varicelle" }
  ] },

  /* ----- Les mots de la lettre V : des termes qui ne sont pas des abréviations ----- */

  { abr: "Vaccin", sens: [
    { nom: "Produit qui Apprend au Corps à se Défendre Contre un Microbe", texte: "Souvent donné par une piqûre.", type: "Médication", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vaccin" }
  ] },
  { abr: "Vaccination", sens: [
    { nom: "Le Fait de Recevoir un Vaccin", texte: "Pour se protéger d'un virus ou d'une bactérie.", type: "Intervention", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vaccination" }
  ] },
  { abr: "Vaginisme", sens: [
    { nom: "Contraction Involontaire des Muscles du Vagin", texte: "Elle rend la pénétration douloureuse ou impossible.", type: "Diagnostic", specialite: "Gynécologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vaginisme" }
  ] },
  { abr: "Varicelle", sens: [
    { nom: "Maladie Contagieuse Causée par un Virus, Surtout Chez les Enfants", texte: "Fièvre, puis petits boutons remplis de liquide qui démangent. Le même virus peut causer le zona plus tard.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=varicelle" }
  ] },
  { abr: "Vasculaire", sens: [
    { nom: "Qui Concerne les Vaisseaux Sanguins", type: "Anatomie", specialite: "CCVT", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vasculaire" }
  ] },
  { abr: "Vascularite", sens: [
    { nom: "Inflammation de la Paroi des Vaisseaux Sanguins", type: "Diagnostic", specialite: "Rhumatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vascularite" }
  ] },
  { abr: "Vasculopathies", sens: [
    { nom: "Maladies des Vaisseaux Sanguins", type: "Diagnostic", specialite: "CCVT", verifie: true }
  ] },
  { abr: "Vaso-", aussi: ["Vas-", "Vasculo-"], sens: [
    { nom: "Vaisseau Sanguin", texte: "Exemple : vasodilatation, quand un vaisseau s'élargit.", type: "Anatomie", specialite: "CCVT", verifie: true }
  ] },
  { abr: "Vertige", sens: [
    { nom: "Impression que Tout Tourne Autour de Soi", texte: "Dans la langue courante, on dit souvent « étourdissement ».", type: "Diagnostic", specialite: "ORL", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vertige" }
  ] },
  { abr: "Virémie", sens: [
    { nom: "Présence d'un Virus dans le Sang", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vir%C3%A9mie" }
  ] },
  { abr: "Virus du papillome humain", sens: [
    { nom: "Virus Transmis par les Relations Sexuelles", texte: "Il peut causer des verrues génitales et, à long terme, certains cancers, comme celui du col de l'utérus. Un vaccin protège.", type: "Labos", specialite: "Microbio-Infectiologie", verifie: true }
  ] },
  { abr: "Vitamine", sens: [
    { nom: "Substance de la Nourriture Dont le Corps A Besoin", type: "Médication", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=vitamine" }
  ] },
  { abr: "Voie orale", sens: [
    { nom: "Par la Bouche", type: "Médication", specialite: "Général", verifie: true }
  ] },
  { abr: "Voies respiratoires", sens: [
    { nom: "Chemin que Prend l'Air Pour Aller aux Poumons", texte: "Nez, gorge, trachée, bronches.", type: "Anatomie", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Volvulus", sens: [
    { nom: "Torsion d'une Partie de l'Intestin sur Elle-Même", texte: "L'intestin est bloqué et le sang peut ne plus passer : c'est une urgence.", type: "Diagnostic", specialite: "Gastrologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=volvulus" }
  ] },


  /* ===== 23 — LETTRE W ===== */

  { abr: "W", sens: [
    { nom: "Watt", texte: "Unité de mesure de la puissance électrique.", type: "Général", specialite: "Général", anglais: "Watt (W)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=watt" },
    { nom: "Wedge Pulmonaire", texte: "Pression mesurée au bout d'une sonde coincée (« wedge ») dans une petite artère du poumon. Elle renseigne sur la pression dans le côté gauche du cœur.", type: "Examen", specialite: "Cardiologie", anglais: "Pulmonary Capillary Wedge Pressure (PCWP)", appele: "pression capillaire pulmonaire bloquée", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=wedge" }
  ] },
  { abr: "Wb", sens: [
    { nom: "Weber", texte: "Unité de mesure du flux magnétique.", type: "Général", specialite: "Général", anglais: "Weber (Wb)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=weber" }
  ] },
  { abr: "WDR", aussi: ["W.D.R."], sens: [
    { nom: "Neurone à Large Gamme Dynamique (Wide Dynamic Range)", texte: "Cellule nerveuse de la moelle épinière qui réagit autant au toucher léger qu'à la douleur.", type: "Anatomie", specialite: "Neurologie", anglais: "Wide Dynamic Range Neuron (WDR)", verifie: true }
  ] },
  { abr: "WPW", aussi: ["W.P.W."], sens: [
    { nom: "Syndrome de Wolff-Parkinson-White", texte: "Anomalie du cœur : un passage électrique en trop peut faire battre le cœur très vite, par moments.", type: "Diagnostic", specialite: "Cardiologie", anglais: "Wolff-Parkinson-White Syndrome (WPW)", verifie: true, source: "https://www.msdmanuals.com/fr/accueil/troubles-cardiaques-et-vasculaires/troubles-du-rythme-cardiaque/syndrome-de-wolff-parkinson-white-wpw" }
  ] },


  /* ===== 24 — LETTRE X ===== */

  { abr: "X", aussi: ["x"], sens: [
    { nom: "Nombre de Fois", texte: "Sert à dire combien de fois. Exemple : « 3 x par jour ».", type: "Général", specialite: "Général", anglais: "Times (x)", verifie: true },
    { nom: "Par", texte: "Sert entre deux mesures. Exemple : une plaie de 2 x 3 cm.", type: "Général", specialite: "Général", anglais: "By (x)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/par/57821" },
    { nom: "Inconnu", texte: "Remplace une donnée qu'on ne connaît pas, par exemple un nom ou une valeur.", type: "Général", specialite: "Général", anglais: "Unknown", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/inconnu/42349" },
    { nom: "Exophorie de Loin", texte: "Œil qui a tendance à dévier vers l'extérieur quand on regarde au loin. La déviation reste cachée tant que les deux yeux travaillent ensemble.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Exophoria at distance (X)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=exophorie" }
  ] },
  { abr: "X / min", sens: [
    { nom: "Nombre de Fois par Minute", texte: "Exemple : un pouls à 80 x / min.", type: "Général", specialite: "Général", anglais: "Per minute (/min)", verifie: true }
  ] },
  { abr: "X-match", sens: [
    { nom: "Épreuve de Compatibilité Croisée", texte: "Test fait avant une transfusion : on mélange le sang du donneur et celui du receveur pour vérifier qu'ils vont bien ensemble.", type: "Labos", specialite: "Hémato-Onco", anglais: "Crossmatch", appelee: "cross-match", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=%C3%A9preuve%20de%20compatibilit%C3%A9%20sanguine" }
  ] },
  { abr: "XP", aussi: ["X.P."], sens: [
    { nom: "Multipare", texte: "Femme qui a déjà accouché plusieurs fois.", type: "Général", specialite: "Gynécologie", anglais: "Multiparous", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=multipare" }
  ] },
  { abr: "XT", aussi: ["X.T."], sens: [
    { nom: "Exotropie", texte: "Strabisme où un œil dévie vers l'extérieur, de façon visible.", type: "Diagnostic", specialite: "Ophtalmologie", anglais: "Exotropia (XT)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=exotropie" }
  ] },
  { abr: "XX", aussi: ["XX-X"], sens: [
    { nom: "Femme (Chromosomes XX)", texte: "Les femmes ont en général deux chromosomes X. « XX » sert donc à désigner le sexe féminin.", type: "Général", specialite: "Génétique", anglais: "Female (XX)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/femme/33217" }
  ] },
  { abr: "XY", aussi: ["XY-Y"], sens: [
    { nom: "Homme (Chromosomes XY)", texte: "Les hommes ont en général un chromosome X et un chromosome Y. « XY » sert donc à désigner le sexe masculin.", type: "Général", specialite: "Génétique", anglais: "Male (XY)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/homme/40240" }
  ] },

  /* ----- Les mots de la lettre X : des termes qui ne sont pas des abréviations ----- */

  { abr: "Xanthochromie", sens: [
    { nom: "Couleur Jaune du Liquide qui Entoure le Cerveau et la Moelle", texte: "C'est le signe d'un saignement qui date de quelques heures ou plus.", type: "Labos", specialite: "Neurologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=xanthochromie" }
  ] },
  { abr: "Xérodermie", sens: [
    { nom: "Peau Très Sèche", type: "Diagnostic", specialite: "Dermatologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=x%C3%A9rodermie" }
  ] },


  /* ===== 25 — LETTRE Y ===== */

  { abr: "Y", sens: [
    { nom: "Yeux", texte: "Les deux yeux.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Eyes", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/yeux/55646" }
  ] },
  { abr: "YD", aussi: ["Y.D."], sens: [
    { nom: "Œil Droit", texte: "L'œil droit de la personne.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Right Eye (OD)", appele: "OD", verifie: true }
  ] },
  { abr: "YG", aussi: ["Y.G."], sens: [
    { nom: "Œil Gauche", texte: "L'œil gauche de la personne.", type: "Anatomie", specialite: "Ophtalmologie", anglais: "Left Eye (OS)", appele: "OG", verifie: true }
  ] },
  { abr: "YF", aussi: ["Y.F."], sens: [
    { nom: "Yeux Fermés", texte: "Se note pendant un examen, par exemple de l'équilibre.", type: "Examen", specialite: "Neurologie", anglais: "Eyes Closed (EC)", verifie: true }
  ] },
  { abr: "YO", aussi: ["Y.O."], sens: [
    { nom: "Yeux Ouverts", texte: "Se note pendant un examen, par exemple de l'équilibre ou de l'éveil.", type: "Examen", specialite: "Neurologie", anglais: "Eyes Open (EO)", verifie: true }
  ] },
  { abr: "YONG", aussi: ["Y.O.N.G."], sens: [
    { nom: "Yeux, Oreilles, Nez, Gorge", texte: "Examen de la tête : les yeux, les oreilles, le nez et la gorge.", type: "Examen", specialite: "ORL", anglais: "Eyes, Ears, Nose, Throat (EENT)", verifie: true }
  ] },


  /* ===== 26 — LETTRE Z ===== */

  { abr: "ZE", aussi: ["Z"], sens: [
    { nom: "Syndrome de Zollinger-Ellison", texte: "Petite tumeur qui fait fabriquer trop d'acide à l'estomac. Elle cause des ulcères nombreux et difficiles à guérir.", type: "Diagnostic", specialite: "Gastrologie", anglais: "Zollinger-Ellison Syndrome (ZES)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/syndrome_de_Zollinger-Ellison/83176" }
  ] },
  { abr: "Zn", sens: [
    { nom: "Zinc", texte: "Minéral dont le corps a besoin en petite quantité, par exemple pour guérir les plaies.", type: "Labos", specialite: "Général", anglais: "Zinc (Zn)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=zinc" }
  ] },

  /* ----- Les mots de la lettre Z : des termes qui ne sont pas des abréviations ----- */

  { abr: "Zenhale", sens: [
    { nom: "Pompe Contre l'Asthme qui Contient Deux Médicaments", texte: "Un anti-inflammatoire de la famille de la cortisone (mométasone) et un médicament qui ouvre les bronches (formotérol).", type: "Médication", specialite: "Pneumologie", verifie: true }
  ] },
  { abr: "Zona", sens: [
    { nom: "Réveil du Virus de la Varicelle", texte: "Boutons douloureux en bande, d'un seul côté du corps.", type: "Diagnostic", specialite: "Microbio-Infectiologie", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=zona" }
  ] },


  /* ===== 27 — LETTRES GRECQUES (sous « Symboles ») ===== */

  { abr: "α", precision: "Lettre grecque alpha", symbole: true, sens: [
    { nom: "Alpha", texte: "Première lettre grecque. Sert dans beaucoup de noms. Exemple : alpha-bloquant, un médicament.", type: "Général", specialite: "Général", anglais: "Alpha (α)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/alpha/2508" },
    { nom: "Niveau de signification", texte: "Seuil choisi pour juger si un résultat statistique est significatif.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "β", precision: "Lettre grecque bêta", symbole: true, sens: [
    { nom: "Bêta", texte: "Deuxième lettre grecque. Exemple : β-bloquant, un médicament pour le cœur.", type: "Général", specialite: "Général", anglais: "Beta (β)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/b%c3%aata/8926" }
  ] },
  { abr: "γ", aussi: ["ϒ", "gamma"], precision: "Lettre grecque gamma", symbole: true, sens: [
    { nom: "Gamma", texte: "Troisième lettre grecque. Exemple : γ-GT, une prise de sang pour le foie.", type: "Général", specialite: "Général", anglais: "Gamma (γ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=gamma" }
  ] },
  { abr: "Δ", aussi: ["△", "Δg"], precision: "Lettre grecque delta", symbole: true, sens: [
    { nom: "Changement", texte: "Veut dire changement, variation ou différence.", type: "Général", specialite: "Général", anglais: "Change (Δ)", appele: "variation", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/changement/14612" },
    { nom: "Diagnostic", texte: "Le signe Δ sert aussi à écrire « diagnostic ». Exemple : « Δ différentiel ».", type: "Général", specialite: "Général", anglais: "Diagnosis (Dx)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/diagnostic/25154" }
  ] },
  { abr: "θ", precision: "Lettre grecque thêta", symbole: true, sens: [
    { nom: "Thêta", texte: "Lettre grecque. Désigne un angle, ou des ondes lentes du cerveau vues à l'électroencéphalogramme.", type: "Général", specialite: "Neurologie", anglais: "Theta (θ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=th%C3%AAta" }
  ] },
  { abr: "λ", precision: "Lettre grecque lambda", symbole: true, sens: [
    { nom: "Lambda", texte: "Lettre grecque. Exemple : chaîne légère lambda, mesurée dans certaines maladies du sang.", type: "Général", specialite: "Général", anglais: "Lambda (λ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=lambda" },
    { nom: "Longueur d'onde", texte: "Distance entre deux sommets d'une onde.", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "µ", aussi: ["μ"], precision: "Lettre grecque mu", symbole: true, sens: [
    { nom: "Micro-, micron", texte: "Veut dire un millionième. Exemple : µm, un micromètre (aussi appelé micron), un millième de millimètre.", type: "Général", specialite: "Général", anglais: "Micro (µ)", appele: "micromètre", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=micron" }
  ] },
  { abr: "Σ", aussi: ["sigma"], precision: "Lettre grecque sigma", symbole: true, sens: [
    { nom: "Somme, syndrome", texte: "Lettre grecque sigma. Veut dire « somme » (le total) ; dans des notes, parfois « syndrome ».", type: "Général", specialite: "Général", anglais: "Sum (Σ)", verifie: true }
  ] },
  { abr: "φ", aussi: ["phi"], precision: "Lettre grecque phi", symbole: true, sens: [
    { nom: "Phi", texte: "Lettre grecque. Désigne un angle ou un potentiel électrique.", type: "Général", specialite: "Général", anglais: "Phi (φ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=phi" }
  ] },
  { abr: "Ψ", precision: "Lettre grecque psi", symbole: true, sens: [
    { nom: "Psychiatrie", texte: "Lettre grecque psi, symbole de la psychiatrie et de la psychologie.", type: "Général", specialite: "Psychiatrie", anglais: "Psychiatry (Ψ)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=psychiatrie" }
  ] },
  { abr: "Ω", precision: "Lettre grecque oméga", symbole: true, sens: [
    { nom: "Ohm", texte: "Unité de mesure de la résistance électrique.", type: "Général", specialite: "Général", anglais: "Ohm (Ω)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=ohm" }
  ] },


  /* ===== 28 — AUTRES SYMBOLES ===== */

  { abr: "c̅", symbole: true, sens: [{ nom: "Avec", type: "Général", specialite: "Général", verifie: true }] },
  { abr: "x", symbole: true, sens: [
    { nom: "Nombre de fois", type: "Général", specialite: "Général", verifie: true },
    { nom: "Par", type: "Général", specialite: "Général", verifie: true }
  ] },
  { abr: "♀", symbole: true, sens: [{ nom: "Femme", texte: "Symbole du sexe féminin.", type: "Général", specialite: "Général", anglais: "Female (♀)", appele: "XX", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/femme/33217" }] },
  { abr: "♂", symbole: true, sens: [{ nom: "Homme", texte: "Symbole du sexe masculin.", type: "Général", specialite: "Général", anglais: "Male (♂)", appele: "XY", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/homme/40240" }] },
  { abr: "Ø", symbole: true, sens: [{ nom: "Sans, aucun", texte: "Veut dire « sans », « pas de » ou « aucun ». Parfois : négatif.", type: "Général", specialite: "Général", anglais: "None (Ø)", verifie: true }] },
  { abr: "♥", symbole: true, sens: [{ nom: "Cœur, cardiaque", texte: "Symbole du cœur. Exemple : « ♥ régulier ».", type: "Anatomie", specialite: "Cardiologie", anglais: "Heart (♥)", verifie: true }] },
  { abr: "↑", symbole: true, sens: [{ nom: "Augmenté", texte: "Veut dire qu'une chose a augmenté, ou est plus haute que la normale.", type: "Général", specialite: "Général", anglais: "Increased (↑)", verifie: true }] },
  { abr: "↓", symbole: true, sens: [{ nom: "Diminué", texte: "Veut dire qu'une chose a baissé, ou est plus basse que la normale.", type: "Général", specialite: "Général", anglais: "Decreased (↓)", verifie: true }] },
  { abr: "†", symbole: true, sens: [{ nom: "Décès", texte: "Veut dire que la personne est morte. Exemple : « père † à 70 ans ».", type: "Général", specialite: "Général", anglais: "Deceased (†)", appele: "mort, décédé", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=d%C3%A9c%C3%A8s" }] },
  { abr: "+++", symbole: true, sens: [{ nom: "Important, marqué", texte: "Plus il y a de « + », plus c'est marqué. Exemple : « œdème +++ », une enflure très importante.", type: "Général", specialite: "Général", anglais: "Marked (+++)", verifie: true }] },
  { abr: "△△", symbole: true, sens: [{ nom: "Poumons", texte: "Symbole des deux poumons.", type: "Anatomie", specialite: "Pneumologie", anglais: "Lungs", verifie: true }] },
  { abr: "□", symbole: true, sens: [{ nom: "Demandé (prescrit)", texte: "Montre qu'un examen ou un traitement a été demandé par le médecin.", type: "Administratif", specialite: "Général", anglais: "Ordered", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=demand%C3%A9" }] },
  { abr: "©", symbole: true, sens: [{ nom: "Consultation", texte: "Veut dire que la personne a consulté, ou doit consulter, un médecin spécialiste ou un autre professionnel.", type: "Administratif", specialite: "Général", anglais: "Consultation", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=consultation" }] },
  { abr: "→", symbole: true, sens: [{ nom: "Entraîne", texte: "Veut dire « mène à », « a pour conséquence ». Exemple : chute → fracture.", type: "Général", specialite: "Général", anglais: "Leads to (→)", appele: "aboutit à", verifie: true }] },
  { abr: "=", symbole: true, sens: [{ nom: "Égal, continu", texte: "Veut dire « égal à », ou qu'une chose continue sans changement.", type: "Général", specialite: "Général", anglais: "Equal (=)", verifie: true }] },
  { abr: "≠", symbole: true, sens: [{ nom: "Différent de", texte: "Veut dire que deux choses ne sont pas pareilles.", type: "Général", specialite: "Général", anglais: "Not equal to (≠)", appele: "n'égale pas", verifie: true }] },
  { abr: "≈", symbole: true, sens: [{ nom: "Environ", texte: "Veut dire « à peu près », « presque pareil ».", type: "Général", specialite: "Général", anglais: "Approximately (≈)", appele: "presque, peu différent de", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/environ/30153" }] },
  { abr: "//", symbole: true, sens: [{ nom: "Parallèle", texte: "Deux lignes qui vont dans la même direction sans jamais se toucher.", type: "Général", specialite: "Général", anglais: "Parallel (//)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/parall%c3%a8le/57927" }] },
  { abr: "I", symbole: true, sens: [{ nom: "Primaire", type: "Général", specialite: "Général", appele: "primitif", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=primaire" }] },
  { abr: "II", symbole: true, sens: [{ nom: "Secondaire", type: "Général", specialite: "Général", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=secondaire" }] },
  { abr: "(+)", symbole: true, sens: [{ nom: "Positif, en excès", texte: "Montre qu'un résultat est positif, ou qu'il y a trop de quelque chose.", type: "Général", specialite: "Général", anglais: "Positive (+)", verifie: true }] },
  { abr: "(-)", symbole: true, sens: [{ nom: "Négatif, en manque", texte: "Montre qu'un résultat est négatif, ou qu'il manque quelque chose.", type: "Général", specialite: "Général", anglais: "Negative (-)", verifie: true }] },
  { abr: "±", symbole: true, sens: [{ nom: "Plus ou moins", texte: "Veut dire « environ », ou qu'un résultat peut être positif ou négatif.", type: "Général", specialite: "Général", anglais: "Plus or minus (±)", verifie: true }] },
  { abr: "~", symbole: true, sens: [{ nom: "Alternatif", texte: "Qui change d'un moment à l'autre, en alternance. Attention : « ~ » veut aussi souvent dire « environ ».", type: "Général", specialite: "Général", anglais: "Alternating (~)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/alternatif/2566" }] },
  { abr: "‘", symbole: true, sens: [{ nom: "Minute d'angle", texte: "Petite unité de mesure des angles, surtout utilisée en ophtalmologie.", type: "Général", specialite: "Ophtalmologie", anglais: "Arcminute (′)", verifie: true }] },
  { abr: "″", aussi: ["\""], symbole: true, sens: [{ nom: "Seconde", texte: "Seconde de temps, ou seconde d'angle (60 fois plus petite qu'une minute d'angle).", type: "Général", specialite: "Général", anglais: "Second (″)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/seconde/71726" }] },
  { abr: ">", symbole: true, sens: [{ nom: "Plus grand que", texte: "Exemple : « > 38 » veut dire plus de 38.", type: "Général", specialite: "Général", anglais: "Greater than (>)", appele: "supérieur à", verifie: true }] },
  { abr: "<", symbole: true, sens: [{ nom: "Plus petit que", texte: "Exemple : « < 5 » veut dire moins de 5.", type: "Général", specialite: "Général", anglais: "Less than (<)", appele: "inférieur à", verifie: true }] },
  { abr: "≤", symbole: true, sens: [{ nom: "Plus petit ou égal à", texte: "Exemple : « ≤ 5 » veut dire 5 ou moins.", type: "Général", specialite: "Général", anglais: "Less than or equal to (≤)", appele: "inférieur ou égal à", verifie: true }] },
  { abr: "∞", symbole: true, sens: [{ nom: "Infini", texte: "Sans fin, sans limite.", type: "Général", specialite: "Général", anglais: "Infinity (∞)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/infini/42937" }] },
  { abr: "⊥", aussi: ["ꓕ"], symbole: true, sens: [{ nom: "Perpendiculaire", texte: "Qui forme un angle droit avec autre chose.", type: "Général", specialite: "Général", anglais: "Perpendicular (⊥)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/perpendiculaire/59741" }] },
  { abr: "°", symbole: true, sens: [{ nom: "Degré", texte: "Unité de la température (exemple : 38 °C) ou des angles (exemple : 90°).", type: "Général", specialite: "Général", anglais: "Degree (°)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=degr%C3%A9" }] },
  { abr: "½", aussi: ["1⁄2"], symbole: true, sens: [{ nom: "Hémi (moitié)", texte: "Veut dire « la moitié ». Exemple : hémicorps, la moitié du corps.", type: "Général", specialite: "Général", anglais: "Half (½)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/h%c3%a9mi-/39469" }] },
  { abr: "Ɵ", symbole: true, sens: [{ nom: "Négatif", texte: "Montre qu'un résultat est négatif.", type: "Général", specialite: "Général", anglais: "Negative", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/n%c3%a9gatif/54057" }] },
  { abr: "@", aussi: ["(a"], symbole: true, sens: [{ nom: "Environ, jusqu'à", texte: "Exemple : « @ 3 jours » veut dire environ 3 jours, ou jusqu'à 3 jours.", type: "Général", specialite: "Général", anglais: "About (@)", verifie: true }] },
  { abr: "#", symbole: true, sens: [{ nom: "Fracture", texte: "Le signe # veut dire qu'un os est cassé. Exemple : « # du poignet ».", type: "Diagnostic", specialite: "Orthopédie", anglais: "Fracture (#)", verifie: true, source: "https://www.academie-medecine.fr/le-dictionnaire/index.php?q=fracture" }] },
  { abr: "µµ", aussi: ["μμ"], symbole: true, sens: [{ nom: "Micromicron", texte: "Ancienne unité : un millionième de micron. On dit aujourd'hui « picomètre ».", type: "Général", specialite: "Général", anglais: "Micromicron", verifie: true }] },
  { abr: "®", symbole: true, sens: [{ nom: "Marque déposée", texte: "Montre qu'un nom, souvent un nom de médicament, appartient à une compagnie.", type: "Général", specialite: "Général", anglais: "Registered Trademark (®)", verifie: true }] },
  { abr: "°C", symbole: true, sens: [{ nom: "Degré Celsius", texte: "Unité de mesure de la température. Le corps est normalement autour de 37 °C.", type: "Général", specialite: "Général", anglais: "Degree Celsius (°C)", verifie: true, source: "https://www.larousse.fr/dictionnaires/francais/degr%c3%a9_Celsius/10910551" }] },
  { abr: "∓", symbole: true, sens: [{ nom: "Moins ou plus", texte: "Le contraire de « ± ». Se voit surtout dans les calculs.", type: "Général", specialite: "Général", anglais: "Minus or plus (∓)", verifie: true }] },
  { abr: "%", aussi: ["p. 100", "p. cent"], symbole: true, sens: [{ nom: "Pour cent", texte: "Sur 100. Exemple : 20 % veut dire 20 sur 100.", type: "Général", specialite: "Général", anglais: "Percent (%)", appele: "pourcentage", verifie: true }] },
  { abr: "/PP", sens: [{ nom: "Prothèse partielle du bas", texte: "Prothèse dentaire amovible qui remplace quelques dents du bas.", type: "Général", specialite: "Général", anglais: "Lower Partial Denture", verifie: true }] },
  { abr: "3PD", aussi: ["PPPD"], sens: [{ nom: "Étourdissement Postural Perceptif Persistant", texte: "Étourdissements qui durent des mois, pires debout, en bougeant ou devant beaucoup de mouvement. Pas dangereux, mais gênant ; des exercices aident.", type: "Diagnostic", specialite: "ORL", anglais: "Persistent Postural-Perceptual Dizziness (PPPD)", verifie: true }] }
];


/* ===== 29 — CHOIX DES DEUX MENUS ===== */

/* « Général » reste en premier, juste sous « Toutes » ; les autres sont en ordre alphabétique */
const SPECIALITES = [
  "Général",
  "Anesthésie", "Cardiologie", "CCVT", "CEGDC", "Dermatologie", "Endocrinologie", "Gastrologie",
  "Génétique", "Gériatrie", "Gynécologie", "Hémato-Onco", "Immuno-Allergie", "Med Interne", "Microbio-Infectiologie",
  "Néphrologie", "Neurochirurgie", "Neurologie", "Ophtalmologie", "ORL", "Orthopédie",
  "Pédiatrie", "Physiatrie", "Plastie", "Pneumologie", "Psychiatrie", "Rhumatologie", "Urologie"
];

const TYPES = ["Administratif", "Anatomie", "Diagnostic", "Examen", "Général", "Intervention", "Labos", "Médication"];
