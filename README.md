# Accessibilité de la gare de Montauban-de-Bretagne

Logements et équipements dans un rayon de 3 km, par tranche de 500 m.

**Carte web interactive : https://micka-dev.github.io/sig-accessibilite-gare-montauban/ **

> Projet d'apprentissage réalisé en décembre 2026 avec QGIS et des données ouvertes. Ce n'est pas une étude officielle de la Communauté de communes Saint-Méen Montauban.

Auteur : Mickaël Douceré

---

## Aperçu

[Planche cartographique A3 (PDF)](livrables/planche_gare_mdt.pdf) · [Catalogue de données (Excel)](livrables/catalogue_donnees.xlsx)

![Schéma du modèle QGIS](livrables/schema_modele.png)

*Schéma du modèle graphique `analyse_accessibilite_gare` : de la gare sélectionnée aux comptages par tranche.*

## Question posée

Combien de logements et d'équipements (enseignement, pharmacies, supermarchés) se trouvent à moins de 500 m, 1 km, 1,5 km… 3 km de la gare de Montauban-de-Bretagne (Ille-et-Vilaine) ?

Le sujet est choisi en lien avec les politiques de mobilité du territoire. D'après les documents publics consultés, la Communauté de communes Saint-Méen Montauban est autorité organisatrice de la mobilité depuis le 1er juillet 2021 et a élaboré un plan de mobilité simplifié (rapport final de juillet 2024). Le Département d'Ille-et-Vilaine étudie par ailleurs une liaison cyclable entre Saint-Méen-le-Grand et la gare de Montauban-de-Bretagne. Ce projet applique, à petite échelle, une méthode d'analyse de l'accessibilité d'un pôle d'échanges.

## Résultats principaux

|     Tranche      | Logements | Densité (log./km²) | Enseignement | Pharmacies | Supermarchés |
|------------------|-----------|--------------------|--------------|------------|--------------|
| 0 – 500 m        | 93        | 118                | 0            | 0          | 0            | 
| 500 m – 1 km     | 523       | 222                | 3            | 0          | 0            |
| 1 – 1,5 km       | 793       | 202                | 4            | 2          | 2            |
| 1,5 – 2 km       | 438       | 80                 | 1            | 0          | 0            |
| 2 – 2,5 km       | 218       | 31                 | 1            | 0          | 0            |
| 2,5 – 3 km       | 543       | 63                 | 0            | 0          | 0            |
| **Total (3 km)** | **2 608** | **92**             | **9**        | **2**      | **2**        |

- 71 % des logements recensés dans les 3 km se trouvent à moins de 2 km de la gare.
- La densité de logements est maximale entre 500 m et 1,5 km.
- Les pharmacies et supermarchés recensés se situent tous entre 1 et 1,5 km. Ce constat porte sur 2 pharmacies et 2 supermarchés présents dans OpenStreetMap pour la commune de Montauban-de-Bretagne : c'est un ordre de grandeur, pas une démonstration.

## Méthode

1. **Acquisition** : limites communales, bâtiments et routes de la BD TOPO (IGN, flux WFS de la Géoplateforme) ; adresse du siège géocodée avec l'API de géocodage de la Géoplateforme ; équipements extraits d'OpenStreetMap avec QuickOSM.
2. **Base de données** : toutes les couches reprojetées en Lambert-93 (EPSG:2154) et rangées dans un GeoPackage unique aux noms normés, avec un catalogue de données (`livrables/catalogue_donnees.xlsx`).
3. **Contrôle qualité** : validité des géométries (0 invalide sur 33 716 bâtiments), suppression des entrées parasites (5 entrées de bâtiment issues des supermarchés), exclusion d'un polygone d'enseignement sans identifiant UAI (supposé déjà compté), correction d'identifiants (`fid`) en double.
4. **Analyse** : six anneaux de 500 m autour de la gare ; bâtiments résidentiels transformés en points ; comptage des logements (pondéré par le nombre de logements du bâtiment) et des équipements par tranche ; densité calculée sur la surface réelle de chaque couronne.
5. **Automatisation** : l'analyse est encapsulée dans un modèle du Modeleur graphique de QGIS (`modele/analyse_accessibilite_gare.model3`). Il a été validé en comparant ses résultats à un calcul manuel, puis réutilisé avec un autre point de départ (le siège de la communauté de communes) et une autre gare (La Brohinière).
6. **Restitution** : planche cartographique A3 en PDF et carte web interactive (qgis2web, Leaflet), retouchée à la main.

## Contenu du dépôt

```
docs/        carte web publiée avec GitHub Pages (index.html et ses données)
livrables/   planche A3 (PDF), schéma du modèle (PNG), catalogue de données (Excel)
modele/      modèle QGIS réutilisable (.model3)
```

