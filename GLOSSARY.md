# Retruco

Un fil contesté se lit comme un graphe d'affirmations reliées par des arguments, et chaque personne
tient le sien, superposable à celui des autres. Ce glossaire fixe le vocabulaire du produit et du
code ; la conception, elle, est dans `docs/idea.md`.

## Porteurs et vues

**Espace** :
La frontière de stockage et de droits de lecture d'un porteur : ses affirmations, ses assertions,
ses réglages.
_Éviter_ : tenant, compte, espace utilisateur, profil

**Vision** :
Le porteur sémantique des positions dans un espace : une personne, un penseur, une école, un groupe.
Un espace héberge une vision ; la vision est ce qu'on compare, l'espace est ce qui isole.
_Éviter_ : carte, couche, graphe personnel

**Couche** :
Une vue faite de plusieurs visions, avec un droit de lecture. Une couche est une projection, pas un
filtre : deux visions n'ont pas la même topologie.
_Éviter_ : espace, calque, groupe

## Le graphe

**Claim** :
Une proposition atomique qui répond à une question. Elle existe une fois, chaque vision en porte sa
formulation.
_Éviter_ : affirmation (trop proche de l'assertion de merge), proposition, item

**Lien** :
Un claim d'un genre particulier : il affirme qu'une relation tient entre deux claims. Parce que c'est
un claim, un lien s'attaque et se fusionne comme un claim.
_Éviter_ : arête, edge, relation (seul)

**Stance** :
La position d'une vision sur un claim : pour, contre, ou à examiner, avec son intensité, sa date et sa
source. C'est ce dont une vision est faite.
_Éviter_ : vote, accord, note, score

**Greffe** :
Un claim qui attaque un autre claim, y compris un lien. La greffe est le geste qui remplace le vote
négatif : on ne dit pas « moins un », on ajoute une objection.
_Éviter_ : commentaire, réponse, contre-vote

## La connexion entre visions

**Assertion de merge** :
L'affirmation, par une vision, que deux claims n'en font qu'un. Elle est orientée, datée, révocable,
et les autres visions peuvent la refuser ; aucune autorité ne la tranche.
_Éviter_ : fusion (comme si elle était un fait), équivalence, déduplication, doublon

**Re-merge** :
L'acte de réaffirmer un merge après que l'un des deux côtés a reçu de nouveaux claims. Un merge est
une photo, pas une union vivante : ce qui s'ajoute ensuite ne traverse pas la couture.
_Éviter_ : synchronisation, propagation

**Couture** :
L'endroit du code où le modèle interne rencontre un format d'échange (AIF/xAIF, Argdown, DOT). Le
modèle interne ne dépend d'aucun de ces formats ; chacun s'y branche par une couture.
_Éviter_ : adaptateur (quand on parle du point de conception), sérialisation (quand on parle de la
frontière)
