# Biblio-réseau
Ce projet a pour but de réaliser un site web qui permettrait de consulter l’ensemble des collections de plusieurs médiathèques autour de Troyes et d’y rechercher des documents selon le titre et le nom de l’auteur, mais également via un système d’étiquettes selon les thèmes abordés. Ce site permettrait également aux utilisateurs de vérifier la disponibilité de l’ouvrage dans leur médiathèque de quartier, de voir le moment où il sera disponible à nouveau s’il est actuellement emprunté, de le réserver, ou, s’il ne fait pas partie de la collection de cette médiathèque, de demander à ce qu’il soit apporté par une autre médiathèque jusqu’à sa médiathèques de quartier. Le site pourrait éventuellement proposer la liste des activités organisées par les différentes médiathèques, permettre aux utilisateurs de proposer des documents qu’ils souhaiteraient voir dans leur médiathèques et de suivre les demandes d’ « import » de documents venant d’autres médiathèques pour ajouter les ouvrages très demandés à la collection des médiathèques qui ne les ont pas.

## Utilité sociale
Ce projet a une utilité sociale puisqu’il facilite l’utilisation des médiathèques, un service public qui doit être accessible à tous. Cela encourage la lecture, ce qui favorise l’éducation, la culture et l’esprit critique. De plus, en poussant les utilisateurs à se rendre en médiathèque pour récupérer les documents, il leur permettrait de se déconnecter, de sortir de chez eux et d’aller dans un endroit partagé, ce qui est bénéfique pour la santé mentale. Les médiathèques sont en effet un endroit où les personnes peuvent se rencontrer, on peut y recevoir des recommandations des bibliothécaires, et de nombreuses activités collectives y sont régulièrement organisées. Ce site peut donc avoir un impact favorable sur le territoire en ravivant les lieux de communauté que sont les médiathèques.

Par ailleurs, ce site éviterait certains déplacements inutiles si le livre recherché est actuellement indisponible ou s’il ne fait pas partie de la collection de la médiathèque. Il permettrait également de minimiser les déplacements en centralisant les demandes de documents venant d’autres médiathèques : plutôt que plusieurs trajets individuels pour aller chercher chaque livre, un seul trajet serait nécessaire pour rapporter tous les livres demandés.

À une époque où l'utilisation des bibliothèques est largement en baisse, seulement 23% de la population français ayant emprunté un livre en bibliothèque en 2025 contre 29% en 2015 ([Source : Centre national du Livre](https://centrenationaldulivre.fr/sites/default/files/2025-04/Baromètre%20Les%20Français%20et%20la%20lecture%20Infographie%202025-04-08%20OK.pdf)), et où l'on passe de plus en plus de temps en ligne, cet outil permet de reconnecter la population avec les bibliothèques et le plaisir de la lecture papier.

## Effets de la numérisation
Ce projet offre une alternative plus sociale aux plateformes entièrement numériques de livres audio ou d’ebooks puisqu’il décourage l’isolement en poussant les utilisateurs à se rendre en médiathèque et ainsi à participer à la vie de leur communauté locale. Il favorise l'utilisation des ressources municipales accessibles à tous. C’est également une solution qui est plus accessible pour les seniors ou les personnes n’ayant pas un accès facile à Internet, car ce site pourrait être disponible directement à l’intérieur des médiathèques, avec si nécessaire l’aide des bibliothécaires pour accompagner son utilisation. Enfin, au niveau de l’impact environnemental, le stockage et partage d’un seul livre déjà produit, est souvent préférable au stockage en ligne d’un ebook. De plus, ces derniers peuvent demander la production de terminaux spécialisés afin de les lire. ([Source : librinova](https://www.librinova.com/blog/produire-un-ebook-est-il-plus-ecologique-quimprimer-un-livre-papier/)). 
Nous connaissons en grande partie l'impact environnemental d'un livre neuf qui est autour de 1,3kg de CO2 venant des différentes étapes de la conception ([Source : Recyclivre](https://www.recyclivre.com/blog/actualites/infographie-le-cycle-de-vie-dun-livre/)). 

## Scénario d'usage et impacts
Nous faisons l'hypothèse que les utilisateurs peuvent fréquemment rechercher plusieurs livres. Pour cette raison, nous prendrons en compte dans notre scénario la recherche de deux livres l'un à la suite de l'autre, afin d'apprécier l'effet bénéfique du cache.

Par ailleurs nous distinguerons la réservation d'un livre de la recherche simple de l'existence d'un livre.

### Scénario : Un utilisateur veut chercher un livre par mot clé
1)	Un utilisateur se rend sur la page d'accueil du site par un favori (sans moteur de recherche). Si nécessaire, il donne son consentement. 
2)	Il entre dans la barre de recherche du site le mot clé
3)	Il parcourt la liste des livres et clique sur un livre qui l'intéresse, il lit les informations 
4)	Il revient sur la page précédente
5)	Il parcourt la liste des livres et clique sur un livre qui l'intéresse, il lit les informations 

### Scénario : Un utilisateur veut chercher un livre avec son titre 
1)	Un utilisateur se rend sur la page d'accueil du site par un favori (sans moteur de recherche). Si nécessaire, il donne son consentement. 
2)	Il entre dans la barre de recherche du site le titre du livre
3)	Il parcourt la liste des livres et clique sur le livre qu’il recherche, il lit les informations 
4)	Il entre dans la barre de recherche du site le titre d’un autre livre
5)	Il parcourt la liste des livres et clique sur un livre qu’il recherche, il lit les informations

