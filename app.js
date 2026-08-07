'use strict';

const TRIP_START = new Date('2026-08-13T04:55:00+02:00');
const TRIP_END = new Date('2026-08-20T20:30:00+02:00');
const HOME = { name: 'Le Palme Holidays · Palmadula', lat: 40.7484, lng: 8.1889 };

const categories = [
  { id: 'all', label: 'Alle', icon: 'fa-layer-group' },
  { id: 'beach', label: 'Strände', icon: 'fa-umbrella-beach' },
  { id: 'culture', label: 'Städte & Kultur', icon: 'fa-landmark' },
  { id: 'nature', label: 'Natur & Sport', icon: 'fa-person-hiking' },
  { id: 'food', label: 'Essen', icon: 'fa-utensils' },
  { id: 'favorite', label: 'Favoriten', icon: 'fa-heart' }
];

const activities = [
  {
    id: 'palmadula',
    name: 'Le Palme Holidays',
    category: 'lodging',
    categoryLabel: 'Unterkunft',
    lat: HOME.lat, lng: HOME.lng,
    drive: 'Startpunkt', duration: '7 Nächte', rating: 'Basis',
    image: 'assets/palmadula.svg',
    description: 'Euer ruhiger Ausgangspunkt zwischen Stintino, Argentiera und Alghero.',
    tips: 'Einkäufe am Anreisetag erledigen; für Ferragosto Vorräte und Restaurantreservierung früh planen.'
  },
  {
    id: 'argentiera',
    name: 'Argentiera & Porto Palmas',
    category: 'culture', categoryLabel: 'Kultur & Meer',
    lat: 40.7412, lng: 8.1490,
    drive: 'ca. 10–15 Min.', duration: '3–5 Std.', rating: '4.7',
    image: 'assets/argentiera.svg',
    description: 'Ehemaliges Bergbaudorf, dramatische Küste und kleine Buchten direkt bei Palmadula.',
    tips: 'Sehr gut für Anreise- und Ferragosto-Tag. Feste Schuhe für die Ruinen und Badeschuhe für kiesige Abschnitte.'
  },
  {
    id: 'porto-ferro',
    name: 'Porto Ferro',
    category: 'beach', categoryLabel: 'Strand',
    lat: 40.6841, lng: 8.2023,
    drive: 'ca. 20 Min.', duration: 'Halber Tag', rating: '4.8',
    image: 'assets/porto-ferro.svg',
    description: 'Weiter, wilder Sandstrand mit markanten Türmen und viel Platz.',
    tips: 'Westlage: bei starkem Mistral können Wellen und Strömung kräftig sein. Früh oder zum Sonnenuntergang besonders schön.'
  },
  {
    id: 'la-pelosa',
    name: 'La Pelosa',
    category: 'beach', categoryLabel: 'Strand · Reservierung',
    lat: 40.9663, lng: 8.2088,
    drive: 'ca. 35–45 Min.', duration: '4–7 Std.', rating: '4.9',
    image: 'assets/la-pelosa.svg',
    description: 'Berühmtes flaches, türkisfarbenes Wasser vor der Torre della Pelosa.',
    tips: 'QR-Code erforderlich. 2026: 1.500 Plätze täglich, 3,50 € pro Person; weitere Plätze öffnen zwei Tage vorher um 09:00 Uhr.',
    source: 'https://spiaggialapelosa.it/en/'
  },
  {
    id: 'stintino',
    name: 'Stintino',
    category: 'food', categoryLabel: 'Hafen & Essen',
    lat: 40.9402, lng: 8.2260,
    drive: 'ca. 30–40 Min.', duration: '2–4 Std.', rating: '4.6',
    image: 'assets/stintino.svg',
    description: 'Kleiner Hafenort für Aperitivo, Fischgerichte und einen ruhigen Abend nach dem Strand.',
    tips: 'Tisch besonders am 14.–16. August vorab reservieren.'
  },
  {
    id: 'capo-caccia',
    name: 'Capo Caccia',
    category: 'nature', categoryLabel: 'Natur & Aussicht',
    lat: 40.5631, lng: 8.1638,
    drive: 'ca. 50–60 Min.', duration: '3–6 Std.', rating: '4.9',
    image: 'assets/capo-caccia.svg',
    description: 'Spektakuläre Kalksteinklippen, Aussichtspunkte und Zugang zur Neptungrotte.',
    tips: 'Morgens starten, viel Wasser mitnehmen und die Mittagshitze vermeiden. Der Zugang zur Grotte ist wetterabhängig.'
  },
  {
    id: 'neptune',
    name: 'Neptungrotte',
    category: 'nature', categoryLabel: 'Höhle',
    lat: 40.5657, lng: 8.1571,
    drive: 'ca. 50–60 Min.', duration: '2–3 Std.', rating: '4.7',
    image: 'assets/neptune.svg',
    description: 'Große Tropfsteinhöhle am Fuß von Capo Caccia, erreichbar über die Escala del Cabirol oder per Boot.',
    tips: 'Touren starten normalerweise stündlich und nur bei passenden Wetter- und Seebedingungen. Tickets und aktuellen Zugang vorher prüfen.',
    source: 'https://grottadinettuno.it/en/orari/'
  },
  {
    id: 'mugoni',
    name: 'Mugoni',
    category: 'beach', categoryLabel: 'Strand',
    lat: 40.6164, lng: 8.2036,
    drive: 'ca. 40–50 Min.', duration: 'Halber Tag', rating: '4.6',
    image: 'assets/mugoni.svg',
    description: 'Geschützte Bucht in Porto Conte – gut zum Baden nach Capo Caccia.',
    tips: 'Bei Wind oft ruhiger als offene Weststrände. In der Hochsaison früh ankommen.'
  },
  {
    id: 'alghero',
    name: 'Alghero Altstadt',
    category: 'culture', categoryLabel: 'Stadt & Kultur',
    lat: 40.5579, lng: 8.3120,
    drive: 'ca. 35 Min.', duration: '5–8 Std.', rating: '4.8',
    image: 'assets/alghero.svg',
    description: 'Katalanisch geprägte Altstadt mit Stadtmauer, Hafen, Gassen und vielen Restaurants.',
    tips: 'Am Stadtrand parken und zu Fuß weiter. Für einen entspannten Abend früh reservieren.'
  },
  {
    id: 'lazzaretto',
    name: 'Lazzaretto & Le Bombarde',
    category: 'beach', categoryLabel: 'Strand & Schnorcheln',
    lat: 40.5800, lng: 8.2574,
    drive: 'ca. 40–45 Min.', duration: '4–6 Std.', rating: '4.7',
    image: 'assets/lazzaretto.svg',
    description: 'Zwei beliebte Buchten nahe Alghero mit klarem Wasser und felsigen Schnorchelbereichen.',
    tips: 'Parkplätze füllen sich schnell. Ideal mit einem frühen Start und anschließendem Abend in Alghero.'
  },
  {
    id: 'punta-giglio',
    name: 'Punta Giglio',
    category: 'nature', categoryLabel: 'Wandern & Natur',
    lat: 40.5759, lng: 8.2066,
    drive: 'ca. 45–50 Min.', duration: '3–5 Std.', rating: '4.8',
    image: 'assets/punta-giglio.svg',
    description: 'Küstenwanderungen, historische Stellungen und weite Blicke über Porto Conte.',
    tips: 'Nur früh morgens wandern, Sonnenschutz und mindestens 1,5 Liter Wasser pro Person einpacken.'
  },
  {
    id: 'castelsardo',
    name: 'Castelsardo',
    category: 'culture', categoryLabel: 'Stadt & Kultur',
    lat: 40.9146, lng: 8.7147,
    drive: 'ca. 65–75 Min.', duration: 'Ganzer Tag', rating: '4.7',
    image: 'assets/castelsardo.svg',
    description: 'Mittelalterlicher Ort auf einem Felsen mit Burg, engen Gassen und weitem Küstenblick.',
    tips: 'Mit Lu Bagnu oder der Roccia dell’Elefante kombinieren. Bequeme Schuhe für steile Gassen.'
  }
];

