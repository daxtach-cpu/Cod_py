export interface Lesson {
  id: string;
  title: string;
  description: string;
  code: string;
  explanation: string;
}

export const LESSONS: Lesson[] = [
  {
    id: "variables",
    title: "1. Variables et Types",
    description: "Les fondations.",
    explanation: "En Python, on crée une variable en lui donnant un nom. Pas besoin d'indiquer le type, l'ordinateur le devine !",
    code: `# Différents types de données
nom = "Explorateur" # Texte (String)
experience = 1500    # Nombre entier (Integer)
pv_pourcentage = 0.85 # Nombre à virgule (Float)

print(f"Statut : {nom}")
print(f"XP : {experience} points")`
  },
  {
    id: "dictionaries",
    title: "2. Les Dictionnaires",
    description: "Stocker des données structurées.",
    explanation: "Un dictionnaire (dict) associe des 'clés' à des 'valeurs'. C'est parfait pour représenter un objet complexe comme un joueur.",
    code: `# Un personnage de jeu
joueur = {
    "nom": "Kael",
    "classe": "Guerrier",
    "inventaire": ["épée", "bouclier", "potion"],
    "stats": {"force": 10, "agilité": 5}
}

print(f"Le {joueur['classe']} {joueur['nom']} possède {len(joueur['inventaire'])} objets.")
print(f"Force actuelle : {joueur['stats']['force']}")`
  },
  {
    id: "functions",
    title: "3. Fonctions et Logique",
    description: "Automatiser des calculs.",
    explanation: "Les fonctions permettent d'isoler un bloc de code pour le réutiliser n'est-ce pas ? On utilise 'def' pour les définir.",
    code: `def calculer_prix(base, est_premium):
    reduction = 0.20 if est_premium else 0.05
    prix_final = base * (1 - reduction)
    return round(prix_final, 2)

# Tests de la fonction
prix_normal = calculer_prix(100, False)
prix_vip = calculer_prix(100, True)

print(f"Prix standard : {prix_normal}€")
print(f"Prix VIP (-20%) : {prix_vip}€")`
  },
  {
    id: "complex-logic",
    title: "4. Algorithme : Le Filtre d'Inventaire",
    description: "Combiner listes, boucles et filtres.",
    explanation: "Ici, on va parcourir une liste d'objets et n'afficher que ceux qui nous intéressent. C'est la base de tout traitement de données.",
    code: `objets = [
    {"nom": "Pomme", "type": "Soin", "valeur": 10},
    {"nom": "Épée", "type": "Arme", "valeur": 50},
    {"nom": "Potion", "type": "Soin", "valeur": 30},
    {"nom": "Bouclier", "type": "Arme", "valeur": 40}
]

print("--- OBJETS DE SOIN ---")
inventaire_soin = []

for item in objets:
    if item["type"] == "Soin":
        print(f"- {item['nom']} (Restaure {item['valeur']} PV)")
        inventaire_soin.append(item["nom"])

print(f"\\nTotal objets de soin : {len(inventaire_soin)}")`
  }
];
