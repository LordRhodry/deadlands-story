/* Interactive Map — Blood on the Bayou */
(function () {
  var map = L.map('map', {
    center: [32.5, -90.5],
    zoom: 7,
    minZoom: 5,
    maxZoom: 12
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // Custom marker icons
  function makeIcon(color) {
    return L.divIcon({
      className: 'map-marker',
      html: '<svg width="24" height="36" viewBox="0 0 24 36"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z" fill="' + color + '" stroke="#1a1008" stroke-width="1.5"/><circle cx="12" cy="12" r="5" fill="#1a1008" opacity="0.3"/></svg>',
      iconSize: [24, 36],
      iconAnchor: [12, 36],
      popupAnchor: [0, -30]
    });
  }

  var icons = {
    arrival: makeIcon('#c4944a'),
    combat: makeIcon('#8b1a1a'),
    supernatural: makeIcon('#2a8b2a'),
    travel: makeIcon('#6b4a2a')
  };

  function popup(title, date, excerpt, entryId) {
    var link = entryId ? '<p class="popup-link"><a href="journal.html#' + entryId + '">Read full entry &rarr;</a></p>' : '';
    return '<div class="map-popup">' +
      '<h3>' + title + '</h3>' +
      '<span class="popup-date">' + date + '</span>' +
      '<p>' + excerpt + '</p>' +
      link + '</div>';
  }

  // Markers — events across Louisiana, Mississippi, Tennessee
  var markers = [
    {
      lat: 30.05, lng: -90.95,
      type: 'arrival',
      title: 'Arrival in Perdition',
      date: 'October 29, 1876',
      excerpt: 'The posse converges on the decaying port town, finding Merriweather dead at his desk with ink still wet on his final letter.',
      entry: 'entry-arrival'
    },
    {
      lat: 30.06, lng: -90.93,
      type: 'supernatural',
      title: 'The Lantern in the Trees',
      date: 'November 1, 1876',
      excerpt: 'A pale green light drifts through the cypress groves. Those who follow lose their memories — or worse.',
      entry: 'entry-lantern'
    },
    {
      lat: 30.04, lng: -90.97,
      type: 'supernatural',
      title: 'Beneath Beaumont House',
      date: 'November 3, 1876',
      excerpt: 'The posse discovers flooded smuggling tunnels beneath the old plantation, thick with ghost rock dust and fresh bones.',
      entry: 'entry-tunnels'
    },
    {
      lat: 30.04, lng: -90.96,
      type: 'combat',
      title: 'The Battle of Beaumont House',
      date: 'November 11, 1876',
      excerpt: 'A firefight with Consortium hired guns. The plantation burns. The Scarecrow walks through shotgun blasts.',
      entry: 'entry-battle'
    },
    {
      lat: 30.05, lng: -90.94,
      type: 'combat',
      title: 'The Dead Walk',
      date: 'November 18, 1876',
      excerpt: 'An army of walking dead rises from the bayou. The posse holds the Perdition church in a desperate last stand.',
      entry: 'entry-dead-walk'
    },
    {
      lat: 30.03, lng: -90.98,
      type: 'supernatural',
      title: 'The Bell Tolls',
      date: 'November 25, 1876',
      excerpt: 'The ritual chamber beneath the bayou. The Drowned Bell rings once. The sound carries beyond the mortal world.',
      entry: 'entry-bell'
    },
    {
      lat: 31.56, lng: -91.40,
      type: 'travel',
      title: 'Natchez — Upriver',
      date: 'December 1876',
      excerpt: 'The posse boards the steamboat Cornucopia, following ghost rock shipping manifests north along the Mississippi.',
      entry: 'entry-upriver'
    },
    {
      lat: 35.15, lng: -90.05,
      type: 'arrival',
      title: 'Memphis — Madame Leveau',
      date: 'January 3, 1877',
      excerpt: 'The posse finds shelter in a boarding house that is considerably more than it appears. Leveau warns of what the bell has awakened.',
      entry: 'entry-memphis'
    },
    {
      lat: 35.15, lng: -90.03,
      type: 'supernatural',
      title: 'The Dreams Begin',
      date: 'January 10, 1877',
      excerpt: 'Dr. Kingsley dreams of the bell — not metal, but bone. The equations she remembers upon waking describe impossible geometries.',
      entry: 'entry-dreams'
    }
  ];

  markers.forEach(function (m) {
    L.marker([m.lat, m.lng], { icon: icons[m.type] })
      .bindPopup(popup(m.title, m.date, m.excerpt, m.entry))
      .addTo(map);
  });

  // Route polyline: Perdition → Natchez → Memphis
  var route = [
    [30.05, -90.95],
    [30.20, -91.00],
    [30.50, -91.15],
    [31.00, -91.30],
    [31.56, -91.40],
    [32.30, -91.20],
    [33.00, -90.80],
    [33.80, -90.40],
    [34.50, -90.15],
    [35.15, -90.05]
  ];

  L.polyline(route, {
    color: '#c4944a',
    weight: 2,
    opacity: 0.7,
    dashArray: '8, 8'
  }).addTo(map);
})();
