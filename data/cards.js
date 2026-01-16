/**
 * cards.js - Base de données des cartes
 * 
 * Ce fichier contient toutes les cartes disponibles dans l'application.
 * Structure : 
 * - gauges / verites : types de cartes
 *   - enfants : Facile (😊)
 *   - classique : Moyen (🔥)
 *   - extreme : Difficile (💪)
 *   - ose : Hot (🌶️)
 * 
 * Pour ajouter de nouvelles cartes, il suffit d'ajouter des strings dans les tableaux.
 */
export const cards = {
  gauges: {
    enfants: [
      "Fais une danse rigolote pendant 10 secondes",
      "Fais une grimace drôle",
      "Imite ton animal préféré",
      "Chante une chanson que tu aimes",
      "Fais un câlin à quelqu’un de ton choix",
      "Fais semblant d’être un super-héros",
      "Saute comme une grenouille 5 fois",
      "Fais le bruit d’un animal au choix",
      "Fais un tour sur toi-même en rigolant",
      "Montre ta plus belle pose de champion",
    ],  

    classique: [
      "Fais 10 pompes",
      "Fais une imitation de quelqu'un dans le groupe",
      "Danse pendant 30 secondes sans musique",
      "Fais 20 sauts sur place",
      "Chante une chanson d'opéra",
      "Fais une pose de super-héros pendant 30 secondes",
      "Raconte une histoire en utilisant seulement 10 mots",
      "Fais un discours de 1 minute sur un sujet aléatoire",
      "Fais une série de 5 selfies avec des expressions différentes",
      "Chante une chanson en faisant semblant de pleurer",
      "Fais le tour de la pièce en sautillant",
      "Fais une pose de yoga et tiens-la pendant 30 secondes",
      "Chante une chanson en remplaçant tous les mots par 'blabla'",
      "Mime être coincé dans une boîte invisible",
      "Fais une danse de robot",
      "Fais une série de grimaces devant la caméra",
      "Chante une chanson en faisant semblant d'être un robot",
    ],
    extreme: [
      "Fais une déclaration d'amour à un objet inanimé",
      "Fais une déclaration d'amour à la personne à ta gauche",
      "Raconte une histoire effrayante en 30 secondes",
      "Fais 50 pompes",
      "Fais le tour de la pièce en marchant sur les mains",
      "Chante une chanson complète en faisant des gestes exagérés",
      "Fais une performance de stand-up de 2 minutes",
      "Mime toute une scène de film en silence",
    ],
    ose: [
      "Fais un strip-tease (au moins 3 vêtements)",
      "Embrasse la personne à ta droite sur la joue",
      "Fais une séance photo sexy (au moins 5 poses)",
      "Raconte ta pire expérience sexuelle",
      "Montre tes messages les plus récents à tout le monde",
      "Fais un appel à ton ex et mets-le en haut-parleur",
      "Envoie un message coquin à la dernière personne de ton historique",
      "Fais une danse sensuelle pendant 1 minute",
    ],
  },
  verites: {
    enfants: [
      "Quelle est ta plus grande peur ?",
      "Qui est la dernière personne à qui tu as envoyé un message ?",
      "Qui dans cette pièce te fait le plus rire ?",
      "Qui est la personne que tu admires le plus ?",
      "Quelle est ta plus grande faiblesse ?",
      "Quel est ton plus grand regret ?",
      "Quelle est la chose la plus étrange que tu aies mangée ?",
      "Quel est ton plus grand complexe ?",
      "Quel est ton plus grand secret d'enfance ?",
      "Quelle est la chose la plus embarrassante qui te soit arrivée ?",
    ],
    classique: [
      "Qui est ton crush actuel ?",
      "Quelle est la chose la plus folle que tu aies jamais faite ?",
      "Quel est ton plus grand secret ?",
      "Quelle est la chose la plus stupide que tu aies jamais dite ?",
      "Qui est la dernière personne à qui tu as menti ?",
      "Quelle est la chose la plus bizarre que tu aies dans ta chambre ?",
      "Qui est ton ex que tu détestes le plus ?",
      "Quel est ton plus grand défaut ?",
      "Qui dans cette pièce te plaît le plus ?",
      "Quelle est la chose la plus embarrassante que tes parents t'aient vue faire ?",
      "Quel est le mensonge le plus gros que tu aies jamais dit ?",
      "Qui est la dernière personne à qui tu as pensé avant de t'endormir ?",
      "Quelle est la chose la plus embarrassante que tu aies recherchée sur Google ?",
    ],
    
    extreme: [
      "Qui est la personne que tu détestes le plus ?",
      "Quelle est la chose la plus folle que tu aies faite sous l'influence de l'alcool ?",
      "Quelle est la chose la plus honteuse que tu aies dans ton téléphone ?",
      "Quelle est la chose la plus honteuse que tu aies faite pour de l'argent ?",
      "Quel est le pire mensonge que tu aies dit à tes parents ?",
      "Quelle est la chose la plus illégale que tu aies faite ?",
      "Qui dans cette pièce aimerais-tu voir nu ?",
      
    ],
    // Hot (18+)
    ose: [
      "Quel est ton plus grand fantasme ?",
      "Qui dans cette pièce aimerais-tu embrasser ?",
      "Qui est la personne que tu aimerais le plus voir nue ?",
      "Quelle est ta position sexuelle préférée ?",
      "Quelle est la chose la plus kinky que tu aies faite ?",
      "Avec qui dans cette pièce aimerais-tu coucher ?",
      "Quelle est ta plus grande perversion ?",
      "Quelle est la chose la plus sale que tu aies faite ?",
      "Qui est la personne la plus sexy que tu connais ?",
      "Quelle est ta pire expérience sexuelle ?",
      "Veux tu me sucer?",
      
      
    ],
  },
};

// Catégories disponibles avec leurs métadonnées
export const categories = {
  enfants: {
    name: 'Fun (3+)',
    emoji: '😊',
    description: 'A jouer avec les enfants de + de 3 ans en famille',
    color: '#4ECDC4',
    
  },
  classique: {
    name: 'Ado et famille (10+)',
    emoji: '😁',
    description: 'A jouer avec les ado et la famille de + de 10 ans',
    color: '#FFA726',
  },
  extreme: {
    name: 'Ado et amis (18+)',
    emoji: '🔥',
    description: 'A jouer avec les ado et les amis de + de 18 ans',
    color: '#FF6B6B',
  },
  ose: {
    name: 'Hot (18+)',
    emoji: '🌶️',
    description: 'A jouer en couple pour pimenter votre vie amoureuse',
    color: '#E91E63',
  },
};
