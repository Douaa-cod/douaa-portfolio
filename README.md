# Portfolio — Douaa Yazidi

Site portfolio personnel de Douaa Yazidi, Consultante Web Full-Stack.

**Stack :** React 18 + Vite + Tailwind CSS + Framer Motion

---

## Démarrage rapide

```bash
npm install
npm run dev
```

Le site est accessible sur `http://localhost:5173`

---

## Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Serveur de développement avec hot-reload |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualisation du build de production |

---

## Structure du projet

```
src/
  assets/           # Images et ressources statiques
  components/
    Header.jsx      # Navigation sticky avec menu mobile
    Hero.jsx        # Section hero plein écran
    About.jsx       # À propos + formation
    Timeline.jsx    # Timeline des expériences
    Skills.jsx      # Grille des compétences
    Projects.jsx    # Cards projets
    Services.jsx    # Cards services freelance
    Contact.jsx     # Section contact
    Footer.jsx      # Pied de page
  data/
    experiences.js  # Timeline et formation
    skills.js       # Catégories de compétences
    projects.js     # Projets à mettre en avant
    services.js     # Services freelance
  App.jsx
  main.jsx
  index.css
```

---

## Ajouter la photo de profil

1. Placez votre photo dans `src/assets/` (ex: `photo.jpg`)
2. Dans `src/components/Hero.jsx`, remplacez le bloc `{/* Initials fallback */}` par :

```jsx
import photo from '../assets/photo.jpg'

// Dans le JSX :
<img src={photo} alt="Douaa Yazidi" className="w-full h-full object-cover" />
```

---

## Déploiement

### Vercel (recommandé)

1. Créer un repo GitHub et y pousser le projet
2. Connecter le repo sur [vercel.com](https://vercel.com)
3. Build command : `npm run build`
4. Output directory : `dist`
5. Déployer

### Netlify

1. Connecter le repo sur [netlify.com](https://netlify.com)
2. Build command : `npm run build`
3. Publish directory : `dist`
4. Déployer

### Serveur classique (Nginx / Apache)

```bash
npm run build
# Uploader le contenu de dist/ sur le serveur
```

Configuration Nginx minimale :

```nginx
server {
    listen 80;
    root /var/www/portfolio/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## Contact

- Email : yazididouaa@gmail.com
- LinkedIn : https://www.linkedin.com/in/douaa-yazidi-a84862150/
- Téléphone : +216 51 199 122