const itinerary = [
  {
    date: '2026-08-13', weekday: 'Do', day: '13', title: 'Ankommen & Durchatmen', subtitle: 'Olbia → Palmadula → Argentiera', image: 'assets/argentiera.svg', tags: ['Anreise', 'Einkauf', 'Naher Strand'], icon: 'fa-plane-arrival',
    noteTitle: 'Warum der Tag ruhig bleibt', note: 'Nach dem sehr frühen Flug und rund zwei Stunden Fahrt ist ein nahes Ziel besser als ein volles Alghero-Programm. Check-in-Zeit direkt mit der Unterkunft abstimmen.',
    stops: [
      { time: '04:55', title: 'Abflug Frankfurt', text: 'Condor FRA → OLB. Für Gepäckaufgabe und Sicherheitskontrolle sehr früh am Flughafen sein.', icon: 'fa-plane-departure' },
      { time: '06:40', title: 'Landung in Olbia', text: 'Gepäck abholen und Mietwagen übernehmen. Schäden fotografieren und Tankregel prüfen.', icon: 'fa-plane-arrival', activity: 'palmadula' },
      { time: '08:00', title: 'Frühstück & Fahrt nach Westen', text: 'Ohne Zeitdruck Richtung Palmadula. Reine Fahrzeit grob etwas über zwei Stunden, Ferienverkehr einplanen.', icon: 'fa-mug-hot' },
      { time: '11:00', title: 'Einkaufen', text: 'Wasser, Frühstück, Snacks, Sonnenschutz und Ferragosto-Vorräte besorgen.', icon: 'fa-basket-shopping' },
      { time: '13:00', title: 'Check-in & Pause', text: 'Le Palme Holidays beziehen, auspacken und kurz erholen.', icon: 'fa-house', activity: 'palmadula' },
      { time: '16:30', title: 'Argentiera & Porto Palmas', text: 'Erster Sprung ins Meer, kurzer Rundgang durch das ehemalige Bergbaudorf und Sonnenuntergang.', icon: 'fa-water', activity: 'argentiera' }
    ]
  },
  {
    date: '2026-08-14', weekday: 'Fr', day: '14', title: 'Türkis & Hafenabend', subtitle: 'La Pelosa oder entspannte Alternative', image: 'assets/la-pelosa.svg', tags: ['Strand', 'Stintino', 'Reservierung'], icon: 'fa-umbrella-beach',
    noteTitle: 'Plan B ohne Stress', note: 'La Pelosa nur mit bestätigtem QR-Code anfahren. Falls keine Plätze verfügbar sind: Ezzi Mannu oder Le Saline wählen und abends trotzdem nach Stintino.',
    stops: [
      { time: '07:15', title: 'Frühstück & Abfahrt', text: 'Badesachen, Wasser, Matte für La Pelosa und QR-Code einpacken.', icon: 'fa-sun' },
      { time: '08:00', title: 'La Pelosa', text: 'Früh ankommen, Parkplatz suchen und die ruhigen Morgenstunden nutzen.', icon: 'fa-umbrella-beach', activity: 'la-pelosa' },
      { time: '13:00', title: 'Mittagspause', text: 'Leicht essen, Schatten suchen und die stärkste Sonne vermeiden.', icon: 'fa-bowl-food' },
      { time: '16:30', title: 'Stintino entdecken', text: 'Hafenrunde, Gelato oder Aperitivo.', icon: 'fa-anchor', activity: 'stintino' },
      { time: '19:30', title: 'Abendessen am Hafen', text: 'Fisch, Pasta oder Pizza – am Vorabend reservieren.', icon: 'fa-utensils', activity: 'stintino' }
    ]
  },
  {
    date: '2026-08-15', weekday: 'Sa', day: '15', title: 'Ferragosto ohne Hektik', subtitle: 'Nah an Palmadula, früh am Meer, abends Alghero optional', image: 'assets/porto-ferro.svg', tags: ['Ferragosto', 'Früh starten', 'Reservieren'], icon: 'fa-sun', holiday: true,
    noteTitle: 'Mariä Himmelfahrt / Ferragosto', note: 'Der 15. August ist einer der wichtigsten Ferientage Italiens. Strände und Straßen sind besonders voll. Vorräte spätestens am Freitag kaufen und Restaurant oder Abendprogramm fest buchen.',
    stops: [
      { time: '07:00', title: 'Früh zum Strand', text: 'Porto Palmas oder Argentiera – nah, flexibel und ohne lange Ferienverkehrsfahrt.', icon: 'fa-person-swimming', activity: 'argentiera' },
      { time: '12:30', title: 'Mittag im Apartment', text: 'Siesta, kaltes Mittagessen oder gemeinsames Kochen. Die größte Hitze aussitzen.', icon: 'fa-house' },
      { time: '16:30', title: 'Porto Ferro zum späten Baden', text: 'Nur bei passenden Wellen und Windbedingungen. Alternativ zurück nach Argentiera.', icon: 'fa-water', activity: 'porto-ferro' },
      { time: '19:30', title: 'Reservierter Abend', text: 'Entweder in der Nähe essen oder früh nach Alghero fahren und parken. Veranstaltungskalender am selben Tag prüfen.', icon: 'fa-music', activity: 'alghero' }
    ]
  },
  {
    date: '2026-08-16', weekday: 'So', day: '16', title: 'Klippen & Höhlen', subtitle: 'Capo Caccia, Neptungrotte und Mugoni', image: 'assets/capo-caccia.svg', tags: ['Natur', 'Treppen', 'Baden'], icon: 'fa-mountain-sun',
    noteTitle: 'Wetter entscheidet', note: 'Die Neptungrotte kann bei ungünstigen Wetter- oder Seebedingungen geschlossen sein. Vor der Abfahrt den offiziellen Status prüfen. Bei Hitze lieber früh die Grotte und später Strand.',
    stops: [
      { time: '07:15', title: 'Abfahrt nach Capo Caccia', text: 'Wasser, feste Schuhe, Sonnenhut und Badesachen mitnehmen.', icon: 'fa-car' },
      { time: '09:00', title: 'Neptungrotte', text: 'Frühe Führung anpeilen. Alternativ Boot ab Alghero – abhängig von See und Fahrplan.', icon: 'fa-archway', activity: 'neptune' },
      { time: '11:30', title: 'Aussicht Capo Caccia', text: 'Kurzer Rundgang an den Aussichtspunkten, dann Mittagspause.', icon: 'fa-binoculars', activity: 'capo-caccia' },
      { time: '14:30', title: 'Baden in Mugoni', text: 'Geschützte Bucht als entspannter Ausklang.', icon: 'fa-person-swimming', activity: 'mugoni' },
      { time: '19:30', title: 'Abendessen im Apartment', text: 'Nach dem langen Naturtag entspannt selbst kochen.', icon: 'fa-kitchen-set' }
    ]
  },
  {
    date: '2026-08-17', weekday: 'Mo', day: '17', title: 'Alghero intensiv', subtitle: 'Altstadt, Essen und Abendstimmung', image: 'assets/alghero.svg', tags: ['Stadt', 'Kultur', 'Food'], icon: 'fa-city',
    noteTitle: 'Parken und zu Fuß weiter', note: 'Nicht in die engsten Altstadtgassen fahren. Einen Parkplatz außerhalb der historischen Zone suchen und den Tag zu Fuß gestalten.',
    stops: [
      { time: '09:30', title: 'Altstadt & Stadtmauer', text: 'Gassen, Bastionen, Kathedrale und Hafen in ruhigem Tempo entdecken.', icon: 'fa-landmark', activity: 'alghero' },
      { time: '12:30', title: 'Sardisches Mittagessen', text: 'Malloreddus, Fregola, Fisch oder eine leichte Focaccia – je nach Hitze.', icon: 'fa-utensils', activity: 'alghero' },
      { time: '15:00', title: 'Siesta oder Maria Pia', text: 'Pause im Schatten oder kurzer Strandbesuch nördlich der Stadt.', icon: 'fa-tree' },
      { time: '18:00', title: 'Aperitivo & Sonnenuntergang', text: 'Zurück auf die Bastionen und anschließend reserviertes Abendessen.', icon: 'fa-wine-glass', activity: 'alghero' }
    ]
  },
  {
    date: '2026-08-18', weekday: 'Di', day: '18', title: 'Castelsardo & Nordküste', subtitle: 'Mittelalterliche Gassen und Lu Bagnu', image: 'assets/castelsardo.svg', tags: ['Tagesausflug', 'Burg', 'Küste'], icon: 'fa-chess-rook',
    noteTitle: 'Etwas längere Fahrt', note: 'Dieser Tag bündelt die längste reine Ausflugsfahrt. Früh losfahren, bequeme Schuhe tragen und die steilen Gassen nicht in der größten Mittagshitze angehen.',
    stops: [
      { time: '08:00', title: 'Abfahrt nach Castelsardo', text: 'Entlang der Nordküste; unterwegs kurze Kaffeepause möglich.', icon: 'fa-car' },
      { time: '09:30', title: 'Altstadt & Burg', text: 'Historisches Zentrum, Aussicht und kleine Handwerksläden.', icon: 'fa-chess-rook', activity: 'castelsardo' },
      { time: '12:30', title: 'Mittagessen', text: 'Fisch oder Pasta mit Blick auf die Küste; vorher reservieren.', icon: 'fa-utensils', activity: 'castelsardo' },
      { time: '15:00', title: 'Lu Bagnu oder Roccia dell’Elefante', text: 'Je nach Hitze: Baden oder kurzer Fotostopp an der Felsformation.', icon: 'fa-camera' },
      { time: '18:00', title: 'Rückfahrt', text: 'Ohne späten Zeitdruck zurück nach Palmadula.', icon: 'fa-road' }
    ]
  },
  {
    date: '2026-08-19', weekday: 'Mi', day: '19', title: 'Aktiv & flexibel', subtitle: 'Punta Giglio, Schnorcheln und Lieblingsort', image: 'assets/punta-giglio.svg', tags: ['Wandern', 'Schnorcheln', 'Flexibel'], icon: 'fa-person-hiking',
    noteTitle: 'Euer Puffertag', note: 'Je nach Wind, Müdigkeit und bisherigen Favoriten könnt ihr den Sportteil kürzen und euren Lieblingsstrand wiederholen. Wanderung nur früh und mit ausreichend Wasser.',
    stops: [
      { time: '07:00', title: 'Punta Giglio', text: 'Frühe Küstenwanderung vor der Hitze. Route und Zugang vor Ort prüfen.', icon: 'fa-person-hiking', activity: 'punta-giglio' },
      { time: '11:30', title: 'Lazzaretto oder Le Bombarde', text: 'Abkühlen, schnorcheln und lange Mittagspause.', icon: 'fa-mask-face', activity: 'lazzaretto' },
      { time: '16:30', title: 'Freie Wahl', text: 'Lieblingsort wiederholen, SUP/Kajak buchen oder einfach am Apartment entspannen.', icon: 'fa-heart' },
      { time: '20:00', title: 'Abschiedsessen', text: 'Ein besonderer letzter Abend – Tisch rechtzeitig reservieren.', icon: 'fa-champagne-glasses', activity: 'alghero' }
    ]
  },
  {
    date: '2026-08-20', weekday: 'Do', day: '20', title: 'Ruhiger Abschied', subtitle: 'Palmadula → Olbia → Frankfurt', image: 'assets/palmadula.svg', tags: ['Abreise', 'Puffer', 'Mietwagen'], icon: 'fa-plane-departure',
    noteTitle: 'Großer Zeitpuffer', note: 'Zwischen Palmadula und Olbia liegen rund 135 Kilometer. In der Hochsaison lieber großzügig planen, unterwegs tanken und den Mietwagen mit dokumentiertem Tankstand zurückgeben.',
    stops: [
      { time: '08:30', title: 'Frühstück & Packen', text: 'Kühlschrank leeren, Gepäck wiegen und Apartment prüfen.', icon: 'fa-suitcase-rolling' },
      { time: '10:00', title: 'Check-out', text: 'Schlüsselübergabe nach Vorgabe der Unterkunft.', icon: 'fa-key' },
      { time: '11:00', title: 'Kurzer Abschied am Meer', text: 'Nur ein naher Aussichtspunkt oder Kaffee – kein weiter Strandtag.', icon: 'fa-mug-saucer', activity: 'argentiera' },
      { time: '12:00', title: 'Abfahrt nach Olbia', text: 'Mit Reserve für Ferienverkehr, Pause, Tanken und Mietwagenrückgabe.', icon: 'fa-car' },
      { time: '15:30', title: 'Mietwagen zurückgeben', text: 'Schäden und Tankstand fotografieren, danach Gepäckaufgabe.', icon: 'fa-car-side' },
      { time: '18:30', title: 'Rückflug nach Frankfurt', text: 'Lufthansa OLB → FRA, geplante Ankunft 20:30 Uhr.', icon: 'fa-plane-departure' }
    ]
  }
];

