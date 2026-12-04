/* ============================================================
   CONTENU DU SITE PHOTO — le seul fichier à modifier.

   Les photos viennent pour l'instant d'Adobe Portfolio (eliottraw.myportfolio.com).
   Pour une photo hébergée ici à la place : déposer le fichier dans photo/img/
   et remplacer son entrée par { "w": largeur, "h": hauteur, "src": "img/nom.jpg" }.

   featured : numéros (à partir de 0) des photos mises en avant sur l'accueil,
              dans l'ordre. Toutes les photos restent visibles via « Voir toute la série ».
   layout   : "rows" rangées justifiées (rows = lignes de photos) · "spread" double page · "wide" grande image · "register" grille numérotée
              · "dark" fond noir · "strip" bandeau
   blur     : zones floutées sur une photo (plaques), en % : [gauche, haut, droite, bas].
   Les textes sont en deux langues : { "fr": "...", "en": "..." }.
   ============================================================ */
window.PHOTO = {
 "site": {
  "name": "Eliott Buchaille",
  "volume": "Vol. I",
  "place": "Lyon — Haute-Savoie",
  "year": "2026",
  "archive": "EB-PH-26",
  "cdn": "https://cdn.myportfolio.com/55894a5c-4c80-43e3-87c8-5f0e66777d8e/",
  "hero": {
   "series": "landscapes",
   "index": 4
  },
  "email": "eliottbuchaille@gmail.com",
  "disciplines": {
   "fr": "Astro · Paysage · Voyage · Street · Événementiel",
   "en": "Astro · Landscape · Travel · Street · Events"
  },
  "intro": {
   "fr": "Photographe français basé à Lyon. Astrophotographie, paysages, voyages, rue et événementiel.",
   "en": "French photographer based in Lyon. Astrophotography, landscapes, travel, street and events."
  },
  "about": {
   "fr": [
    "Je suis un photographe français animé par l'envie de capter des lieux, des personnes et des instants avec un regard qui m'est propre. Des paysages spectaculaires aux mariages intimes, des scènes urbaines aux vues aériennes, j'explore des sujets très variés en restant attentif à la lumière, à la composition et à l'atmosphère.",
    "Mon approche repose sur l'authenticité : créer des images naturelles, cinématographiques et intemporelles, qu'elles soient prises en montagne, au cœur d'une ville, sur la route ou depuis le ciel. Par la photo comme par le drone, je cherche à raconter des histoires en images et à révéler le caractère de chaque lieu et de chaque moment."
   ],
   "en": [
    "I'm a French photographer driven by a passion for capturing places, people, and moments with a distinctive eye. From dramatic landscapes and intimate weddings to urban scenes and aerial photography, I explore a wide range of subjects while focusing on light, composition, and atmosphere.",
    "My approach is rooted in authenticity: creating images that feel natural, cinematic, and timeless, whether they are captured in the mountains, in the middle of a city, on the road, or from above. Through photography and drone imagery, I aim to tell visual stories and reveal the character of every place and moment I encounter."
   ]
  },
  "gear": [
   "Canon EOS R7",
   "Sigma 17-40 mm f/1.8",
   "DJI Mini 3",
   "Sequator · Siril · Lightroom · Photoshop"
  ]
 },
 "series": [
  {
   "id": "astro",
   "layout": "rows",
   "rows": [
    [
     0
    ],
    [
     1,
     2
    ],
    [
     3
    ],
    [
     6,
     5,
     9
    ],
    [
     7
    ],
    [
     10,
     11
    ]
   ],
   "featured": [
    0,
    1,
    2,
    3,
    6,
    5,
    9,
    7,
    10,
    11
   ],
   "title": {
    "fr": "Astrophotographie",
    "en": "Astrophotography"
   },
   "subtitle": {
    "fr": "Voie lactée, Lune, ciel profond",
    "en": "Milky Way, Moon, deep sky"
   },
   "place": {
    "fr": "Alpes",
    "en": "Alps"
   },
   "year": "2024 — 2026",
   "text": {
    "fr": "Des nuits en altitude, du col de l'Iseran au lac de Peyre, du lac Guichard au Grand Colombier : la Voie lactée au-dessus des reliefs, des dizaines de poses empilées et des panoramas assemblés image par image.",
    "en": "Nights at altitude, from the Col de l'Iseran to Lac de Peyre, from Lac Guichard to the Grand Colombier: the Milky Way above the peaks, dozens of stacked exposures and panoramas stitched frame by frame."
   },
   "photos": [
    {
     "w": 3000,
     "h": 1677,
     "src": "img/astro/01-iseran-pano.jpg",
     "t": "img/astro/01-iseran-pano-1200.jpg",
     "cap": {
      "fr": "Col de l'Iseran — panorama, août 2026",
      "en": "Col de l'Iseran — panorama, August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/astro/02-tignes-chapelle.jpg",
     "t": "img/astro/02-tignes-chapelle-1200.jpg",
     "cap": {
      "fr": "Tignes — chapelle sous la Voie lactée, août 2026",
      "en": "Tignes — chapel under the Milky Way, August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/astro/03-tignes-falaises.jpg",
     "t": "img/astro/03-tignes-falaises-1200.jpg",
     "cap": {
      "fr": "Tignes — août 2026",
      "en": "Tignes — August 2026"
     }
    },
    {
     "w": 3000,
     "h": 1636,
     "src": "img/astro/peyre-pano-vl.jpg",
     "t": "img/astro/peyre-pano-vl-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — panorama de la Voie lactée, juillet 2026",
      "en": "Lac de Peyre — Milky Way panorama, July 2026"
     }
    },
    {
     "w": 1601,
     "h": 2400,
     "src": "img/astro/peyre-vl-montagne.jpg",
     "t": "img/astro/peyre-vl-montagne-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/astro/peyre-frontales.jpg",
     "t": "img/astro/peyre-frontales-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — à la frontale, juillet 2026",
      "en": "Lac de Peyre — headlamps, July 2026"
     }
    },
    {
     "w": 1280,
     "h": 1920,
     "src": "img/astro/05-guichard-etoile-filante.jpg",
     "t": "img/astro/05-guichard-etoile-filante-1200.jpg",
     "cap": {
      "fr": "Lac Guichard — étoile filante, 100 poses empilées",
      "en": "Lac Guichard — shooting star, 100 stacked frames"
     }
    },
    {
     "w": 3000,
     "h": 1641,
     "src": "img/astro/04-guichard-arche.jpg",
     "t": "img/astro/04-guichard-arche-1200.jpg",
     "cap": {
      "fr": "Lac Guichard — arche de la Voie lactée, panorama",
      "en": "Lac Guichard — Milky Way arch, panorama"
     }
    },
    {
     "w": 1280,
     "h": 1920,
     "src": "img/astro/06-guichard-reflet.jpg",
     "t": "img/astro/06-guichard-reflet-1200.jpg",
     "cap": {
      "fr": "Lac Guichard — reflet",
      "en": "Lac Guichard — reflection"
     }
    },
    {
     "w": 1601,
     "h": 2400,
     "src": "img/astro/10-grand-colombier.jpg",
     "t": "img/astro/10-grand-colombier-1200.jpg",
     "cap": {
      "fr": "Grand Colombier — juin 2025",
      "en": "Grand Colombier — June 2025"
     }
    },
    {
     "w": 1350,
     "h": 2400,
     "src": "img/astro/11-orion-glieres.jpg",
     "t": "img/astro/11-orion-glieres-1200.jpg",
     "cap": {
      "fr": "Nébuleuse d'Orion (M42) — Glières, février 2026",
      "en": "Orion Nebula (M42) — Glières, February 2026"
     }
    },
    {
     "w": 1655,
     "h": 1724,
     "src": "img/astro/12-lune.jpg",
     "t": "img/astro/12-lune-1200.jpg",
     "cap": {
      "fr": "Lune — septembre 2025",
      "en": "Moon — September 2025"
     }
    },
    {
     "w": 2000,
     "h": 2000,
     "src": "img/astro/13-lune-minerale.jpg",
     "t": "img/astro/13-lune-minerale-1200.jpg",
     "cap": {
      "fr": "Lune minérale — août 2024",
      "en": "Mineral Moon — August 2024"
     }
    }
   ],
   "dark": true
  },
  {
   "id": "landscapes",
   "layout": "rows",
   "featured": [
    0,
    4,
    1,
    8,
    7,
    13,
    19,
    20,
    10,
    15,
    21,
    22
   ],
   "title": {
    "fr": "Paysages & Nature",
    "en": "Landscapes & Nature"
   },
   "subtitle": {
    "fr": "Montagne, lacs, faune",
    "en": "Mountains, lakes, wildlife"
   },
   "place": {
    "fr": "Alpes",
    "en": "Alps"
   },
   "year": "2025 — 2026",
   "text": {
    "fr": "Le lac de Peyre entre la nuit et le lever du soleil, les bouquetins dans la pente, le lac Guichard, le cirque de Sixt-Fer-à-Cheval et le lac d'Annecy en hiver : la lumière rasante, l'échelle et le silence de la montagne.",
    "en": "Lac de Peyre from night to sunrise, ibex on the slopes, Lac Guichard, the Sixt-Fer-à-Cheval cirque and Lake Annecy in winter: low light, scale and the silence of the mountains."
   },
   "photos": [
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-silhouette.jpg",
     "t": "img/paysages/peyre-silhouette-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-cretes.jpg",
     "t": "img/paysages/peyre-cretes-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-lumiere.jpg",
     "t": "img/paysages/peyre-lumiere-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/peyre-gorge.jpg",
     "t": "img/paysages/peyre-gorge-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-aube-rose.jpg",
     "t": "img/paysages/peyre-aube-rose-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-vallee.jpg",
     "t": "img/paysages/peyre-vallee-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-ombre.jpg",
     "t": "img/paysages/peyre-ombre-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/peyre-bouquetin-nb.jpg",
     "t": "img/paysages/peyre-bouquetin-nb-1200.jpg",
     "cap": {
      "fr": "Bouquetin — lac de Peyre, juillet 2026",
      "en": "Ibex — Lac de Peyre, July 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/peyre-bouquetin.jpg",
     "t": "img/paysages/peyre-bouquetin-1200.jpg",
     "cap": {
      "fr": "Bouquetin — lac de Peyre, juillet 2026",
      "en": "Ibex — Lac de Peyre, July 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/peyre-bouquetin-fleurs.jpg",
     "t": "img/paysages/peyre-bouquetin-fleurs-1200.jpg",
     "cap": {
      "fr": "Bouquetin — lac de Peyre, juillet 2026",
      "en": "Ibex — Lac de Peyre, July 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-bouquetins-soleil.jpg",
     "t": "img/paysages/peyre-bouquetins-soleil-1200.jpg",
     "cap": {
      "fr": "Bouquetins — lac de Peyre, juillet 2026",
      "en": "Ibex — Lac de Peyre, July 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/peyre-tente.jpg",
     "t": "img/paysages/peyre-tente-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 1350,
     "h": 2400,
     "src": "img/paysages/peyre-nb.jpg",
     "t": "img/paysages/peyre-nb-1200.jpg",
     "cap": {
      "fr": "Lac de Peyre — juillet 2026",
      "en": "Lac de Peyre — July 2026"
     }
    },
    {
     "w": 1280,
     "h": 1920,
     "src": "img/paysages/guichard-reflet-jour.jpg",
     "t": "img/paysages/guichard-reflet-jour-1200.jpg",
     "cap": {
      "fr": "Lac Guichard — août 2026",
      "en": "Lac Guichard — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/paysages/sixt-cirque.jpg",
     "t": "img/paysages/sixt-cirque-1200.jpg",
     "cap": {
      "fr": "Sixt-Fer-à-Cheval — septembre 2026",
      "en": "Sixt-Fer-à-Cheval — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/sixt-vallee.jpg",
     "t": "img/paysages/sixt-vallee-1200.jpg",
     "cap": {
      "fr": "Sixt-Fer-à-Cheval — septembre 2026",
      "en": "Sixt-Fer-à-Cheval — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/sixt-cascade.jpg",
     "t": "img/paysages/sixt-cascade-1200.jpg",
     "cap": {
      "fr": "Sixt-Fer-à-Cheval — septembre 2026",
      "en": "Sixt-Fer-à-Cheval — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/sixt-prairie.jpg",
     "t": "img/paysages/sixt-prairie-1200.jpg",
     "cap": {
      "fr": "Sixt-Fer-à-Cheval — septembre 2026",
      "en": "Sixt-Fer-à-Cheval — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/paysages/sixt-falaises.jpg",
     "t": "img/paysages/sixt-falaises-1200.jpg",
     "cap": {
      "fr": "Sixt-Fer-à-Cheval — septembre 2026",
      "en": "Sixt-Fer-à-Cheval — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v161.jpg",
     "t": "img/voyages/v161-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v164.jpg",
     "t": "img/voyages/v164-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v171.jpg",
     "t": "img/voyages/v171-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v172.jpg",
     "t": "img/voyages/v172-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v163.jpg",
     "t": "img/voyages/v163-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v177.jpg",
     "t": "img/voyages/v177-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v182.jpg",
     "t": "img/voyages/v182-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v184.jpg",
     "t": "img/voyages/v184-1200.jpg",
     "cap": {
      "fr": "Lac d'Annecy et Aravis — janvier 2026",
      "en": "Lake Annecy and the Aravis — January 2026"
     }
    }
   ],
   "rows": [
    [
     0
    ],
    [
     4,
     1
    ],
    [
     8,
     7,
     13
    ],
    [
     19,
     20
    ],
    [
     10,
     15
    ],
    [
     21,
     22
    ]
   ]
  },
  {
   "id": "voyages",
   "layout": "rows",
   "photos": [
    {
     "w": 1589,
     "h": 2400,
     "src": "img/voyages/v137.jpg",
     "t": "img/voyages/v137-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v126.jpg",
     "t": "img/voyages/v126-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v127.jpg",
     "t": "img/voyages/v127-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v139.jpg",
     "t": "img/voyages/v139-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v142.jpg",
     "t": "img/voyages/v142-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v144.jpg",
     "t": "img/voyages/v144-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v146.jpg",
     "t": "img/voyages/v146-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v148.jpg",
     "t": "img/voyages/v148-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v157.jpg",
     "t": "img/voyages/v157-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v120.jpg",
     "t": "img/voyages/v120-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v122.jpg",
     "t": "img/voyages/v122-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v134.jpg",
     "t": "img/voyages/v134-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v091.jpg",
     "t": "img/voyages/v091-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v083.jpg",
     "t": "img/voyages/v083-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v102.jpg",
     "t": "img/voyages/v102-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v117.jpg",
     "t": "img/voyages/v117-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 1392,
     "h": 2400,
     "src": "img/voyages/v115.jpg",
     "t": "img/voyages/v115-1200.jpg",
     "cap": {
      "fr": "Tignes et col de l'Iseran — août 2026",
      "en": "Tignes and Col de l'Iseran — August 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v214.jpg",
     "t": "img/voyages/v214-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v219.jpg",
     "t": "img/voyages/v219-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v213.jpg",
     "t": "img/voyages/v213-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v218.jpg",
     "t": "img/voyages/v218-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v227.jpg",
     "t": "img/voyages/v227-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v225.jpg",
     "t": "img/voyages/v225-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v232.jpg",
     "t": "img/voyages/v232-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v235.jpg",
     "t": "img/voyages/v235-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v482.jpg",
     "t": "img/voyages/v482-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/voyages/v493.jpg",
     "t": "img/voyages/v493-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v501.jpg",
     "t": "img/voyages/v501-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/voyages/v499.jpg",
     "t": "img/voyages/v499-1200.jpg",
     "cap": {
      "fr": "Cavalaire, Var — juin 2026",
      "en": "Cavalaire, Var — June 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/086.jpg",
     "t": "img/usa/086-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/087.jpg",
     "t": "img/usa/087-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/118.jpg",
     "t": "img/usa/118-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/091.jpg",
     "t": "img/usa/091-1200.jpg",
     "cap": {
      "fr": "Antelope Canyon — août 2023",
      "en": "Antelope Canyon — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/092.jpg",
     "t": "img/usa/092-1200.jpg",
     "cap": {
      "fr": "Antelope Canyon — août 2023",
      "en": "Antelope Canyon — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/105.jpg",
     "t": "img/usa/105-1200.jpg",
     "cap": {
      "fr": "Grand Canyon — août 2023",
      "en": "Grand Canyon — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/098.jpg",
     "t": "img/usa/098-1200.jpg",
     "cap": {
      "fr": "Bryce Canyon — août 2023",
      "en": "Bryce Canyon — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/106.jpg",
     "t": "img/usa/106-1200.jpg",
     "cap": {
      "fr": "Bryce Canyon — août 2023",
      "en": "Bryce Canyon — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/134.jpg",
     "t": "img/usa/134-1200.jpg",
     "cap": {
      "fr": "Route 66 — août 2023",
      "en": "Route 66 — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/135.jpg",
     "t": "img/usa/135-1200.jpg",
     "cap": {
      "fr": "Route 66 — août 2023",
      "en": "Route 66 — August 2023"
     }
    },
    {
     "w": 1920,
     "h": 2400,
     "src": "img/usa/117.jpg",
     "t": "img/usa/117-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/074.jpg",
     "t": "img/usa/074-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/080.jpg",
     "t": "img/usa/080-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/085.jpg",
     "t": "img/usa/085-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/075.jpg",
     "t": "img/usa/075-1200.jpg",
     "cap": {
      "fr": "Monument Valley — août 2023",
      "en": "Monument Valley — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/089.jpg",
     "t": "img/usa/089-1200.jpg",
     "cap": {
      "fr": "Antelope Canyon — août 2023",
      "en": "Antelope Canyon — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/095.jpg",
     "t": "img/usa/095-1200.jpg",
     "cap": {
      "fr": "Antelope Canyon — août 2023",
      "en": "Antelope Canyon — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/116.jpg",
     "t": "img/usa/116-1200.jpg",
     "cap": {
      "fr": "Grand Canyon — août 2023",
      "en": "Grand Canyon — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/097.jpg",
     "t": "img/usa/097-1200.jpg",
     "cap": {
      "fr": "Bryce Canyon — août 2023",
      "en": "Bryce Canyon — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/112.jpg",
     "t": "img/usa/112-1200.jpg",
     "cap": {
      "fr": "Yosemite — août 2023",
      "en": "Yosemite — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/114.jpg",
     "t": "img/usa/114-1200.jpg",
     "cap": {
      "fr": "Yosemite — août 2023",
      "en": "Yosemite — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/109.jpg",
     "t": "img/usa/109-1200.jpg",
     "cap": {
      "fr": "Yosemite — août 2023",
      "en": "Yosemite — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/005.jpg",
     "t": "img/usa/005-1200.jpg",
     "cap": {
      "fr": "Joshua Tree — août 2023",
      "en": "Joshua Tree — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/003.jpg",
     "t": "img/usa/003-1200.jpg",
     "cap": {
      "fr": "Joshua Tree — août 2023",
      "en": "Joshua Tree — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/138.jpg",
     "t": "img/usa/138-1200.jpg",
     "cap": {
      "fr": "Route 66 — août 2023",
      "en": "Route 66 — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/usa/139.jpg",
     "t": "img/usa/139-1200.jpg",
     "cap": {
      "fr": "Route 66 — août 2023",
      "en": "Route 66 — August 2023"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/usa/133.jpg",
     "t": "img/usa/133-1200.jpg",
     "cap": {
      "fr": "Route 66 — août 2023",
      "en": "Route 66 — August 2023"
     }
    },
    {
     "w": 1920,
     "h": 2400,
     "src": "img/usa/126.jpg",
     "t": "img/usa/126-1200.jpg",
     "cap": {
      "fr": "Route 66 — août 2023",
      "en": "Route 66 — August 2023"
     }
    },
    {
     "w": 1920,
     "h": 2560,
     "s": "cbe3f1f8-9056-416c-ae24-892a7043335c_rw_1200.jpg?h=f033ac2cba338e08e845e5eeb45a3fb5",
     "l": "cbe3f1f8-9056-416c-ae24-892a7043335c_rw_1920.jpg?h=324beb479e5f815b451fb510a6dffb6a",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 2160,
     "s": "d8c24aee-636d-4565-8205-7a8379ef1ca5_rw_1200.jpg?h=58c257cfd561dcd16b2d2ccd6afff0e1",
     "l": "d8c24aee-636d-4565-8205-7a8379ef1ca5_rw_1920.jpg?h=d0bc68ff202d4da0f16c340aa347466c",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 6826,
     "s": "bb3ac35f-b68c-48af-8a64-362acc7f06fd_rw_1200.jpg?h=d94449b00ef0ff29f5bb5f68b385f4c6",
     "l": "bb3ac35f-b68c-48af-8a64-362acc7f06fd_rw_1920.jpg?h=311e60a4a41cc46c9820dc5db476b53b",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 2160,
     "s": "cf5f56fc-306b-4e7a-bca5-b42befc99150_rw_1200.jpg?h=b16e2214c3af4e56fb3c29e47bf06e9a",
     "l": "cf5f56fc-306b-4e7a-bca5-b42befc99150_rw_1920.jpg?h=bf0b15a0166c4e21437c5e6615402839",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 6826,
     "s": "2df61f2c-b23c-4079-b4f6-aed49f01ba19_rw_1200.JPG?h=2272b30c1352e45454051b7ed595d64f",
     "l": "2df61f2c-b23c-4079-b4f6-aed49f01ba19_rw_1920.JPG?h=2f715be2cd8ab734cd2324726be53f1f",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 5120,
     "s": "ccbf59ae-62c6-4801-b080-53a79b13d53c_rw_1200.JPG?h=57081981b56c4e572a29c09fcf269f65",
     "l": "ccbf59ae-62c6-4801-b080-53a79b13d53c_rw_1920.JPG?h=86e1e8a9b64c6f903983f1793298e715",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 5120,
     "s": "c159f818-d3ff-4dbe-af52-2364a436ec81_rw_1200.JPG?h=dbe55bf186f8766f6e36998e04c6a0f6",
     "l": "c159f818-d3ff-4dbe-af52-2364a436ec81_rw_1920.JPG?h=dfebcf341daa6d3920f78ff700565d99",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 5120,
     "s": "a7141ee5-6d5b-45db-bc2b-4aa267802bac_rw_1200.JPG?h=bfc38ccb7478a9eee195d91f6943ef0b",
     "l": "a7141ee5-6d5b-45db-bc2b-4aa267802bac_rw_1920.JPG?h=551d2ca3cd3d444f774ec379dac6caf9",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    },
    {
     "w": 3840,
     "h": 5120,
     "s": "f0debbe5-957a-4b8a-a027-706416fe3bf9_rw_1200.jpg?h=1ce498907083cdf6b74e22e8650d84f4",
     "l": "f0debbe5-957a-4b8a-a027-706416fe3bf9_rw_1920.jpg?h=db20b2ba29556cdda4f305101bd8831e",
     "cap": {
      "fr": "Vue aérienne au drone — Méditerranée",
      "en": "Drone aerial view — Mediterranean"
     }
    }
   ],
   "rows": [
    [
     7
    ],
    [
     0,
     1,
     2
    ],
    [
     3,
     4,
     5
    ],
    [
     17,
     18,
     19
    ],
    [
     29
    ],
    [
     30,
     31
    ],
    [
     32,
     34,
     36
    ],
    [
     58,
     60
    ]
   ],
   "title": {
    "fr": "Voyages",
    "en": "Travel"
   },
   "subtitle": {
    "fr": "Montagne, Méditerranée, Ouest américain, vues aériennes",
    "en": "Mountains, the Mediterranean, the American West, aerial views"
   },
   "place": {
    "fr": "Alpes · Var · Utah · Arizona · Californie",
    "en": "Alps · Var · Utah · Arizona · California"
   },
   "year": "2023 — 2026",
   "text": {
    "fr": "Carnet de route : Tignes et le glacier de la Grande Motte, les criques turquoise de Cavalaire, un road trip dans l'Ouest américain de Monument Valley à Yosemite, et le littoral vu du ciel au drone.",
    "en": "A travel log: Tignes and the Grande Motte glacier, the turquoise coves of Cavalaire, a road trip through the American West from Monument Valley to Yosemite, and the coastline seen from above by drone."
   },
   "featured": [
    7,
    0,
    1,
    2,
    3,
    4,
    5,
    17,
    18,
    19,
    29,
    30,
    31,
    32,
    34,
    36,
    58,
    60
   ]
  },
  {
   "id": "street",
   "layout": "register",
   "featured": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8
   ],
   "title": {
    "fr": "Street",
    "en": "Street"
   },
   "subtitle": {
    "fr": "Photographie de rue",
    "en": "Street photography"
   },
   "place": {
    "fr": "New York · Los Angeles",
    "en": "New York · Los Angeles"
   },
   "year": "2023 — 2024",
   "text": {
    "fr": "New York en hiver et Los Angeles en plein été : ponts, avenues, taxis, façades et palmiers, entre lumière dure et ombres profondes.",
    "en": "New York in winter and Los Angeles in high summer: bridges, avenues, cabs, façades and palm trees, between hard light and deep shadow."
   },
   "photos": [
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/046.jpg",
     "t": "img/street/046-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/043.jpg",
     "t": "img/street/043-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/039.jpg",
     "t": "img/street/039-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/street/054.jpg",
     "t": "img/street/054-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/027.jpg",
     "t": "img/street/027-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/063.jpg",
     "t": "img/street/063-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/037.jpg",
     "t": "img/street/037-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/008.jpg",
     "t": "img/street/008-1200.jpg",
     "cap": {
      "fr": "Los Angeles — août 2023",
      "en": "Los Angeles — August 2023"
     }
    },
    {
     "w": 1920,
     "h": 2400,
     "src": "img/street/010.jpg",
     "t": "img/street/010-1200.jpg",
     "cap": {
      "fr": "Los Angeles — août 2023",
      "en": "Los Angeles — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/050.jpg",
     "t": "img/street/050-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/street/051.jpg",
     "t": "img/street/051-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/049.jpg",
     "t": "img/street/049-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/048.jpg",
     "t": "img/street/048-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/064.jpg",
     "t": "img/street/064-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/065.jpg",
     "t": "img/street/065-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/066.jpg",
     "t": "img/street/066-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/021.jpg",
     "t": "img/street/021-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/street/026.jpg",
     "t": "img/street/026-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/031.jpg",
     "t": "img/street/031-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/034.jpg",
     "t": "img/street/034-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/028.jpg",
     "t": "img/street/028-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/055.jpg",
     "t": "img/street/055-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/street/045.jpg",
     "t": "img/street/045-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/061.jpg",
     "t": "img/street/061-1200.jpg",
     "cap": {
      "fr": "New York — décembre 2024",
      "en": "New York — December 2024"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/018.jpg",
     "t": "img/street/018-1200.jpg",
     "cap": {
      "fr": "Los Angeles — août 2023",
      "en": "Los Angeles — August 2023"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/street/007.jpg",
     "t": "img/street/007-1200.jpg",
     "cap": {
      "fr": "Los Angeles — août 2023",
      "en": "Los Angeles — August 2023"
     }
    }
   ]
  },
  {
   "id": "weddings",
   "layout": "rows",
   "photos": [
    {
     "w": 2400,
     "h": 1714,
     "src": "img/event/e226.jpg",
     "t": "img/event/e226-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e009.jpg",
     "t": "img/event/e009-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e091.jpg",
     "t": "img/event/e091-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e108.jpg",
     "t": "img/event/e108-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e244.jpg",
     "t": "img/event/e244-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1855,
     "h": 2400,
     "src": "img/event/e082.jpg",
     "t": "img/event/e082-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1800,
     "h": 2400,
     "src": "img/event/e163.jpg",
     "t": "img/event/e163-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/event/e175.jpg",
     "t": "img/event/e175-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2230,
     "src": "img/event/e250.jpg",
     "t": "img/event/e250-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e180.jpg",
     "t": "img/event/e180-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e124.jpg",
     "t": "img/event/e124-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e043.jpg",
     "t": "img/event/e043-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e231.jpg",
     "t": "img/event/e231-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2014,
     "src": "img/event/e184.jpg",
     "t": "img/event/e184-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/event/e116.jpg",
     "t": "img/event/e116-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e274.jpg",
     "t": "img/event/e274-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e096.jpg",
     "t": "img/event/e096-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e146.jpg",
     "t": "img/event/e146-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e058.jpg",
     "t": "img/event/e058-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e104.jpg",
     "t": "img/event/e104-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/event/e173.jpg",
     "t": "img/event/e173-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e020.jpg",
     "t": "img/event/e020-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e252.jpg",
     "t": "img/event/e252-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e220.jpg",
     "t": "img/event/e220-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e219.jpg",
     "t": "img/event/e219-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e132.jpg",
     "t": "img/event/e132-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e028.jpg",
     "t": "img/event/e028-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e246.jpg",
     "t": "img/event/e246-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e277.jpg",
     "t": "img/event/e277-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e000.jpg",
     "t": "img/event/e000-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e161.jpg",
     "t": "img/event/e161-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 2400,
     "src": "img/event/e143.jpg",
     "t": "img/event/e143-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e191.jpg",
     "t": "img/event/e191-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e195.jpg",
     "t": "img/event/e195-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e026.jpg",
     "t": "img/event/e026-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e211.jpg",
     "t": "img/event/e211-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 2400,
     "h": 1600,
     "src": "img/event/e268.jpg",
     "t": "img/event/e268-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1600,
     "h": 2400,
     "src": "img/event/e075.jpg",
     "t": "img/event/e075-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1714,
     "h": 2400,
     "src": "img/event/e065.jpg",
     "t": "img/event/e065-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    },
    {
     "w": 1800,
     "h": 2400,
     "src": "img/event/e170.jpg",
     "t": "img/event/e170-1200.jpg",
     "cap": {
      "fr": "Shooting Audélia Création — septembre 2026",
      "en": "Audélia Création shoot — September 2026"
     }
    }
   ],
   "title": {
    "fr": "Événementiel",
    "en": "Events"
   },
   "subtitle": {
    "fr": "Mariage, décor floral, shooting de marque",
    "en": "Weddings, floral styling, brand shoots"
   },
   "place": {
    "fr": "Auvergne-Rhône-Alpes",
    "en": "Auvergne-Rhône-Alpes"
   },
   "year": "2026",
   "text": {
    "fr": "Shooting d'inspiration mariage pour Audélia Création, marque de fleurs séchées : bouquets, boutonnières, peignes et bracelets floraux, entre lumière d'automne, tulle et matières naturelles.",
    "en": "A wedding-inspired shoot for Audélia Création, a dried-flower brand: bouquets, boutonnières, hair combs and floral wristlets, between autumn light, tulle and natural textures."
   },
   "rows": [
    [
     0
    ],
    [
     1,
     2,
     3
    ],
    [
     4,
     5,
     6
    ],
    [
     7
    ],
    [
     8,
     9,
     10
    ],
    [
     11,
     12,
     13
    ],
    [
     14
    ],
    [
     15,
     16,
     17
    ]
   ],
   "featured": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17
   ]
  }
 ]
};
