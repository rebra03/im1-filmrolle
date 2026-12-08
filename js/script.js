// ---------- Light-/Dark-Mode ----------

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("#toggle-theme");

  // gespeichertes Theme laden (Standard: light)
  const saved = localStorage.getItem("theme") || "light";
  document.body.dataset.theme = saved;

  // beim Klick zwischen light und dark wechseln und speichern
  toggle.addEventListener("click", () => {
    const neu = document.body.dataset.theme === "light" ? "dark" : "light";
    document.body.dataset.theme = neu;
    localStorage.setItem("theme", neu);
  });
});


// ---------- Burger-Menü (Mobile) ----------

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector("#hauptmenu");
  const openButton = document.querySelector("#menu-open");
  const closeButton = document.querySelector("#menu-close");

  openButton.addEventListener("click", () => {
    menu.classList.add("offen");
  });

  closeButton.addEventListener("click", () => {
    menu.classList.remove("offen");
  });
});


// ---------- Karussell "Bilder auf Film" (nur auf der Startseite) ----------

// Dateinamen der Bilder im Ordner img/galerie (ohne .jpg)
let pictures = [
  'kakteen-insel',
  'innenhof-neapel',
  'flamingos-bolivien',
  'zug-budapest',
  'auto-portugal',
  'jogger-paris',
  'schirme-italien',
  'skatepark-marokko',
  'stuehle-paris',
  'wohnung-argentinien'
];

// Alt-Texte, in der gleichen Reihenfolge wie die Bilder
let texte = [
  'Riesige Kakteen auf einer Insel im Salzsee',
  'Geparkte Autos und Roller in einem Innenhof in Neapel',
  'Flamingos in einer Lagune in Bolivien',
  'Zug an einem Bahnhof in Budapest',
  'Gelbes Cabrio an einer Strandpromenade in Portugal mit Blick aufs Meer',
  'Jogger vor einer Allee aus geschnittenen Bäumen in einem Park in Paris',
  'Bunte Sonnenschirme und Strandtücher an einem Baum neben einem Auto in Italien',
  'Bunt bemalter Skatepark am Meer in Marokko bei Sonnenuntergang',
  'Gestapelte Bistrostühle vor einer Brasserie in Paris',
  'Farbige Wellblechhäuser mit Treppen und Wäscheleinen in einem Innenhof in Argentinien'
];

// welches Bild gerade angezeigt wird (0 = erstes Bild)
let number = 0;

// zeigt das aktuelle Bild in der Mitte und links/rechts die Nachbarn
function showPicture() {
  // Nummer vom linken Bild (vor dem ersten kommt das letzte)
  let links = number - 1;
  if (links < 0) {
    links = pictures.length - 1;
  }

  // Nummer vom rechten Bild (nach dem letzten kommt das erste)
  let rechts = number + 1;
  if (rechts >= pictures.length) {
    rechts = 0;
  }

  const karussell = document.querySelector(".karussell");

  // 1. alles ausblenden
  karussell.classList.add("ausblenden");

  // 2. nach 0.3 Sekunden die Bilder austauschen und wieder einblenden
  setTimeout(() => {
    document.querySelector(".bild-links").src = 'img/galerie/' + pictures[links] + '.jpg';
    document.querySelector(".bild").src = 'img/galerie/' + pictures[number] + '.jpg';
    document.querySelector(".bild-rechts").src = 'img/galerie/' + pictures[rechts] + '.jpg';

    document.querySelector(".bild-links").alt = texte[links];
    document.querySelector(".bild").alt = texte[number];
    document.querySelector(".bild-rechts").alt = texte[rechts];

    karussell.classList.remove("ausblenden");
  }, 300);
}

function next() {
  number = number + 1;

  // nach dem letzten Bild wieder beim ersten anfangen
  if (number >= pictures.length) {
    number = 0;
  }

  showPicture();
}

function back() {
  number = number - 1;

  // vor dem ersten Bild zum letzten springen
  if (number < 0) {
    number = pictures.length - 1;
  }

  showPicture();
}