const checklistItems = [
  'Ausweise und Führerschein',
  'Flugtickets und Buchungsnummern offline gespeichert',
  'Mietwagen-Voucher und Kreditkarte des Hauptfahrers',
  'Unterkunftsadresse und Telefonnummer',
  'La-Pelosa-Reservierung / QR-Code',
  'Restaurant für Ferragosto reserviert',
  'Badeschuhe, Schnorchel und Strandmatte',
  'Sonnencreme, Kopfbedeckung und Trinkflaschen',
  'Reiseapotheke und persönliche Medikamente',
  'Ladekabel, Powerbank und Auto-Halterung',
  'Offline-Karten in Apple/Google Maps geladen',
  'Zwei Aufgabegepäckstücke sinnvoll auf drei Personen verteilt'
];

const storage = {
  get(key, fallback = null) {
    try { return window.localStorage.getItem(key) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* Private/blocked storage: app remains usable. */ }
  },
  remove(key) {
    try { window.localStorage.removeItem(key); } catch { /* Ignore blocked storage. */ }
  }
};

function parseStoredJson(key, fallback) {
  try { return JSON.parse(storage.get(key, JSON.stringify(fallback))); } catch { return fallback; }
}

let currentDayIndex = 0;
let currentCategory = 'all';
let map;
let markerGroup;
let deferredInstallPrompt;
let toastTimer;
const favorites = new Set(parseStoredJson('sardinienFavorites', []));
const checklistState = parseStoredJson('sardinienChecklist', {});

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function navigateTo(target) {
  $$('.view').forEach(view => view.classList.toggle('active', view.id === target));
  $$('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.target === target));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (target === 'map') {
    // Leaflet must measure the map only after the previously hidden view is visible.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        initMap();
        map?.invalidateSize({ pan: false });
      });
    });
    // Recalculate once more after the view transition has finished.
    setTimeout(() => map?.invalidateSize({ pan: false }), 360);
  }
}

