/**
 * cards.js - Base de données moderne et structurée des cartes
 * 
 * Structure optimisée avec des questions variées et engageantes
 */

export const categories = {
  famille: {
    id: 'famille',
    name: 'Famille',
    emoji: '👨‍👩‍👧‍👦',
    description: 'Pour jouer en famille (tous âges)',
    color: '#4ECDC4',
    ageMin: 0,
  },
  amis: {
    id: 'amis',
    name: 'Entre Amis',
    emoji: '🎉',
    description: 'Parfait pour une soirée entre amis (12+)',
    color: '#FFA726',
    ageMin: 12,
  },
  extreme: {
    id: 'extreme',
    name: 'Extrême',
    emoji: '🔥',
    description: 'Défis audacieux pour les plus courageux (16+)',
    color: '#FF6B6B',
    ageMin: 16,
  },
  couple: {
    id: 'couple',
    name: 'Couple',
    emoji: '💕',
    description: 'Pour pimenter votre relation (18+)',
    color: '#E91E63',
    ageMin: 18,
  },
};

export const cards = {
  gages: {
    famille: [
      "Fais une danse rigolote pendant 30 secondes",
      "Imite ton animal préféré pendant 20 secondes",
      "Chante une chanson que tu aimes à voix haute",
      "Fais un compliment sincère à chaque personne présente",
      "Raconte une blague (même si elle n'est pas drôle)",
      "Fais 10 sauts sur place en imitant une grenouille",
      "Mime une scène de film célèbre sans parler",
      "Fais une série de 5 grimaces différentes",
      "Chante 'Joyeux anniversaire' en remplaçant tous les mots par 'blabla'",
      "Fais le tour de la pièce en sautillant sur un pied",
      "Raconte une histoire en utilisant seulement 10 mots",
      "Fais une pose de super-héros et tiens-la pendant 30 secondes",
      "Chante une chanson en faisant semblant d'être un robot",
      "Fais une imitation de quelqu'un dans le groupe",
      "Mime être coincé dans une boîte invisible",
      "Fais un discours de 1 minute sur un sujet aléatoire",
      "Fais 20 pompes (ou sauts si c'est trop difficile)",
      "Chante une chanson en faisant semblant de pleurer",
      "Fais une pose de yoga et tiens-la pendant 30 secondes",
      "Raconte ta meilleure blague",
    ],
    amis: [
      "Fais une déclaration d'amour à un objet inanimé pendant 30 secondes",
      "Fais 30 pompes (ou sauts si c'est trop difficile)",
      "Danse pendant 1 minute sans musique",
      "Fais une performance de stand-up de 2 minutes",
      "Mime toute une scène de film en silence",
      "Fais une série de 10 selfies avec des expressions différentes",
      "Chante une chanson complète en faisant des gestes exagérés",
      "Fais le tour de la pièce en marchant sur les mains (ou en sautillant)",
      "Raconte une histoire effrayante en 1 minute",
      "Fais une imitation parfaite de quelqu'un dans le groupe",
      "Fais une danse de robot pendant 1 minute",
      "Chante une chanson d'opéra à voix haute",
      "Fais une pose de statue et tiens-la pendant 1 minute",
      "Raconte ta pire expérience de manière comique",
      "Fais une série de grimaces devant la caméra pendant 30 secondes",
      "Fais un discours motivant de 2 minutes sur un sujet aléatoire",
      "Mime être dans une situation embarrassante",
      "Fais une danse sensuelle (mais drôle) pendant 1 minute",
      "Chante une chanson en remplaçant tous les mots par des sons d'animaux",
      "Fais 50 sauts sur place",
    ],
    extreme: [
      "Fais une déclaration d'amour à la personne à ta gauche",
      "Fais 50 pompes (ou sauts si c'est trop difficile)",
      "Raconte ta pire expérience de manière détaillée",
      "Fais une séance photo sexy (au moins 5 poses)",
      "Montre tes messages les plus récents à tout le monde",
      "Fais un appel à quelqu'un de ton choix et mets-le en haut-parleur",
      "Envoie un message coquin à la dernière personne de ton historique",
      "Fais une danse sensuelle pendant 2 minutes",
      "Raconte ton plus grand secret",
      "Fais un strip-tease (au moins 3 vêtements)",
      "Fais une performance de stand-up de 3 minutes sur ta vie",
      "Mime une scène romantique avec un objet",
      "Fais une série de 15 selfies avec des expressions différentes",
      "Chante une chanson d'amour en regardant quelqu'un dans les yeux",
      "Fais une pose de séduction et tiens-la pendant 1 minute",
    ],
    couple: [
      "Fais une déclaration d'amour romantique à ton/ta partenaire",
      "Fais un massage sensuel de 5 minutes",
      "Danse sensuellement pendant 2 minutes",
      "Fais une séance photo coquine (au moins 10 poses)",
      "Raconte ton plus grand fantasme",
      "Fais un strip-tease complet",
      "Embrasse ton/ta partenaire de manière passionnée pendant 1 minute",
      "Fais une liste de 10 choses que tu adores chez ton/ta partenaire",
      "Mime une scène romantique de film",
      "Fais un massage complet du corps",
      "Chante une chanson d'amour en regardant ton/ta partenaire dans les yeux",
      "Fais une pose de séduction et tiens-la pendant 2 minutes",
      "Raconte ta meilleure expérience sexuelle",
      "Fais une danse érotique pendant 3 minutes",
      "Fais une déclaration d'amour en utilisant seulement des mots coquins",
      "Fais un jeu de rôle avec ton/ta partenaire",
      "Fais une série de 20 selfies coquins",
      "Raconte ce que tu aimerais essayer avec ton/ta partenaire",
      "Fais un massage aux bougies (si disponible)",
      "Fais une performance sensuelle de 5 minutes",
    ],
  },
  verites: {
    famille: [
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
      "Quelle est ta chanson préférée et pourquoi ?",
      "Qui est ton héros et pourquoi ?",
      "Quelle est la chose la plus drôle qui te soit arrivée cette semaine ?",
      "Quel est ton plat préféré ?",
      "Quelle est ta plus grande réussite ?",
      "Qui est la personne la plus importante dans ta vie ?",
      "Quelle est ta plus grande passion ?",
      "Quel est ton plus beau souvenir ?",
      "Quelle est la chose la plus folle que tu aies jamais faite ?",
      "Qui est la dernière personne à qui tu as dit 'je t'aime' ?",
    ],
    amis: [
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
      "Quelle est ta plus grande honte ?",
      "Qui est la personne que tu détestes le plus ?",
      "Quelle est la chose la plus folle que tu aies faite sous l'influence de l'alcool ?",
      "Quelle est la chose la plus honteuse que tu aies dans ton téléphone ?",
      "Quel est le pire mensonge que tu aies dit à tes parents ?",
      "Quelle est la chose la plus illégale que tu aies faite ?",
      "Qui dans cette pièce aimerais-tu voir nu ?",
    ],
    extreme: [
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
      "Quel est ton plus grand secret sexuel ?",
      "Qui est la dernière personne avec qui tu as couché ?",
      "Quelle est la chose la plus honteuse que tu aies faite pour de l'argent ?",
      "Quel est ton plus grand regret amoureux ?",
      "Qui est la personne avec qui tu aimerais le plus coucher ?",
    ],
    couple: [
      "Quel est ton plus grand fantasme avec ton/ta partenaire ?",
      "Quelle est ta position sexuelle préférée ?",
      "Quelle est la chose la plus kinky que tu aimerais essayer ?",
      "Quelle est ta plus grande perversion ?",
      "Quelle est la chose la plus sale que tu aies faite ?",
      "Quelle est ta pire expérience sexuelle ?",
      "Quel est ton plus grand secret sexuel ?",
      "Quelle est la chose la plus honteuse que tu aies faite pour de l'argent ?",
      "Quel est ton plus grand regret amoureux ?",
      "Quelle est la chose la plus excitante que tu aies jamais faite ?",
      "Quel est ton plus grand fantasme inavoué ?",
      "Quelle est la chose la plus coquine que tu aies jamais faite ?",
      "Quel est ton plus grand secret que tu n'as jamais révélé à ton/ta partenaire ?",
      "Quelle est la chose la plus romantique que tu aimerais faire ?",
      "Quel est ton plus grand désir sexuel ?",
      "Quelle est la chose la plus excitante que tu aimerais essayer ?",
      "Quel est ton plus grand fantasme érotique ?",
      "Quelle est la chose la plus sensuelle que tu aies jamais faite ?",
      "Quel est ton plus grand secret intime ?",
      "Quelle est la chose la plus passionnante que tu aimerais vivre ?",
    ],
  },
};

/**
 * Obtient toutes les catégories disponibles
 */
export function getCategories() {
  return Object.values(categories);
}

/**
 * Obtient une catégorie par son ID
 */
export function getCategoryById(categoryId) {
  return categories[categoryId] || null;
}

/**
 * Obtient toutes les cartes d'un type et d'une catégorie
 */
export function getCardsByTypeAndCategory(type, categoryId) {
  const typeKey = type === 'gage' ? 'gages' : 'verites';
  return cards[typeKey][categoryId] || [];
}

/**
 * Obtient une carte aléatoire
 */
export function getRandomCard(type, categoryId) {
  const availableCards = getCardsByTypeAndCategory(type, categoryId);
  if (availableCards.length === 0) {
    return null;
  }
  const randomIndex = Math.floor(Math.random() * availableCards.length);
  return availableCards[randomIndex];
}