## Impact de l'exécution des scénarios auprès de différents services concurrents
L'EcoIndex d'une page (de A à G) est calculé (sources : [EcoIndex](https://www.ecoindex.fr/comment-ca-marche/), [Octo](https://blog.octo.com/sous-le-capot-de-la-mesure-ecoindex), [GreenIT](https://github.com/cnumr/GreenIT-Analysis/blob/acc0334c712ba68939466c42af1514b5f448e19f/script/ecoIndex.js#L19-L44)) en fonction du positionnement de cette page parmi les pages mondiales concernant :
- le nombre de requêtes lancées,
- le poids des téléchargements,
- le nombre d'éléments du document.

Nous avons choisi de comparer l'impact des scénarios sur les services de plusieurs médiathèques et réseaux de médiathèques : [médiathèques du Val d'Yerres-Val de Seine](https://bibliotheques.vyvs.fr/accueil), [bibliothèques de Paris](https://bibliotheques.paris.fr/services-et-infos-pratiques.aspx), [bibliothèque universitaire de Reims](https://reimsscd.ent.sirsidynix.net.uk/client/fr_FR/default/?), [médiathèque Jacques Chirac](https://portail.mediatheque-jacques-chirac.fr/iguana/www.main.cls).

| Service                             | Score (sur 100) | Classe |  Détails des mesures  |
| :---------------------------------- | --------------: | :----: | :-------------------: |
| Val d'Yerres - Val de Seine         |     25.8/100    |  🟥 E  |   [...](https://github.com/UTT-GL03/Biblio-reseau/blob/main/benchmark/vyvs/ecoindex-environmental-statement.md)  |
| Bibliothèques de Paris              |     15.31/100   |  🟪 F  |   [...](https://github.com/UTT-GL03/Biblio-reseau/blob/main/benchmark/bibliotheques_paris/ecoindex-environmental-statement.md)  |
| Bibliothèque universitaire de Reims |     39.70/100   |  🟥 E  |   [...](https://github.com/UTT-GL03/Biblio-reseau/blob/main/benchmark/bu_reims/ecoindex-environmental-statement.md) |
| Médiathèque Jacques Chirac          |     37.71/100   |  🟥 E  |   [...](https://github.com/UTT-GL03/Biblio-reseau/blob/main/benchmark/mediatheque_jacques_chirac/ecoindex-environmental-statement.md)  |

**Tab. 1 :** Mesure de l'EcoIndex moyen de services de médiathèques et réseaux de médiathèques.

Les mesures de l'impact moyen de ces services (cf. Tab.1) révèlent des classes EcoIndex très faibles (E ou F).

Dans le détail, les pages les plus mal classées sont les pages de recherche, qui incluent beaucoup d’éléments différents.

## Modèle économique

| Nom de la bibliothèque              | Qui finance ?                                    | Montant des financements                    |  Financement externe/ par projet                          |    Source                                                                                                         |
| :----------------------------------:| :-----------------------------------------------------: | :-----------------------------------------: | :-------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------: |
| Val d'Yerres - Val de seine         | Communauté d'agglomération Val d'Yerres - Val de Seine  | 500 000 euros en 2025                       | Etat via DRAC/ Région Ile-de-France/ Département de l'Essone                    | [Rapport d'orientation budgétaire 2025](https://www.vyvs.fr/wp-content/uploads/2025/01/ROB-2025.pdf)                   |
| Bibliothèque de Paris               | Ville de Paris                                          | 4,4 millions sur l’ensemle des bibliothèques en 2025, dont 2,6 pour le soutien aux bibliothèques et à la lecture              | DRAC Ile-de-France/ Dotation générale de décentralisation (Etat)/ Région Ile de France | [Projet budget 2025](https://cdn.paris.fr/paris/2024/12/20/bp-2025-rapport-projet-budget_2-2J4H.pdf).                              |
  | Bibliothèque universitaire de Reims |     Université de Reims Champagne-Ardenne (URCA)      |  6 millions d’euros en 2025 sur l'ensemble des bibliothèques, dont 25 000 d'investissement | Etat/ Région Grand-Est/ UE/ Inscription                                            | [Tableau des dépenses](https://www.univ-reims.fr/media-files/73254/tr-cf-2025-univ.pdf)                                                          |
| Médiathèque Jacques Chirac          | Troyes Champagne Métropole                              | 5 millions d'euros en 2025, dont 300 000€ pour l’investissement dans les services transverses, dont informatique                      | Dotation générale de décentralisation (Etat)/ DRAC Grand-Est/ région           | [Rapport de synthèse](https://troyes-champagne-metropole.fr/wp-content/uploads/2025/05/BP-2025-Rapport-de-synthese.pdf)|

**Tab. 2 :** Sources de financement des médiathèques et réseaux de médiathèques

En étudiant les sources de financement des autres médiathèques et réseaux de médiathèques (cf. Tab. 2), nous nous sommes rendu compte qu’ils sont entièrement financés par les administrations, notamment celles qui les régissent. Dans notre cas, notre proposition sera donc financée par les subventions des municipalités concernées. 

Nous proposons un service qui viendrait possiblement remplacer les sites individuels de chaque médiathèque. Cela serait moins cher car le coût serait réparti entre les bibliothèques. Nous avons donc utilisé des échelons de financement pour les différentes municipalités dont la médiathèque participe à notre site, en fonction de la taille de chaque ville (nombre d’habitants) et de son nombre de médiathèques.

Pour calculer ces échelons, nous nous sommes basés sur les [médiathèques de la vommunauté d’agglomération de Troyes Champagne Métropole](https://troyes-champagne-metropole.fr/se-divertir/culture/les-mediatheques/). Dans cette communauté d'agglomérations, 10 villes ont des médiathèques :
- 4 villes ont moins de 5 000 habitants, avec une seule médiathèque chacune.
- 2 villes ont entre 5 000 et 10 000 habitants, avec une seule médiathèque chacune.
- 3 villes ont entre 10 000 et 15 000 habitants, avec une seule médiathèque chacune.
- 1 ville a entre 60 000 et 70 000 habitants, avec 6 médiathèques.[^1]

Nous avons conçu les échelons de manière à atteindre un salaire médian[^2] pour Troyes Champagne Métropole (TCM dans le tableau). Pour vérifier que notre système était viable même dans une autre communauté d’agglomération, nous avons également vérifié le financement pour les [médiathèques du Val d’Yerres/Val de Seine]()[^3] (VYVS dans le tableau).

Les financements sont répartis de la manière suivante : 
- 50€ pour les villes en-dessous de 5 000 habitants avec une seule médiathèque.
- 150€ de plus pour chaque tranche de 5 000 habitants jusqu’à 20 000 habitants, pour les villes avec une seule médiathèque.
- 300€ de plus pour chaque tranche de 10 000 habitants à partir de 20 000 habitants, pour les villes avec une seule médiathèque.
- 25€ de plus pour chaque médiathèque supplémentaire après la première.

<table>
  <tr><th rowspan="2"> Nombre d’habitants </th><th colspan="2"> Financement par mois </th><th colspan="2"> Financement par an </th><th rowspan="2"> TCM (par mois) </th><th rowspan="2"> VYVS (par mois) </th><th colspan="3"> Nombre nécessaire pour un salaire médian </th></tr>
  <tr><th>1 médiathèque</th><th>2 médiathèques</th><th>1 médiathèque</th><th>2 médiathèques</th><th>1 médiathèque</th><th>2 médiathèques</th></tr>
  <tr><td>< 5 000</td><td style="text-align:right;">50</td><td style="text-align:right;">75</td><td style="text-align:right;">600</td><td style="text-align:right;">900</td><td style="text-align:right;">200</td><td style="text-align:right;">0</td><td style="text-align:right;">71</td><td style="text-align:right;">47</td></tr>
  <tr><td>5 000 ≤ x < 10 000</td><td style="text-align:right;">200</td><td style="text-align:right;">225</td><td style="text-align:right;">2400</td><td style="text-align:right;">2700</td><td style="text-align:right;">400</td><td style="text-align:right;">625</td><td style="text-align:right;">18</td><td style="text-align:right;">16</td></tr>
  <tr><td>10 000 ≤ x < 15 000</td><td style="text-align:right;">350</td><td style="text-align:right;">375</td><td style="text-align:right;">4200</td><td style="text-align:right;">4500</td><td style="text-align:right;">1050</td><td style="text-align:right;">350</td><td style="text-align:right;">11</td><td style="text-align:right;">10</td></tr>
  <tr><td>15 000 ≤ x < 20 000</td><td style="text-align:right;">500</td><td style="text-align:right;">525</td><td style="text-align:right;">6000</td><td style="text-align:right;">6300</td><td style="text-align:right;">0</td><td style="text-align:right;">0</td><td style="text-align:right;">8</td><td style="text-align:right;">7</td></tr>
  <tr><td>20 000 ≤ x < 30 000</td><td style="text-align:right;">800</td><td style="text-align:right;">825</td><td style="text-align:right;">9600</td><td style="text-align:right;">9900</td><td style="text-align:right;">0</td><td style="text-align:right;">2425</td><td style="text-align:right;">5</td><td style="text-align:right;">5</td></tr>
  <tr><td>30 000 ≤ x < 40 000</td><td style="text-align:right;">1100</td><td style="text-align:right;">1125</td><td style="text-align:right;">13200</td><td style="text-align:right;">13500</td><td style="text-align:right;">0</td><td style="text-align:right;">3300</td><td style="text-align:right;">4</td><td style="text-align:right;">4</td></tr>
  <tr><td>40 000 ≤ x < 50 000</td><td style="text-align:right;">1400</td><td style="text-align:right;">1425</td><td style="text-align:right;">16800</td><td style="text-align:right;">17100</td><td style="text-align:right;">0</td><td style="text-align:right;">0</td><td style="text-align:right;">3</td><td style="text-align:right;">3</td></tr>
  <tr><td>50 000 ≤ x < 60 000</td><td style="text-align:right;">1700</td><td style="text-align:right;">1725</td><td style="text-align:right;">20400</td><td style="text-align:right;">20700</td><td style="text-align:right;">0</td><td style="text-align:right;">0</td><td style="text-align:right;">3</td><td style="text-align:right;">3</td></tr>
  <tr><td>60 000 ≤ x < 70 000</td><td style="text-align:right;">2000</td><td style="text-align:right;">2025</td><td style="text-align:right;">24000</td><td style="text-align:right;">24300</td><td style="text-align:right;">2125</td><td style="text-align:right;">0</td><td style="text-align:right;">2</td><td style="text-align:right;">2</td></tr>
  <tr><td>70 000 ≤ x < 80 000</td><td style="text-align:right;">2300</td><td style="text-align:right;">2325</td><td style="text-align:right;">27600</td><td style="text-align:right;">27900</td><td style="text-align:right;">0</td><td style="text-align:right;">0</td><td style="text-align:right;">2</td><td style="text-align:right;">2</td></tr>
  <tr><td>80 000 ≤ x < 90 000</td><td style="text-align:right;">2600</td><td style="text-align:right;">2625</td><td style="text-align:right;">31200</td><td style="text-align:right;">31500</td><td style="text-align:right;">0</td><td style="text-align:right;">0</td><td style="text-align:right;">2</td><td style="text-align:right;">2</td></tr>
 <tr><td>90 000 ≤ x < 100 000</td><td style="text-align:right;">2900</td><td style="text-align:right;">2925</td><td style="text-align:right;">34800</td><td style="text-align:right;">35100</td><td style="text-align:right;">0</td><td style="text-align:right;">0</td><td style="text-align:right;">2</td><td style="text-align:right;">2</td></tr>
 <tr><th>Total</th><th></th><th></th><th></th><th></th><th style="text-align:right;">3775</th><th style="text-align:right;">6700</th><th></th><th></th></tr>
</table>

**Tab. 3 :** Échelons de financement des municipalités selon le nombre d’habitants et le nombre de médiathèques

Dans notre exemple de Troyes Champagne Métropole, le réseau de médiathèques est géré par la communauté d’agglomération. Le projet pourrait donc être financé entièrement grâce au budget alloué à ce réseau par le conseil communautaire.

## Maquette de l'interface et échantillon de données

Au vu des différents services comparés et des scénarios retenus, nous avons définit pour notre prototype une maquette de l'interface et un échantillon de données réalistes.

Conformément aux standards du Web, les "écrans" de notre application sont la représentation en HTML des types de ressources de notre domaine :

- Le panneau d'affichage (avec une HTTP-URI ayant pour chemin `/`), qui contient un aperçu des coups de cœur, des nouveautés et des évènements à venir.
- La liste des documents correspondant à une recherche (avec pour chemin `/?search={text}` ou `/?search={text}+type={type}`).
- Un document (avec pour chemin `/document={id}`).
- Éventuellement la liste des événements (avec pour chemin `/evenements`) et un événement (avec pour chemin `/evenement={id}`)

Nous avons choisi d’utiliser le terme « document » plutôt que « livre » car les médiathèques, par opposition aux bibliothèques, proposent plusieurs types de documents en plus des livres.

<img width="579" height="671" alt="Protoype du tableau d'affichage" src="https://github.com/user-attachments/assets/f4e49513-0cbb-4d08-b525-735dce672741" />

**Fig. 1 :** Maquette de l'interface du prototype d’un type de page du tableau d'affichage

<img width="988" height="606" alt="Capture d’écran 2026-10-14 à 19 12 57" src="https://github.com/user-attachments/assets/22847deb-f8ee-49b8-aa57-cf371983f162" />

**Fig. 2 :** Maquette de l'interface du prototype : **a.** type de page des résultats de recherche, **b.** type de page de la liste des évènements

<img width="995" height="298" alt="Capture d’écran 2026-10-14 à 19 13 31" src="https://github.com/user-attachments/assets/a96215cd-9230-433a-a61f-dcc6fa391a6e" />

**Fig. 3 :** Maquette de l'interface du prototype : **a.** type de page d'un document, **b.** type de page d'un évènement

Les pages qui listent des élèments pouvant être très longues et donc consommer beaucoup, comme nous l’avons remarqué lors de notre étude, nous avons choisi de diviser ces listes en plusieurs n’affichant que 3 éléments chacune.

Dans un objectif de sobriété environnementale, nous avons limité le nombre de documents et le nombre d'événements à une vingtaine chacun.

Pour des raisons de respect des droits d'auteurs, nous utilisons des données générées (avec [`dummy-json`](https://github.com/webroo/dummy-json/blob/master/README.md)). Bien que fictives, ces données correspondent à la structure des services concurrents : les documents comportent une image (qui n'est pas une vraie image pour le moment), un titre plus ou moins long, un auteur, une langue, un type, une disponibilité (s'il est possible de le réservé ou non), une date de publication, des tags, un synopsis, un identifiant à 10 chiffres et un éditeur. Un événement, quant à lui, possède la structure suivante : un titre, un créateur, une date (que nous avons limité entre le 12 octobre et le 31 décembre 2026), un lieu, une description et une image (qui n'est pas encore une vraie image pour le moment) (voir [modèle de données](https://github.com/UTT-GL03/Biblio-reseau/blob/main/modele_donne/sample_data.hbs
)). 

Voici le résultat obtenu avec le modèle de données : [Voir le jeu de données](https://github.com/UTT-GL03/Biblio-reseau/blob/main/modele_donne/sample_data.json)

## Implémentation du scénario prioritaire
Étape de prototypage : Données chargées de manière statique
Pour cette première version du prototype (v1.0.0) :
- l'échantillon de données est encore chargé dans le code de manière statique,
- les fonctionnalités implémentées ne sont que celles nécessaires pour suivre le scénario prioritaire ("Chercher un document").
Pour le moment, la fonctionnalité de recherche n'est pas implémentée. Nous avons uniquement 5 type de pages implémentées : le tableau d'affichage permettant de voir 3 documents "coup de coeur" (pour le moment, il s'agit uniquement des premières données statiques) ainsi qu'une section "Evénement à venir" avec les 3 prochains événements, la page document avec tous les documents disponible en format résumé, la page événement avec tous les événements au format résumé, ainsi qu'une page détaillées pour chaque document et une page détaillé pour chaque événement. 

### Page du tableau d'affichage : 
Nous avons développé la page du panneau d'affichage (cf. Fig. 4) pour qu'elle affiche une échantillon de 3 documents et un échantillon de 3 événements, au format résumé.

![capture d'écran page affichage générale](./image/Capture_ecran_accueil.png)

**Fig. 4 :** Prototype de la page d'affichage

Pour l'instant, nous avons choisi un framework de mise en page minimaliste (PicoCSS). Dans la suite du projet, nous verrons si l'impact environnemental du passage à un framework de mise en page plus puissant (comme Bootstrap) est acceptable.

De même, pour le moment, les images ne sont pas affichée sur cette page. Elles seront probablement implémentées par la suite car, dans le cas de documents et d'événements, il peut être important d'afficher l'image pour que l'utilisateur puisse avoir un aperçu du document ou de l'événement. Il faudra cependant trouver une balance afin de réduire l'impact que peut avoir l'affichage d'éléments possédant des images.

Dans l'état actuel du prototype, il est possible d'avoir une première idée de l'impact environnemental du frontend. Bien entendu, il manque encore le chargement dynamique des données, mais nous pouvons déjà évaluer l'impact de l'affichage des données et du framework (au sens large : React, PicoCSS, DayJS). Cette évaluation de l'impact (cf. Tab.4) est déjà encourageante en mode "développement" mais encore plus en mode "pré-production". Nous mesurons ici l'effet positif de l'adoption d'outils de développement Web intégrant la "minification" (cf. Wikipédia) du code et la concaténation du code d'une part et des feuilles de style d'autre part.

|                              | Ecoindex         | GES (gC02e) |  Taille du DOM  | Requêtes | Taille de la page |
| :--------------------------: | :--------------: | :---------: | :-------------: |:--------:|:-----------------:|
| Mode "developpement"         |   🟩A (88.07)   |     1.24    |  67              | 31       |6299              |
| Mode "pré-production"        |   🟩 A (94.19)  |  1.12       |  64              |    3     | 507              |

**Tab. 4 :** Évaluation de l'impact du prototype de la page d'affichage

### Page de la consultation des documents : 
Nous avons développé la page pour consulter l'ensemble des documents (cf. Fig. 5) présent dans le fichier de données statiques. Nous avons décider de faire ça de cette façon, en attendant la fonction de recherche.

![capture d'écran page consultation des documents](./image/Capture_ecran_doc_complet.png)

**Fig. 5 :** Prototype de la page des documents

Pour l'instant, nous avons choisi un framework de mise en page minimaliste (PicoCSS). Dans la suite du projet, nous verrons si l'impact environnemental du passage à un framework de mise en page plus puissant (comme Bootstrap) est acceptable.

De même, pour le moment, les images ne sont pas affichée sur cette page. Elles seront probablement implémentées par la suite car, dans le cas de documents, il peut être important d'afficher l'image de ce dernier pour être sûr qu'il s'agit de celui voulu par l'utilisateur. Il faudra cependant trouver une balance afin de réduire l'impact que peut avoir l'affichage d'autant d'éléments possédant des images.

Dans l'état actuel du prototype, il est possible d'avoir une première idée de l'impact environnemental du frontend. Bien entendu, il manque encore le chargement dynamique des données, mais nous pouvons déjà évaluer l'impact de l'affichage des données et du framework (au sens large : React, PicoCSS, DayJS). Cette évaluation de l'impact (cf. Tab.5) est déjà encourageante en mode "développement" mais encore plus en mode "pré-production". Nous mesurons ici l'effet positif de l'adoption d'outils de développement Web intégrant la "minification" (cf. Wikipédia) du code et la concaténation du code d'une part et des feuilles de style d'autre part.

|                              | Ecoindex           | GES (gC02e) |  Taille du DOM  | Requêtes | Taille de la page |
| :--------------------------: | :---------------:  | :----------: | :-------------: |:--------:|:----------------:|
| Mode "developpement"         |   🟩 A (84,93)    |   1.30       |        225      |   22     |        6181       |
| Mode "pré-production"        |   🟩 A (88,58)    |  1.23        |        222      |    3     |        507        |

**Tab. 5 :** Évaluation de l'impact du prototype de la page des documents

### Page de la consultation des événements : 
Nous avons développé la page pour consulter l'ensemble des documents (cf. Fig. 6) présent dans le fichier de données statiques. Nous avons décider de faire ça de cette façon, en attendant la fonction de recherche.

![capture d'écran page consultation des événements](./image/Capture_ecran_event_complet.png)

**Fig. 6 :** Prototype de la page des événements

Pour l'instant, nous avons choisi un framework de mise en page minimaliste (PicoCSS). Dans la suite du projet, nous verrons si l'impact environnemental du passage à un framework de mise en page plus puissant (comme Bootstrap) est acceptable.

De même, pour le moment, les images ne sont pas affichée sur cette page. Elles seront probablement implémentées par la suite car, dans le cas des événements, il peut être important d'afficher l'image de ce dernier pour être sûr que l'utilisateur est les informations. Il faudra cependant trouver une balance afin de réduire l'impact que peut avoir l'affichage d'autant d'éléments possédant des images.

Dans l'état actuel du prototype, il est possible d'avoir une première idée de l'impact environnemental du frontend. Bien entendu, il manque encore le chargement dynamique des données, mais nous pouvons déjà évaluer l'impact de l'affichage des données et du framework (au sens large : React, PicoCSS, DayJS). Cette évaluation de l'impact (cf. Tab.6) est déjà encourageante en mode "développement" mais encore plus en mode "pré-production". Nous mesurons ici l'effet positif de l'adoption d'outils de développement Web intégrant la "minification" (cf. Wikipédia) du code et la concaténation du code d'une part et des feuilles de style d'autre part.

|                               | Ecoindex           | GES (gC02e) |  Taille du DOM  | Requêtes | Taille de la page |
| :---------------------------: | :---------------: | :----------: | :-------------: |:--------:|:-----------------:|
| Mode "developpement"          |   🟩 A (87,13)    |   1.26       |        160      |   22    |        6181       |
| Mode "pré-production"         |   🟩 A (89,11)    |   1.22       |        142      |   3     |        157        |

**Tab. 6 :** Évaluation de l'impact du prototype de la page des événements

### Page document
Les pages contenant les informations précises des document ont pour HTTP-URI documents/{id}. Nous avons utilisé pour cela l'identifiant que nous avons implémenté dans le fichier de données statiques qui correspondra au numéro ISBN relatif aux documents.

![capture d'écran page document](./image/Capture_ecran_document.png)

**Fig. 7 :** Prototype de la page document

De même que précédemment, nous avons tenté d'implémenter cette page (cf. Fig. 7) conformément à ce que prévoyait la maquette. Notons que nous n'avons pas implémenté les images mais celle-ci apparaîtrons. Nous devrons trouver un moyen pour réduire l'impact que cela engendrera. 

### Page événements
Les pages contenant les informations précises des événement ont pour HTTP-URI évenements/{id}. Pour le moment, les événements n'ont pas d'identifiant unique, nous avons donc utilisé le titre.

![capture d'écran page événement](./image/Capture_ecran_event.png)

**Fig. 8 :** Prototype de la page événement

De même que précédemment, nous avons tenté d'implémenter cette page (cf. Fig. 8) conformément à ce que prévoyait la maquette. Notons que nous n'avons pas implémenté les images mais celle-ci apparaîtrons. Nous devrons trouver un moyen pour réduire l'impact que cela engendrera. 


|                                     | Ecoindex           | GES (gC02e)  |  Taille du DOM  | Requêtes | Taille de la page |
| :---------------------------------: | :----------------: | :----------: | :-------------: |:--------:|:-----------------:|
| Page d'affichage général            |   🟩 A (94.19)     |    1.12      |        64       |    3     |        507        |
| Page d'affichage des documents      |   🟩 A (88,58)     |    1.23      |        222      |    3     |        507        |
| Page du document choisi             |   🟩 A (95.84)     |    1.08      |        33       |    3     |        6181       |
| Page d'affichage des documents      |   🟩 A (87,97)     |    1.24      |        222      |    3     |        507        |
| Page du document choisi             |   🟩 A (95.68)     |    1.09      |        36       |    3     |        507        |

**Tab. 7**: Évaluation de l'impact du prototype  de la page d'affichage 


Avec l'ajout de ce modèle de page, nous pouvons avoir un aperçu de l'impact environnemental de notre solution pour le moment, sans la partie recherche.
Ces estimations bien qu'artificiellement basses (puisque les données sont chargées de manière statique) sont tout de même à comparer avec celles des services concurrents vues précédemment.

Si nous arrivons à maintenir les émissions en dessous de 1,3 g par page pour notre produit minimum viable, nous pouvons donc espérer proposer une alternative environ 2 fois moins impactante que les services existants (en incluant pourtant la participation au cycle de vie du terminal).


### Étape de prototypage : Données statiques chargées de manière dynamique

Pour cette nouvelle version du prototype (`v1.0.1`), identique du point de vue fonctionnel, les données (toujours statiques) sont désormais chargées par le *frontend* à travers le réseau immédiatement après un premier affichage à vide. Ce comportement, plus réaliste, a pour effet plusieurs requêtes supplémentaires sur chaque page affichée.

Concernant l'évaluation de l'impact environnemental du scénario, on constate un nombre plus important de requêtes dû à la nouvelle façon de charger les données. 

On voit également des changements minimes des autres variables, qui sont dûs à une regénération des données chargées, qui sont maintenant moins nombreuses mais plus larges. 


|                                     | Ecoindex           | GES (gC02e)  |  Taille du DOM  | Requêtes | Taille de la page |
| :---------------------------------: | :----------------: | :----------: | :-------------: |:--------:|:-----------------:|
| Page d'affichage général            |   🟩 A (91,53)     |     1.17     |        67       |    7     |        188        |
| Page d'affichage des documents      |   🟩 A (86,29)     |     1.27     |        209      |    8     |        233        |
| Page du document choisi             |   🟩 A (93,64)     |     1.13     |        28       |    9     |        278        |
| Page d'affichage des évènements     |   🟩 A (89,29)     |     1.27     |        156      |   13     |        458        |
| Page l'évènement choisi             |   🟩 A (92,10)     |     1.16     |        23       |   14     |        504        |

**Tab. 8 :** Évaluation de l'impact du prototype avec données chargées dynamiquement

## Mesures de la consommation énergétique lors du passage à l'échelle

Maintenant que notre prototype est réaliste en termes de nombre de requêtes, nous pouvons simuler les effets du "passage à l'échelle". 

Dans le cas qui nous occupe, l'augmentation de la quantité des données à traiter viendra de l'augmentation du volume de documents et éventuellement de celle des évènements. Il est cependant probable que les évènements passés soit supprimés après un certain délai. Il y a aussi un certain nombre de documents qui devront être supprimés car ils ne sont plus en état d'être consultés ou sont passés de mode, par exemple.

Le volume de documents d'une bibliothèque augmente d'environ 10% chaque année.
En partant du principe qu'un évènement passé disparaita près 1 an, le volume d'évènements devrait augmenter au cours de la première année puis se stabiliser.

Nous devrions donc avoir environ 50 évènements (~4/mois) et 110 000 documents au total pour une médiathèque[^4]. Cependant, pour des raisons techniques, nos tests seront limités à un maximum 5 000 documents.

Nous aurons également à gérer les comptes des utilisateurs pour qu'ils puissent emprunter des documents ou participer à des évènements. Il faudra enregistrer ces données (participation et emprunt) jusqu'à leur fin (jour après lévènement, fin de l'emprunt) mais il n'est pas nécessaire de les garder pendant longtemps. Le nombre d'utilisateurs dépendra du nombre de personnes possédant une carte de bibliothèque, un nombre qui augmente de manière régulière sur une année (environ 10% par an).


### Évolution de l'EcoIndex lors du passage à l'échelle

Produites désormais de manière automatique lors de l'intégration continue, les mesures nécessaires à la production de l'EcoIndex, [avant](https://github.com/UTT-GL03/Biblio-reseau/actions/runs/44335948706/artifacts/14440679226) et [après](https://github.com/UTT-GL03/Biblio-reseau/actions/runs/44412303432/artifacts/14487757151) la simulation du passage à l'échelle retraduisent bien (cf. Tab.6) l'augmentation du poids des téléchargements, mais aussi de l'augmentation du nombre d'éléments de la page des titres.

|                                           | EcoIndex                        | GES (gCO2e)            | Taille du DOM              | Requêtes | Taille de la page (ko)
|-------------------------------------------|--------------------------------:|-----------------------:|---------------------------:|---------:|---------------------:
| 1. Consulter les documents 					      | <del>86 A 🟦</del><br/>27 E 🟥 | <del>1,3</del><br/>2,4 | <del>112</del><br/>333 993 | 2        | <del>236</del><br/>	380 489
| 2. Choisir et lire un document			      | <del>90 A 🟦</del><br/>75 B 🟩 | <del>1,3</del><br/>1,5 | 30                         | 2        | <del>236</del><br/> 380 489
| 3. Revenir aux documents et les consulter	| <del>85 A 🟦</del><br/>45 D 🟥 | <del>1,3</del><br/>2,1 | <del>112</del><br/>933 693 | 2        | <del>236</del><br/>	380 489
| 4. Choisir et lire un autre document 		  | <del>90 A 🟦</del><br/>76 B 🟩 |  <del>1,2</del><br/>1,5 | 30                        | 2        | <del>	236</del><br/> 380 489

**Tab.9**: Effet du passage à l'échelle sur l'impact du scénario "Lire des articles parmi les articles du jour" dans le prototype v1.0.1.

On remarque que l'augmentation de l'impact est très visible sur les pages qui listent l'ensemble des documents. Cela s'explique par le nombre d'information affiché est énorme comparé a l'impact de quelques documents.
L'EcoIndex vise à évaluer un impact global, incluant une part de la fabrication et de la fin de vie des terminaux, et que cette part augmente avec le nombre d'éléments de la page.
Pour évaluer plus précisément l'impact de la consultation elle-même nous utiliserons un autre outil de mesure : GreenFrame.

### Mesure de la consommation énergétique liée à la consultation

Le logiciel GreenFrame est capable d'estimer, pour les différents composants de l'architecture, la consommation énergétique :

- du CPU (à partir du temps de calcul),
- de la mémoire vive (à partir de la taille des données mémorisées),
- du disque (à partir de la taille des données lues et écrites),
- du réseau (à partir de la taille des données reçues et envoyées),
- pour le navigateur uniquement, de l'écran (à partir du temps d'exécution du scénario).

 (a)                 | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| ------------------ | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur         | 0.0011     | 0.000083   | 0.0       | 0.21          | 0.069       | 0.28       |
| Serveur Web        | 0.000027   | 0.000017   | 0.0       | 0.22          | 0.0         | 0.22       |

| (b)                | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| ------------------ | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur         | 0.00082    |  0.000066  |  0.0      | 0.11          | 0.068       |  0.18      |
| Serveur Web        | 0.000020   |  0.000017  |  0.0      | 0.11          | 0.0         |  0.11      |

| (c)                | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| ------------------ | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur         | 0.00089    |  0.000071  |  0.0      | 0.11          | 0.068       |  0.18      |
| Serveur Web        | 0.0000029  |  0.000017  |  0.0      | 0.11          | 0.0         |  0.11      |

**Tab. 10 :** Estimation de la consommation énergétique de la consultation du tableau d'affichage (premier tableau), du tableau d'affichage des articles (deuxième tableau) et d'un document (troisième tableau).

Par rapport à ce que pouvait laisser penser l'EcoIndex, les résultats (cf. Tab. 10) indiquent que la consommation due à la consultation de l'affichage des documents (avec ses 5000 documents) est équivalente à celle du tableau d'affichage. Autrement dit, l'affichage en lui même de ces données en grand nombre est négligeable par rapport à la transmission de ces données sur le réseau.

Par contre, l'affichage de ces données a bien un impact indirect : en augmentant le temps de lecture, il a un effet déterminant sur le temps d'éclairage de l'écran. 
De fait, les trois éléments ayant le plus d'impact (à peu près à égalité, le reste étant négligeable), sont ici : 

- l'écran du client,
- le réseau du client,
- le réseau du serveur.

### Impact de l'introduction d'une base de données

Afin de réduire l'impact énérgétique du réseau, nous stockons désormais les données de l'application (`v2.0.0`) dans une base de données (*CouchDB*).
Cette évolution nous permet, lors de l'affichage d'un article, de charger un seul article plutôt que 3000.

|                 | cpu (s) | screen (s) | mem (B) | disk (B) | network (B) |
| --------------- | ------- | ---------- | --------| -------- | ----------- |
| Navigateur      | 0.491   | 18,3       | 2.27e+8 | 0,00     | 4.42e+7     |
| Serveur Web     | 0.000255| 0,00       | 6,10e+6 | 0,00     | 3.86e+5     |
| Base de données | 0.492   | 0,00       | 1.78e+8 | 0,00     | 4.38e+7     |

__Tab.11__: Effet sur l'utilisation des ressources de l'introduction d'une base de données dans l'application, lors de la consultation de l'ensemble des documents.

Cette amélioration (cf. Tab.8) est assez spectaculaire avec notamment (pour les valeurs significatives) : 

- une réduction de la quantité de données chargées par le client,
- une réduction de la charge du CPU sur le client,
- une réductionde la mémoire vive utilisée par le client,
- une utilisation des ressources par la base de données négligeable excepté une consommation très importante de mémoire vive (16 fois la quantité nécessaire pour le serveur Web).

 (a)                    | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| --------------------- | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur            | 0.0061     | 0.000089   | 0.0       | 0.23          | 0.071       | 0.30       |
| Serveur Web           | 0.000027   | 0.000033   | 0.0       | 0.0020        | 0.0         | 0.0020     |
| Base de données       | 0.0086     | 0.000096   | 0.0       | 0.22          | 0.0         | 0.23       |

| (b)                   | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| --------------------- | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur            | 0.0051     |  0.000068  |  0.0      | 0.11          | 0.068       |  0.19      |
| Serveur Web           | 0.0000043  |  0.0000032 |  0.0      | 0.11          | 0.0         |  0.0020    |
| Base de données       | 0.0052     |  0.0000095 |  0.0      | 0.11          | 0.0         |  0.12      |

| (c)                | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| ------------------ | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur         | 0.00085    |  0.000043  |  0.0      | 0.0020        | 0.067       |  0.070     |
| Serveur Web        | 0.0000044  |  0.0000032 |  0.0      | 0.0020        | 0.0         |  0.0020    |
| Base de données    | 0.00090    |  0.0000091 |  0.0      | 0.0000062     | 0.0         |  0.0010    |

__Tab.12__: Effet sur la consommation énergétique de l'introduction d'une base de données dans l'application, lors de la consultation de la page d'accueil (premier tableau), du titres des documents (deuxième tableau) et d'un document complet (troisième tableau).

Pour la consultation d'un document, cette forte diminution de l'utilisation des ressources se traduit par une consommation énérgétique estimée (cf. Tab.9b) quasiment minimale puisqu'à peine supérieure à celle de l'écran.

Concernant la consultation des document en générals (cf. Tab.9a), par contre, l'ajout de la base de données a eu pour seul effet notable de remplacer la consommation du réseau du serveur Web par celle du réseau de la base de données.
Pour réduire cette consommation, nous devons maintenant réduire drastiquement la quantité de données chargées par la page des titres du journal.

### Limitation du nombre d'éléments affichés

Dans une médiathèque, les livres mis en avant sont souvent les derniers à avoir été ajoutés à la collection, tandis que les évènements mis en avant sont ceux qui ont bientôt lieu. Nous affichons déjà un nombre limité de documents et d'évènements sur la page d'accueil, mais nous chargeons l'entièreté de la base pour cela. Nous allons donc filtrer les données au moment de les récupérer plutôt qu'après, et les trier, par date d'ajout pour les documents et par date pour les évènements.

Par ailleurs, comme nous l'avions défini au départ, il est d'usage et souhaitable d'avoir accès aux anciens documents ou aux anciens événements.
Par conséquent, l'application permettra de charger d'autres documents et d'autres événement à la demande de l'usager et de manière progressive.

![More](./image/capture_ecran_voir_plus.png)
__Fig.9__: Chargement progressif (à la demande) des titres des documents (copie d'écran).

|                 | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)       | screen (Wh) | total (Wh)   |
| --------------- | ---------- | ---------- | --------- | ------------------ | ----------- | ------------ | 
| Navigateur      | <del>0.0061</del><br/>0,00075 | <del>0,000058</del><br/>0,000044 | 0,0 | <del><mark>0,023</mark></del><br/>0,0020 | <mark>0,067</mark> | <del>0,30</del><br/>0,070 |
| Serveur Web     | 0,0000046 | 0,0000033 | 0,0 | 0,0020 | 0,0 | 0,0020 |
| Base de données | <del>0,0086</del><br/>0,00083 | 0,000093 | 0,0 | <del><mark>0,22</mark></del><br/>0,000031 | 0,0 | <del>0,23</del><br/>0,00096 |

__Tab.13__ : Effet sur la consommation énergétique du chargement progressif (à la demande) lors de la consultation de la page d'accueil

| (b)                   | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| --------------------- | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur            | <del>0.0051</del><br/> 0.00069     |  <del>0.000068</del><br/> 0.000043  |  0.0      | <del>0.11</del><br/>0.0020          | 0.068       |  <del>0.19</del><br/>0.070      |
| Serveur Web           | <del>0.0000043</del><br/>0.0000038 |  0.0000033 |  0.0      | <del>0.11</del><br/>0.0020          | 0.0         |  0.0020    |
| Base de données       | <del>0.0052</del><br/> 0.00071     |  <del>0.0000095<del/><br/> 0.000092 |  0.0      | <del>0.11<del/>0.000016          | 0.0         | <del>0.12</del><br/> 0.00082      |

__Tab.14__ : Effet sur la consommation énergétique du chargement progressif (à la demande) lors de la consultation des titres des documents

| (c)                | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| ------------------ | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur         | <del>0.00085</del><br/> 0.00069    |  0.000043  |  0.0      | 0.0020        | 0.067       |  0.070     |
| Serveur Web        | <del>0.0000044</del><br/>0.0000038  |  0.0000032 |  0.0      | 0.0020        | 0.0         |  0.0020    |
| Base de données    | <del>0.00090</del>0.0000067    |  0.0000091 |  0.0      | 0.0000062     | 0.0         |  <del>0.0010</del>0.00077    |

__Tab.15__ : Effet sur la consommation énergétique du chargement progressif (à la demande) lors de la consultation d'un document

L'implémentation de la stratégie en question (`v2.0.1`, cf. Fig.9) a l'effet attendu (cf. Tab.13, 14, 15) : là aussi, la consommation électrique de l'ensemble des composants se retrouve réduite quasiment à celle de l'écran. On se retrouve alors avec des valeurs bien inférieur à précedemment.

On pourrait bien-sûr opposer le fait que, dès lors, si l'on souhaitait afficher l'ensemble des éléments, la consommation serait supérieure à celle qu'elle était avant la mise en place du chargement progressif.
Cependant, la centaine de clics qui serait nécessaire rend ce scénario d'utilisation peu probable, d'autant plus que les documents ajoutés le plus récemment sont affichés en premier. Ainsi, il est peu probable que quelqu'un décide d'afficher tous les documents sur une même page. 

Pour résumer, le passage à l'échelle de 25 document et événements à 5000 (correspondant respectivement aux données d'environ 1 mois), avait entraîné un triplement de la consommation électrique.
Par des techniques simples de base de données (sélection du document pertinent, projection des attributs nécessaires et pagination des résultats), la consommation électrique est revenue à ses valeurs initiales.
En l'état, la consommation électrique est constante par rapport à la volumétrie des documents, et à un niveau si bas que la part due au CPU, à la mémoire et au réseau est négligeable par rapport à celle de l'écran.

L'enjeu dans les améliorations à venir de l'application sera de veiller à conserver cette sobriété.

### Amélioration et impact environnemental 

Après avoir fait l'impact environnemental du projet en version 2.0.0, donc avec les fonctionnalités de base que nous voulions implémenter, nous avons décider d'ajouter des fonctionnalités en plus afin de voir l'impact de ces dernières. L'idée est donc de garder une sobriété écologique, tout en améliorant notre solution. 

Notre idée de base pour cette application est que les utilisateurs puissent chercher une ressource ou un événement spécifique parmi un grande base de données comportant de nombreux documents. Nous avons donc implémenté une barre de recherche avec plusieurs paramètres de recherche pour que les utilisateurs puissent avoir accès au catalogue complet. 

![capture d'écran page affichage générale avec barre de recherche](./image/capture_ecran_barre_recherche.png)
**Fig. 10 :** Fonctionnalité barre de recherche 

Nous avons fait l'analyse de l'impact environnemental après l'ajout de cette fonctionnalité. Voici les résultats pour le scénario prioritaire : 

| consulter accueil | cpu (Wh)                      | mem (Wh)                         | disk (Wh) | network (Wh)                       | screen (Wh) | total (Wh)   |
| --------------- | ----------------------------- | -------------------------------- | --- | ------------------ | ----------- | ------------ | 
| Navigateur      | <del>0.0075</del><br/>0,00060 | <del>0,000044</del><br/>0,000044 | 0,0 | <del><mark>0,0020</mark></del><br/>0,00201| 0,069       | <del>0,70</del><br/>0,071 |
| Serveur Web     | <del>0,0000046</del><br>0.0000036 | <del>0,0000033</del><br/>0.0000032 | 0,0 | 0,0020 | 0,0 | 0,0020 |
| Base de données | <del>0,0083</del><br/>0,00068 | <del>0,000093</del><br/>0.00014 | 0,0 | <del><mark>0,000031</mark></del><br/>0,000030 | 0,0 | <del>0,00096</del><br/>0,00085 |

__Tab.16__ : Effet sur la consommation énergétique de la consultation de l'accueil 

| (Affichage document)                   | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| --------------------- | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur            | <del>0.00069</del><br/>0.00063     |  0.000043  |  0.0      | <del>0.0020</del><br/>0.0021          | <del>0.068</del><br/>0.069       |  <del>0.070</del><br/>0.071      |
| Serveur Web           | <del>0.0000038</del><br/>0.0000034  |  0.0000032 |  0.0      | 0.0020          | 0.0         |  0.0020    |
| Base de données       | 0.00072     |  <del>0.000092</del><br/>0.00014 |  0.0      | <del>0.00016</del><br/>0.000026          | 0.0         |  <del>0.00082</del><br/> 0.00088     |

__Tab.17__ : Effet sur la consommation énergétique de la consultation de document après ajout de la barre de recherche

| (Consulter document)                | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)  | screen (Wh) | total (Wh) |
| ------------------ | ---------- | ---------- | --------- | ------------- | ----------- | ---------- | 
| Navigateur         | <del>0.0069</del><br/> 0.00064    |  0.000043  |  0.0      | 0.0020        | 0.069       |  0.071     |
| Serveur Web        | 0.0000035  |  0.0000031 |  0.0      | 0.0020        | 0.0         |  0.0020    |
| Base de données    |<del>0.0067</del><br/> 0.00071    |  <del>0.000092</del><br/>0.0000014 |  0.0      | 0.0000065     | 0.0         |  <del>0.00077</del><br/>0.00085    |

__Tab.18__ : Effet sur la consommation énergétique de la consultation d'un document

Si on observe les tableaux, on peut voir qu'il y a quelques changements mais que c'est dernier ne sont pas significatifs, surtout en ce qui concerne la part du navigateur et celui du fonrtend. On observe une petite diminution de l'utilisation du CPU et du réseau mais ce n'est pas un gros changement. Cependant, on observe une augmentation de l'utilisation des différents composant depuis la partie backend concernant la mémoire, le disque et le réseau. Cela peut s'expliquer par le fait que nous devons faire une requête à la base de données à chaque utilisation de la barre de recherche. Ainsi, notre backend utilise plus de ressources. Mais, cela reste négligeable et notre solution garde une utilisation basse et un impact moindre. 

Pour conclure, l'ajout de la barre de recherche à pour but de limiter l'impact environnemental car nous évitons l'affichage de tous les documents en même temps. L'idée est de limiter le nombre affiché en fonction des paramètres de recherche. Cela explique que l'impact environnemental n'ai pas beaucoup changé. On a donc une diminution de l'utilisation des composants pour le navigateur et le frontend mais une augmentation concernant l'utilisation des composants par le backend. 


On peut aussi voir via l'analyse de l'ecoIndex que, malgré l'ajout d'une barre de recherche, notre application garde de très bon score : 

![capture d'écran analyse impact ecoIdex](./image/capture_ecran_ecoindex_barre_recherche.png)
**Fig. 10 :** Visualisation de l'impact environnemental avec ecoIdex

On voit que, en règle générale, nous restons sur un score global de A. 

[^1]: Selon les chiffres de population de 2023 (source : [INSEE](https://www.insee.fr/fr/statistiques/1405599?geo=COM-10387+COM-10060+COM-10321+COM-10081+COM-10297+COM-10340+COM-10362+COM-10067+COM-10333+COM-10343+COM-10357))
[^2]: Basé sur le coût total employeur du salaire médian 2026 soit 3507€ environ (source : [URSSAF](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net))
[^3]: Selon les chiffres de population de 2023 (source : [INSEE](https://www.insee.fr/fr/statistiques/1405599?geo=COM-91691+COM-91114+COM-91201+COM-91421+COM-91191+COM-91097+COM-91215+COM-91514+COM-91657))
[^4]: Selon le site de la médiathèque Jaques Chirac (source : [Aube en Champagne](https://www.aube-champagne.com/fr/poi/mediatheque-jacques-chirac/))