function setupNavigation() {
  $$('.nav-item, .nav-jump').forEach(button => {
    button.addEventListener('click', () => navigateTo(button.dataset.target));
  });
}

function updateCountdown() {
  const now = new Date();
  const output = $('#countdownValue');
  if (now < TRIP_START) {
    const diff = TRIP_START - now;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    output.textContent = `${days} Tage · ${hours} Stunden`;
  } else if (now <= TRIP_END) {
    const tripDay = Math.min(8, Math.max(1, Math.floor((now - new Date('2026-08-13T00:00:00+02:00')) / 86400000) + 1));
    output.textContent = `Urlaubstag ${tripDay} von 8`;
  } else {
    output.textContent = 'Die Reise ist abgeschlossen';
  }
}

function renderHomePreview() {
  $('#homeDayPreview').innerHTML = itinerary.map((day, index) => `
    <article class="preview-card" data-day-index="${index}">
      <div class="preview-top">
        <div><span class="date-chip">${day.weekday}, ${day.day}.08.</span><h3>${day.title}</h3></div>
        <span class="preview-icon"><i class="fa-solid ${day.icon}"></i></span>
      </div>
      <p>${day.subtitle}</p>
    </article>
  `).join('');
  $$('.preview-card').forEach(card => card.addEventListener('click', () => {
    currentDayIndex = Number(card.dataset.dayIndex);
    renderDay();
    navigateTo('plan');
  }));
}

