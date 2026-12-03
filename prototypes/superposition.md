# Superposition de deux couches — ce que le prototype a appris

`prototypes/superposition.html` s'ouvre par double-clic, sans dépendance. Le premier `<script>` est le
module : état, réducteur, sélecteurs, aucun DOM. Le second est la page : elle lit l'état, le dessine,
envoie des actions. Le jeu de données est écrit à la main — trois espaces, sept statements, onze
stances dont trois de locutors externes, un rattachement de départ.

## Ce que le fichier montre

- Deux couches choisies côte à côte, une couture au milieu : chaque couche est un sous-ensemble d'un
  espace, et deux couches peuvent venir du même espace (`S_a3` est dans « Le lieu » et dans
  « L'école »).
- Les nœuds de l'autre espace en pointillés : visibles, non tenus. On les adopte par une stance, on
  les rattache par un `NodeMerge`.
- Un rattachement porte un locutor, une date, une orientation, et il est refusable. Sa photo est la
  liste des stances présentes sur chaque nœud à cette date, stockée dans le merge, jamais recalculée.
- Ce qui arrive après la photo reste du côté où c'est arrivé : le bloc « hors couture » le montre, et
  le nœud fusionné ne le reçoit pas. « Réaffirmer » reprend une photo et fait entrer l'ajout.
- La lecture par locutor (nœuds propres, nœuds adoptés, coutures acceptées) et le décompte par paire
  (affirme, accepte, refuse, se tait), qui affiche l'opposition sans désigner le bon rattachement.
- Trois scénarios cliquables : voir, adopter, rattacher ; deux espaces en désaccord sur le même
  rattachement ; divergence après ajout postérieur.

## Trois choses que le modèle n'exprime pas sans être tordu

1. **Répondre à un rattachement n'est pas une stance.** `merge.responses` est un dictionnaire
   locutor → `accepté | refusé` : pas de date, pas de source, pas de possibilité de contester la
   réponse elle-même. Tout le reste du modèle date et source ses positions. Refuser un rattachement
   est pourtant exactement une stance `disagree` sur un nœud. La torsion se paie deux fois : un second
   mécanisme de position à maintenir, et une asymétrie entre « je refuse ce rattachement » (non daté)
   et « je refuse cette attribution » (daté, contestable). La version propre ferait du merge un nœud,
   cible de stances ; elle est plus chère et a été écartée pour ce round.

2. **Un cluster de trois nœuds n'a pas de photo.** Un merge est une paire, et un cluster est calculé
   comme l'union des photos acceptées. Deux photos datées différemment (A = B le 20, B = C le 25) ne
   disent pas ce que le cluster contient « pour moi, à la date du 28 » : la réponse est un empilement,
   pas un objet daté. Dès qu'un nœud entre dans deux coutures, il faut un nœud de cluster daté, donc
   un merge de merges, que le modèle ne prévoit pas.

3. **Réaffirmer et révoquer n'ont pas d'identité.** `reaffirm` crée un nouveau merge : la photo est
   reprise, mais les réponses du précédent sont perdues, alors que les locutors qui avaient accepté
   n'ont pas changé d'avis. `withdraw` supprime la ligne. Rien ne chaîne « proposé, accepté,
   réaffirmé, révoqué » : le champ `reasserts` note le lien mais aucun sélecteur ne le lit comme un
   historique, et une révocation ne laisse aucune trace. Le modèle sait dater, il ne sait pas donner
   un cycle de vie à un rattachement.

Observation secondaire, du même ordre : une `Layer` est ici une liste d'ids écrite à la main, sans
locutor ni date. « Ce que j'expose à l'interconnexion » est pourtant une affirmation datée, révisable,
et le modèle n'a pas d'objet pour la porter.

## Ce que le prototype ne prétend pas

Pas de tests, pas de persistance, pas de comptes réels. La photo est une liste d'ids de stances : elle
ne fige pas l'état d'une stance contestée, ni les statements qu'une relation relie. Les couches ne sont
pas des permissions : tout est visible de tout le monde, ce qui est justement le cas le plus favorable
au prototype.