Les GeoPackage ne sont pas versionnés dans ce dépôt (volume des données et conditions de rediffusion).

## Données et licences

|              Donnée                                     |                     Source                                     |              Licence                |
|---------------------------------------------------------|----------------------------------------------------------------|-------------------------------------|
| Limites communales, bâtiments, routes                   | IGN, BD TOPO®                                                  | Licence Ouverte                     |
| Fond de carte                                           | Plan IGN (Géoplateforme)                                       | voir conditions de la Géoplateforme |
| Géocodage de l'adresse du siège                         | Base Adresse Nationale, API de géocodage de la Géoplateforme   | Licence Ouverte                     |
| Établissements d'enseignement, pharmacies, supermarchés | © contributeurs OpenStreetMap                                  | ODbL                                |

## Reproduire l'analyse

1. Récupérer les données de la BD TOPO (flux WFS de la Géoplateforme : `https://data.geopf.fr/wfs/ows`, à ajouter comme connexion dans QGIS (à ne pas ouvrir telle quelle dans un navigateur)) et les équipements OpenStreetMap, puis les ranger dans un GeoPackage en EPSG:2154 selon le catalogue.
2. Dans QGIS : Traitement > Modeleur graphique > ouvrir `modele/analyse_accessibilite_gare.model3`.
3. Renseigner la gare (une seule entité sélectionnée), le pas des anneaux (500 m), leur nombre (6), les bâtiments et les trois couches d'équipements, puis exécuter.

Les chemins de sortie enregistrés dans le modèle correspondent à mon poste : ils sont à adapter.

## Limites

- Les distances sont des **rayons à vol d'oiseau**, sans tenir compte des obstacles (voie ferrée, RN12, cours d'eau). Un calcul sur le réseau routier serait plus fidèle.
- Le cercle de 3 km **déborde sur les communes voisines** : les chiffres décrivent une zone autour de la gare, pas la commune de Montauban-de-Bretagne.
- Les **équipements viennent d'OpenStreetMap** (saisie collaborative, non exhaustive) et ont été extraits **pour la commune de Montauban-de-Bretagne uniquement** : les comptages d'équipements sont des minimums, et ne sont pas fiables pour La Brohinière.
- 137 bâtiments résidentiels n'ont pas de nombre de logements renseigné, et certains en déclarent zéro.
- Les établissements d'enseignement sont comptés par établissement (identifiant UAI), pas par site.
- Les résultats des anneaux centrés sur la gare et sur La Brohinière se chevauchent partiellement : ils ne doivent pas être additionnés.

## Pistes d'amélioration

- Remplacer les cercles par des **zones de desserte calculées sur le réseau** (isochrones ou isodistances).
- Extraire les équipements OpenStreetMap sur **toute la zone d'étude**, et non sur la seule commune.
- **Numériser un tracé fictif de la liaison cyclable** étudiée par le Département et compter les logements et équipements situés à proximité (non réalisé dans ce projet).
- Améliorer la carte web : symboles identiques à ceux de la planche PDF.

## Modifications manuelles du code généré par qgis2web

L'export qgis2web a été retouché à la main. Un nouvel export écraserait `index.html` : ces retouches sont alors à refaire.

- fond de carte remplacé par le Plan IGN (le fond OpenStreetMap est refusé quand la page est ouverte depuis un fichier local), avec une attribution complète ;
- bandeau de titre ajouté dans `index.html` ;
- cadrage initial sur les anneaux (`docs/custom_code/custom.js`) et adaptation du bandeau aux petits écrans (`docs/custom_code/custom.css`) ;
- libellé du fond de carte et langue de la page ;
- symboles de légende alignés sur ceux de la carte web : qgis2web remplace la croix des pharmacies et l'étoile du siège par des triangles, alors que la planche PDF conserve les symboles d'origine.

## Compétences mises en œuvre

|        Domaine         |                        Ce qui a été fait                                       |
|------------------------|--------------------------------------------------------------------------------|
| Intégration de données | WFS, API de géocodage, extraction OpenStreetMap, reprojection                  |
| Qualité des données    | validité des géométries, doublons, identifiants, documentation des exclusions  |
| Gestion de base        | GeoPackage normé, catalogue de métadonnées                                     |
| Analyse spatiale       | anneaux, comptage pondéré, densité par couronne                                |
| Automatisation         | modèle graphique paramétrable, testé et réutilisé                              |
| Restitution            | planche A3 sourcée, carte web interactive                                      |
| Documentation          | catalogue de données, limites explicites, ce README                            |