function renderDayTabs() {
  $('#dayTabs').innerHTML = itinerary.map((day, index) => `
    <button class="day-tab ${index === currentDayIndex ? 'active' : ''} ${day.holiday ? 'holiday' : ''}" type="button" role="tab" aria-selected="${index === currentDayIndex}" data-index="${index}">
      <span>${day.weekday}</span><strong>${day.day}</strong>
    </button>
  `).join('');
  $$('.day-tab').forEach(button => button.addEventListener('click', () => {
    currentDayIndex = Number(button.dataset.index);
    renderDay();
  }));
}

function mapsLink(activity) {
  return `https://maps.apple.com/?daddr=${activity.lat},${activity.lng}&dirflg=d`;
}

function renderDay() {
  renderDayTabs();
  const day = itinerary[currentDayIndex];
  $('#dayHero').style.backgroundImage = `url('${day.image}')`;
  $('#dayHero').innerHTML = `
    <div class="day-hero-content">
      <span class="small-label" style="color:rgba(255,255,255,.74)">${day.weekday}, ${day.day}. August 2026</span>
      <h3>${day.title}</h3>
      <p>${day.subtitle}</p>
      <div class="day-badges">${day.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    </div>
  `;
  $('#timeline').innerHTML = day.stops.map(stop => {
    const activity = activities.find(item => item.id === stop.activity);
    return `
      <article class="timeline-item">
        <div class="timeline-icon"><i class="fa-solid ${stop.icon}"></i></div>
        <div class="timeline-card">
          <time>${stop.time} Uhr</time>
          <h3>${stop.title}</h3>
          <p>${stop.text}</p>
          ${activity ? `<div class="timeline-actions">
            <a class="mini-button" href="${mapsLink(activity)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i> Route</a>
            <button class="mini-button show-on-map" data-activity="${activity.id}" type="button"><i class="fa-solid fa-map-pin"></i> Karte</button>
          </div>` : ''}
        </div>
      </article>
    `;
  }).join('');
  $('#dayNote').innerHTML = `<h3><i class="fa-solid fa-circle-info"></i> ${day.noteTitle}</h3><p>${day.note}</p>`;
  $$('.show-on-map').forEach(button => button.addEventListener('click', () => openActivityOnMap(button.dataset.activity)));
}

