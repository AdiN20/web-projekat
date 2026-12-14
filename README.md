# IPI Akademija — Web programiranje (Projekat 1)

Interaktivna web aplikacija sa centralnim navigacijskim okvirom (`iframe`) i modulima unutar **Student Fun Zone** menija.

## Setup i pokretanje
1. Preuzmite ili klonirajte repozitorij: `git clone https://github.com/AdiN20/web-projekat.git`
2. Otvorite folder projekta i pokrenite glavni fajl `index.html` u bilo kojem modernom web pregledniku (Chrome, Edge, Firefox).
3. Nije potreban lokalni server niti instalacija dodatnih paketa.

## Opis funkcija
- **Glavni okvir (`index.html`, `css/stil.css`, `js/main.js`):** Jedinstveni `index.html` sa padajućim menijem *Student Fun Zone* koji sve podstranice učitava unutar centralnog `iframe` okvira.
- **Početna stranica (`stranice/pocetna.html`):** Pregled projekta i uputstvo za korištenje aplikacije.
- **Interaktivni Whiteboard (`stranice/whiteboard.html`):** Crtanje po platnu uz izbor boje, gumicu, brisanje platna, izvoz u PDF i slanje mailom.
- **Visual Board (`stranice/visual.html`):** Dodavanje bilješki različitih boja, slobodno prevlačenje (drag & drop), brisanje, izvoz u PDF i slanje mailom.
- **Kanban Board (`stranice/kanban.html`):** Upravljanje zadacima kroz tri kolone (*Za uraditi*, *U toku*, *Završeno*), drag & drop, izvoz u PDF i slanje mailom.
- **Student Bingo (`stranice/bingo.html`):** Interaktivna 5×5 bingo kartica sa automatskom provjerom pobjede, generisanjem nove kartice, PDF izvozom i slanjem mailom.
- **Kviz (`stranice/kviz.html`):** Kviz znanja iz oblasti Crvenog križa i prve pomoći sa bodovanjem, resetovanjem, PDF izvozom i slanjem mailom.
- **Interaktivni Akvarijum (`stranice/akvarijum.html`):**
  - Odabir i dodavanje 6 vrsta riba (*Zlatna ribica*, *Betta*, *Skalar*, *Neon tetra*, *Diskus*, *Mala ajkula*) raspoređenih po zonama staništa (*površina*, *sredina*, *dno*).
  - Pijesak na dnu i 4 vrste dekoracija/biljaka (*Morska trava*, *Kamenčići*, *Školjka*, *Amfora*).
  - Drag & drop pomjeranje i brisanje elemenata, promjena boje vode i noćni režim rada.
  - Animacija plivanja, dodavanje mjehurića, hranjenje riba i čuvanje stanja u `localStorage`.
  - Izvoz scene u **PNG** i **PDF**, te slanje mailom.

## Način korištenja
1. U gornjem meniju kliknite na **Student Fun Zone** i odaberite željenu aplikaciju.
2. Unutar svake aplikacije koristite alatnu traku na vrhu za interakciju, snimanje u PDF/PNG ili slanje putem e-mail klijenta (`mailto:`).

## Izvori resursa
- **HTML / CSS / JavaScript:** Vlastiti kod i vlastiti 2D Canvas vektorski crteži riba, biljaka i dekoracija.
- **jsPDF (v2.5.1):** Javna biblioteka učitana preko Cloudflare CDN-a (`cdnjs.cloudflare.com`) za generisanje PDF dokumenata.
