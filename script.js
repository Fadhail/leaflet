// Initialize the map
const map = L.map('map').setView([-6.874299678060487, 107.5756997955147], 13);

// Add tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Add a marker
const marker = L.marker([-6.874299678060487, 107.5756997955147]).addTo(map)
  .bindPopup('<b>Hallo!</b><br>Ini Universitas Logistik dan Bisnis Internasional.')
  .openPopup();

// Add a circle
L.circle([-6.874299678060487, 107.5756997955147], {
  color: 'red',
  fillColor: '#f03',
  fillOpacity: 0.5,
  radius: 500
}).addTo(map).bindPopup("I'm a circle!");

// Add a polygon
L.polygon([
  [-6.873346591716668, 107.56918269089027],
  [-6.863484364074793, 107.58609880567121],
  [-6.881059063549728, 107.59324194686974]
]).addTo(map).bindPopup("I'm a polygon.");