function renderFilters() {
  $('#categoryFilters').innerHTML = categories.map(category => `
    <button class="filter-button ${category.id === currentCategory ? 'active' : ''}" data-category="${category.id}" type="button">
      <i class="fa-solid ${category.icon}"></i> ${category.label}
    </button>
  `).join('');
  $$('.filter-button').forEach(button => button.addEventListener('click', () => {
    currentCategory = button.dataset.category;
    renderFilters();
    renderActivities();
  }));
}

function activityMatches(activity, query) {
  const categoryMatch = currentCategory === 'all' ||
    (currentCategory === 'favorite' && favorites.has(activity.id)) ||
    activity.category === currentCategory ||
    (currentCategory === 'culture' && activity.id === 'argentiera');
  const haystack = `${activity.name} ${activity.categoryLabel} ${activity.description} ${activity.tips}`.toLowerCase();
  return categoryMatch && haystack.includes(query.toLowerCase());
}

function renderActivities() {
  const query = $('#activitySearch').value.trim();
  const filtered = activities.filter(activity => activity.category !== 'lodging' && activityMatches(activity, query));
  $('#activityGrid').innerHTML = filtered.map(activity => `
    <article class="activity-card">
      <div class="activity-image-wrap">
        <img src="${activity.image}" alt="Illustration von ${activity.name}" loading="lazy">
        <span class="category-tag">${activity.categoryLabel}</span>
        <button class="favorite-button ${favorites.has(activity.id) ? 'active' : ''}" data-favorite="${activity.id}" type="button" aria-label="${activity.name} favorisieren">
          <i class="fa-${favorites.has(activity.id) ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>
      <div class="activity-content">
        <h3>${activity.name}</h3>
        <div class="activity-meta">
          <span><i class="fa-solid fa-car"></i> ${activity.drive}</span>
          <span><i class="fa-regular fa-clock"></i> ${activity.duration}</span>
          <span><i class="fa-solid fa-star"></i> ${activity.rating}</span>
        </div>
        <p>${activity.description}</p>
        <div class="activity-actions">
          <a class="route" href="${mapsLink(activity)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i> Route</a>
          <button class="details" data-map-activity="${activity.id}" type="button"><i class="fa-solid fa-map-location-dot"></i> Karte</button>
        </div>
      </div>
    </article>
  `).join('');
  $('#emptyActivities').classList.toggle('hidden', filtered.length > 0);
  $$('[data-favorite]').forEach(button => button.addEventListener('click', () => toggleFavorite(button.dataset.favorite)));
  $$('[data-map-activity]').forEach(button => button.addEventListener('click', () => openActivityOnMap(button.dataset.mapActivity)));
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
    showToast('Aus Favoriten entfernt');
  } else {
    favorites.add(id);
    showToast('Zu Favoriten hinzugefügt');
  }
  storage.set('sardinienFavorites', JSON.stringify([...favorites]));
  updateFavoriteCount();
  renderActivities();
}

function updateFavoriteCount() {
  const count = favorites.size;
  $('#favoriteCount').textContent = `${count} ${count === 1 ? 'Favorit' : 'Favoriten'}`;
}

function getMarkerIcon(activity) {
  const type = activity.category === 'lodging' ? 'lodging' : activity.category;
  const iconMap = { lodging: 'fa-house', beach: 'fa-umbrella-beach', culture: 'fa-landmark', nature: 'fa-person-hiking', food: 'fa-utensils' };
  const classType = type === 'food' ? 'culture' : type;
  return L.divIcon({
    className: `custom-marker ${classType}`,
    html: `<i class="fa-solid ${iconMap[type] || 'fa-location-dot'}"></i>`,
    iconSize: [36, 36], iconAnchor: [18, 18], popupAnchor: [0, -19]
  });
}

function initMap() {
  if (map || typeof L === 'undefined') return;
  map = L.map('leafletMap', { zoomControl: false }).setView([40.75, 8.28], 9);
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap-Mitwirkende'
  }).addTo(map);
  markerGroup = L.layerGroup().addTo(map);
  activities.forEach(activity => {
    const marker = L.marker([activity.lat, activity.lng], { icon: getMarkerIcon(activity) }).addTo(markerGroup);
    marker.bindPopup(`<div class="popup-card"><strong>${activity.name}</strong><span>${activity.drive} ab Palmadula</span><a href="${mapsLink(activity)}" target="_blank" rel="noopener">Route in Apple Karten →</a></div>`);
    marker.activityId = activity.id;
  });
  renderNearbyList();
  $('#locateButton').addEventListener('click', locateUser);
  window.addEventListener('online', updateOnlineState);
  window.addEventListener('offline', updateOnlineState);
  updateOnlineState();
  // Keep the tile grid aligned after viewport/orientation changes.
  window.addEventListener('resize', () => map?.invalidateSize({ pan: false }));
  window.addEventListener('orientationchange', () => setTimeout(() => map?.invalidateSize({ pan: false }), 250));
}

function openActivityOnMap(id) {
  navigateTo('map');
  setTimeout(() => {
    initMap();
    const activity = activities.find(item => item.id === id);
    const marker = markerGroup?.getLayers().find(layer => layer.activityId === id);
    if (activity && marker) {
      map.setView([activity.lat, activity.lng], 12, { animate: true });
      marker.openPopup();
    }
  }, 180);
}

function renderNearbyList() {
  const ordered = activities.filter(a => a.category !== 'lodging').slice(0, 6);
  $('#nearbyList').innerHTML = ordered.map(activity => `
    <article class="nearby-card">
      <img src="${activity.image}" alt="" loading="lazy">
      <div><strong>${activity.name}</strong><small>${activity.drive} · ${activity.categoryLabel}</small></div>
      <a href="${mapsLink(activity)}" target="_blank" rel="noopener" aria-label="Route zu ${activity.name}"><i class="fa-solid fa-diamond-turn-right"></i></a>
    </article>
  `).join('');
}

function locateUser() {
  if (!navigator.geolocation) {
    showToast('Standortfunktion wird nicht unterstützt');
    return;
  }
  $('#locateButton').innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Suche …';
  navigator.geolocation.getCurrentPosition(position => {
    const { latitude, longitude } = position.coords;
    L.circleMarker([latitude, longitude], { radius: 9, color: '#fff', weight: 3, fillColor: '#0b6f78', fillOpacity: 1 }).addTo(map).bindPopup('Euer Standort').openPopup();
    map.setView([latitude, longitude], 12);
    $('#locateButton').innerHTML = '<i class="fa-solid fa-location-dot"></i> Gefunden';
  }, () => {
    $('#locateButton').innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Mein Standort';
    showToast('Standort konnte nicht ermittelt werden');
  }, { enableHighAccuracy: true, timeout: 10000 });
}

function updateOnlineState() {
  $('#mapOfflineNotice').classList.toggle('hidden', navigator.onLine);
}

function renderChecklist() {
  $('#checklist').innerHTML = checklistItems.map((item, index) => `
    <label class="check-item">
      <input type="checkbox" data-check="${index}" ${checklistState[index] ? 'checked' : ''}>
      <span class="checkmark"><i class="fa-solid fa-check"></i></span>
      <span>${item}</span>
    </label>
  `).join('');
  $$('[data-check]').forEach(input => input.addEventListener('change', () => {
    checklistState[input.dataset.check] = input.checked;
    storage.set('sardinienChecklist', JSON.stringify(checklistState));
  }));
}

function setupChecklistReset() {
  $('#resetChecklist').addEventListener('click', () => {
    Object.keys(checklistState).forEach(key => delete checklistState[key]);
    storage.remove('sardinienChecklist');
    renderChecklist();
    showToast('Checkliste zurückgesetzt');
  });
}

function weatherIcon(code) {
  if ([0].includes(code)) return 'fa-sun';
  if ([1,2].includes(code)) return 'fa-cloud-sun';
  if ([3].includes(code)) return 'fa-cloud';
  if ([45,48].includes(code)) return 'fa-smog';
  if ([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code)) return 'fa-cloud-rain';
  if ([71,73,75,77,85,86].includes(code)) return 'fa-snowflake';
  if ([95,96,99].includes(code)) return 'fa-cloud-bolt';
  return 'fa-cloud-sun';
}

async function loadWeather() {
  const panel = $('#weatherPanel');
  panel.innerHTML = '<div class="weather-skeleton"></div><div class="weather-skeleton"></div><div class="weather-skeleton"></div>';
  try {
    const endpoint = `https://api.open-meteo.com/v1/forecast?latitude=${HOME.lat}&longitude=${HOME.lng}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FRome&forecast_days=8`;
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error('Wetterdienst nicht erreichbar');
    const data = await response.json();
    const days = data.daily.time.map((date, index) => ({
      date,
      code: data.daily.weather_code[index],
      max: Math.round(data.daily.temperature_2m_max[index]),
      min: Math.round(data.daily.temperature_2m_min[index]),
      rain: data.daily.precipitation_probability_max[index],
      wind: Math.round(data.daily.wind_speed_10m_max[index])
    }));
    const tripDays = days.filter(day => day.date >= '2026-08-13' && day.date <= '2026-08-20');
    const displayDays = (tripDays.length ? tripDays : days).slice(0, window.innerWidth >= 720 ? 5 : 3);
    panel.innerHTML = displayDays.map(day => {
      const date = new Date(`${day.date}T12:00:00`);
      const label = date.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
      return `<article class="weather-card"><small>${label}</small><i class="fa-solid ${weatherIcon(day.code)}"></i><strong>${day.max}° / ${day.min}°</strong><small>${day.rain}% Regen · ${day.wind} km/h</small></article>`;
    }).join('');
    $('#weatherNote').textContent = tripDays.length ? 'Die angezeigte Prognose deckt eure Reisetage ab. Für Strand- und Höhlentage am Morgen erneut prüfen.' : 'Aktuelle Vorschau für Palmadula. Eure Reisetage erscheinen automatisch, sobald sie innerhalb des Prognosezeitraums liegen.';
  } catch (error) {
    panel.innerHTML = `<article class="day-note"><h3>Wetter gerade nicht verfügbar</h3><p>Die App bleibt nutzbar. Bei Internetverbindung später erneut aktualisieren.</p></article>`;
  }
}

function setupTheme() {
  const saved = storage.get('sardinienTheme');
  if (saved) document.documentElement.dataset.theme = saved;
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark';
  updateThemeIcon();
  $('#themeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    storage.set('sardinienTheme', next);
    updateThemeIcon();
  });
}

function updateThemeIcon() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('#themeToggle').innerHTML = `<i class="fa-solid ${dark ? 'fa-sun' : 'fa-moon'}"></i>`;
}

function setupInstall() {
  const modal = $('#installModal');
  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  $$('.install-trigger').forEach(button => button.addEventListener('click', openModal));
  $$('[data-close-modal]').forEach(element => element.addEventListener('click', closeModal));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    $('#nativeInstallButton').classList.remove('hidden');
  });
  $('#nativeInstallButton').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === 'accepted') closeModal();
    deferredInstallPrompt = null;
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
}

function init() {
  setupTheme();
  setupNavigation();
  setupInstall();
  updateCountdown();
  setInterval(updateCountdown, 60000);
  renderHomePreview();
  renderDay();
  renderFilters();
  renderActivities();
  renderChecklist();
  setupChecklistReset();
  updateFavoriteCount();
  $('#activitySearch').addEventListener('input', renderActivities);
  $('#refreshWeather').addEventListener('click', loadWeather);
  loadWeather();
  registerServiceWorker();
}

document.addEventListener('DOMContentLoaded', init);
