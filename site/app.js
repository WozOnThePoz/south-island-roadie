const AUD = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });
const STORAGE_KEY = "south-island-roadie-2026-v4";
const NZD_TO_AUD = 0.83;

const DEFAULT_STATE = {
  selectedStop: 0,
  buffer: 10,
  stops: [
    {
      id: "queenstown-arrival", name: "Queenstown", shortDate: "SAT 24 OCT", date: "24 Oct 2026", nights: 0,
      coord: [168.6626, -45.0312], subtitle: "Touch down, collect the fourbie and hit the road.",
      drive: "Arrival day", stay: "Pick up the 4WD", stayNote: "Land, load up and grab food before the two-hour run south.",
      activity: "Skyline Gondola + Luge", activityNote: "Keep it flexible if the Auckland connection runs late.", cost: 330, status: "planned"
    },
    {
      id: "te-anau", name: "Te Anau", shortDate: "24—26 OCT", date: "24–26 Oct 2026", nights: 2,
      coord: [167.7180, -45.4145], subtitle: "Camp lakeside and use it as the Milford launch pad.",
      drive: "171 km · about 2 hr", stay: "Te Anau caravan park", stayNote: "Two nights. Powered site, hot showers and a proper camp kitchen.",
      activity: "Glowworms + lakefront sunset", activityNote: "Easy first evening before the early Milford start.", cost: 260, status: "planned"
    },
    {
      id: "milford", name: "Milford Sound", shortDate: "SUN 25 OCT", date: "25 Oct 2026", nights: 0,
      coord: [167.9256, -44.6716], subtitle: "The must-do day: waterfalls, fiord walls and a boat cruise.",
      drive: "240 km return · allow 6 hr", stay: "Return to Te Anau", stayNote: "Leave early and allow time for Mirror Lakes, Eglinton Valley and Homer Tunnel.",
      activity: "Milford Sound cruise", activityNote: "From about A$140 each converted from current NZD pricing; book the weather-friendly cancellation option.", cost: 560, status: "considering"
    },
    {
      id: "wanaka", name: "Wānaka", shortDate: "MON 26 OCT", date: "26–27 Oct 2026", nights: 1,
      coord: [169.1360, -44.6940], subtitle: "First good house: mountain view, private spa, town nearby.",
      drive: "278 km · about 3 hr 35", stay: "Small view house + spa", stayNote: "Prioritise three beds, private hot tub and a short walk or taxi into town.",
      activity: "Diamond Lake / Rocky Mountain", activityNote: "Roys Peak is normally closed for lambing, so this is the scenic replacement.", cost: 450, status: "considering"
    },
    {
      id: "aoraki", name: "Aoraki / Mt Cook", shortDate: "TUE 27 OCT", date: "27 Oct 2026", nights: 0,
      coord: [170.0960, -44.0047], subtitle: "Big alpine day en route to the dark-sky country.",
      drive: "206 km · about 2 hr 30", stay: "Continue to Lake Tekapo", stayNote: "Check the DOC track status the night before and use Kea Point as the weather backup.",
      activity: "Hooker Valley Track", activityNote: "Free. Allow roughly three hours plus Lake Pūkaki photo stops.", cost: 0, status: "planned"
    },
    {
      id: "tekapo", name: "Lake Tekapo", shortDate: "27—29 OCT", date: "27–29 Oct 2026", nights: 2,
      coord: [170.4771, -44.0046], subtitle: "A view-and-spa house, then stars when the sky goes black.",
      drive: "104 km · about 1 hr 15", stay: "Dark-sky house + hot tub", stayNote: "Two nights gives the stargazing plan a second chance if cloud rolls in.",
      activity: "Mount John stargazing", activityNote: "Reserve one clear evening; keep the second as the weather fallback.", cost: 1050, status: "considering"
    },
    {
      id: "queenstown-finale", name: "Queenstown", shortDate: "29 OCT—1 NOV", date: "29 Oct–1 Nov 2026", nights: 3,
      coord: [168.6626, -45.0312], subtitle: "Park the car. Good house, lake views and three proper nights out.",
      drive: "256 km · about 3 hr", stay: "Central view house + spa", stayNote: "Walkable to the bars, at least three beds, parking and a private hot tub.",
      activity: "Shotover Jet + nightlife", activityNote: "One big adrenaline spend, then waterfront bars without needing a driver.", cost: 2050, status: "considering"
    }
  ],
  stays: [
    { id: "stay-te-anau", place: "Te Anau", type: "CARAVAN PARK · 2 NIGHTS", name: "Lakefront base", note: "Hot showers, camp kitchen and space for the fourbie. Keep this practical.", tags: ["Powered site", "Lake walk", "Milford base"], price: 260, picked: true, colour: "#2e7180", url: "https://www.google.com/search?q=Te+Anau+holiday+park+powered+site" },
    { id: "stay-wanaka", place: "Wānaka", type: "AIRBNB-STYLE · 1 NIGHT", name: "Spa with a mountain view", note: "Small is fine. The non-negotiables are a private spa, three beds and a good outlook.", tags: ["Private spa", "3 beds", "Near town"], price: 450, picked: true, colour: "#ec6e1c", url: "https://www.airbnb.com.au/s/Wanaka--New-Zealand/homes" },
    { id: "stay-tekapo", place: "Lake Tekapo", type: "AIRBNB-STYLE · 2 NIGHTS", name: "Dark-sky hideout", note: "Deck, hot tub and lake or mountain sightline. Two nights protects the stargazing plan.", tags: ["Hot tub", "Dark sky", "Lake view"], price: 1050, picked: true, colour: "#82906b", url: "https://www.airbnb.com.au/s/Lake-Tekapo--New-Zealand/homes" },
    { id: "stay-queenstown", place: "Queenstown", type: "AIRBNB-STYLE · 3 NIGHTS", name: "Views, spa, walk to bars", note: "This is the splurge. Avoid relying on a car after drinks; central or easy downhill walk wins.", tags: ["Private spa", "Lake view", "Nightlife"], price: 2050, picked: true, colour: "#102f38", url: "https://www.airbnb.com.au/s/Queenstown--New-Zealand/homes" }
  ],
  activities: [
    { id: "milford-cruise", stop: "Milford Sound", name: "Milford Sound cruise", note: "The one activity nobody should cut.", price: 560, source: "RealNZ", url: "https://www.realnz.com/en/experiences/day-cruises/milford-sound-day-cruises/", votes: [true, true, true, true] },
    { id: "shotover", stop: "Queenstown", name: "Shotover Jet", note: "The big adrenaline pick for the group.", price: 560, source: "Official site", url: "https://www.shotoverjet.com/", votes: [true, true, false, true] },
    { id: "skyline", stop: "Queenstown", name: "Skyline + 3 Luge rides", note: "Current package is NZ$99 each; shown in AUD for four.", price: Math.round(99 * NZD_TO_AUD * 4), source: "Skyline", url: "https://queenstown.skyline.co.nz/things-to-do/queenstown-luge/pricing-and-packages/", votes: [true, false, true, true] },
    { id: "stargazing", stop: "Lake Tekapo", name: "Mount John stargazing", note: "Weather dependent. Keep a second evening free.", price: 620, source: "Dark Sky Project", url: "https://www.darkskyproject.co.nz/experiences/the-summit-experience/", votes: [true, true, true, false] },
    { id: "rocky-mountain", stop: "Wānaka", name: "Diamond Lake / Rocky Mountain", note: "Best free walk while Roys Peak is closed.", price: 0, source: "DOC", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/wanaka-area/things-to-do/diamond-lake-conservation-area/", votes: [true, true, true, true] },
    { id: "hooker", stop: "Aoraki", name: "Hooker Valley Track", note: "Check the bridge and track status before driving in.", price: 0, source: "DOC", url: "https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/hooker-valley-track/", votes: [true, true, true, true] }
  ],
  budget: [
    { id: "fourbie", label: "Orange 4WD hire · 8 days", amount: 1750, included: true },
    { id: "fuel", label: "Fuel · about 1,220 km", amount: 520, included: true },
    { id: "camp", label: "Te Anau caravan park · 2 nights", amount: 260, included: true },
    { id: "wanaka-house", label: "Wānaka spa house · 1 night", amount: 450, included: true },
    { id: "tekapo-house", label: "Tekapo spa house · 2 nights", amount: 1050, included: true },
    { id: "queenstown-house", label: "Queenstown house · 3 nights", amount: 2050, included: true },
    { id: "milford-budget", label: "Milford cruise · 4 adults", amount: 560, included: true },
    { id: "shotover-budget", label: "Shotover Jet · 4 adults", amount: 560, included: true },
    { id: "skyline-budget", label: "Skyline + Luge · 4 adults", amount: Math.round(99 * NZD_TO_AUD * 4), included: true },
    { id: "stars-budget", label: "Stargazing · 4 adults", amount: 620, included: true },
    { id: "food", label: "Food, drinks and camp supplies", amount: 1600, included: true }
  ]
};

const STOP_PRESETS = {
  glenorchy: { name: "Glenorchy", coord: [168.3880, -44.8506], subtitle: "A beautiful half-day detour at the head of Lake Wakatipu.", drive: "92 km return from Queenstown", activity: "Paradise road + lagoon walk", cost: 120 },
  arrowtown: { name: "Arrowtown", coord: [168.8305, -44.9384], subtitle: "Gold-rush streets, a good pub lunch and an easy add-on.", drive: "40 min return from Queenstown", activity: "Historic village + pub lunch", cost: 160 },
  dunedin: { name: "Dunedin", coord: [170.5028, -45.8788], subtitle: "Architecture, breweries and a proper city night.", drive: "Long detour · check the route", activity: "Otago Peninsula + bars", cost: 520 },
  "franz-josef": { name: "Franz Josef", coord: [170.1833, -43.3873], subtitle: "West Coast rainforest and glacier country.", drive: "Long detour · allow a full day", activity: "Glacier valley walk", cost: 450 }
};

let state = loadState();
let selectedStop = Math.min(state.selectedStop || 0, state.stops.length - 1);
let currentCarStop = selectedStop;
let roadMap;
let carMarker;
let carImage;
let mapReady = false;
let routeCoordinates = [];
let routeStopIndices = [];
let stopMarkers = [];
let activeRouteSignature = "";
let drivingAll = false;
let animationSerial = 0;
let satelliteVisible = true;

const FALLBACK_LEGS = {
  "queenstown-arrival>te-anau": [[168.6626,-45.0312],[168.50,-45.22],[168.33,-45.34],[168.18,-45.56],[167.94,-45.66],[167.718,-45.4145]],
  "te-anau>milford": [[167.718,-45.4145],[167.82,-45.24],[167.70,-45.10],[167.91,-44.90],[167.87,-44.73],[167.9256,-44.6716]],
  "milford>wanaka": [[167.9256,-44.6716],[167.87,-44.73],[167.91,-44.90],[167.70,-45.10],[167.718,-45.4145],[168.18,-45.56],[168.33,-45.34],[168.66,-45.03],[168.82,-44.99],[169.03,-44.93],[169.23,-44.75],[169.136,-44.694]],
  "wanaka>aoraki": [[169.136,-44.694],[169.31,-44.70],[169.42,-44.84],[169.64,-44.58],[169.96,-44.49],[170.10,-44.26],[170.18,-44.17],[170.096,-44.0047]],
  "aoraki>tekapo": [[170.096,-44.0047],[170.18,-44.17],[170.10,-44.26],[170.25,-44.20],[170.4771,-44.0046]],
  "tekapo>queenstown-finale": [[170.4771,-44.0046],[170.25,-44.20],[169.96,-44.49],[169.64,-44.58],[169.42,-44.84],[169.20,-45.05],[168.92,-45.02],[168.6626,-45.0312]]
};

function deepCopy(value) { return JSON.parse(JSON.stringify(value)); }
function money(value) { return AUD.format(Math.round(Number(value) || 0)); }
function slug(value) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function routeSignature() { return state.stops.map(stop => `${stop.id}:${stop.coord.join(",")}`).join("|"); }
function routeFeature(coordinates) { return { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates } }; }

function loadState() {
  const fromLink = window.location.hash.startsWith("#plan=") ? decodePlan(window.location.hash.slice(6)) : null;
  if (fromLink) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fromLink));
    history.replaceState(null, "", window.location.pathname);
    setTimeout(() => toast("Shared plan loaded on this device"), 400);
    return fromLink;
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved?.stops?.length ? saved : deepCopy(DEFAULT_STATE);
  } catch (_) {
    return deepCopy(DEFAULT_STATE);
  }
}

function saveState() {
  state.selectedStop = selectedStop;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function encodePlan() {
  const json = JSON.stringify(state);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach(byte => binary += String.fromCharCode(byte));
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function decodePlan(encoded) {
  try {
    const padded = encoded.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat((4 - encoded.length % 4) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    const value = JSON.parse(new TextDecoder().decode(bytes));
    return value?.stops?.length ? value : null;
  } catch (_) { return null; }
}

function fallbackRoute() {
  const coordinates = [];
  for (let index = 0; index < state.stops.length - 1; index++) {
    const from = state.stops[index];
    const to = state.stops[index + 1];
    const leg = FALLBACK_LEGS[`${from.id}>${to.id}`] || [from.coord, to.coord];
    coordinates.push(...(index ? leg.slice(1) : leg));
  }
  return coordinates;
}

function findStopIndices() {
  let searchFrom = 0;
  routeStopIndices = state.stops.map((stop, stopIndex) => {
    if (stopIndex === state.stops.length - 1) return routeCoordinates.length - 1;
    let bestIndex = searchFrom;
    let bestDistance = Infinity;
    for (let index = searchFrom; index < routeCoordinates.length; index++) {
      const point = routeCoordinates[index];
      const distance = Math.pow((point[0] - stop.coord[0]) * .72, 2) + Math.pow(point[1] - stop.coord[1], 2);
      if (distance < bestDistance) { bestDistance = distance; bestIndex = index; }
      if (bestDistance < .000002 && index > bestIndex + 40) break;
    }
    searchFrom = Math.min(bestIndex + 1, routeCoordinates.length - 1);
    return bestIndex;
  });
}

async function loadRoadRoute() {
  let distanceKm = 1220;
  try {
    const waypoints = state.stops.map(stop => stop.coord.join(",")).join(";");
    const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${waypoints}?overview=full&geometries=geojson&steps=false`);
    if (!response.ok) throw new Error("route unavailable");
    const result = await response.json();
    if (result.code !== "Ok" || !result.routes?.[0]?.geometry?.coordinates?.length) throw new Error("route unavailable");
    routeCoordinates = result.routes[0].geometry.coordinates;
    distanceKm = Math.round(result.routes[0].distance / 10000) * 10;
  } catch (_) {
    routeCoordinates = fallbackRoute();
  }
  findStopIndices();
  document.getElementById("route-distance").textContent = distanceKm.toLocaleString("en-AU");
  const fuel = state.budget.find(item => item.id === "fuel");
  if (fuel) fuel.label = `Fuel · about ${distanceKm.toLocaleString("en-AU")} km`;
}

function mapPadding() {
  return window.innerWidth <= 760
    ? { top: 110, bottom: 350, left: 45, right: 45 }
    : { top: 90, bottom: 90, left: 115, right: 390 };
}

function fitRoute(animated = true) {
  if (!mapReady || !routeCoordinates.length) return;
  const bounds = routeCoordinates.reduce((box, coord) => box.extend(coord), new maplibregl.LngLatBounds(routeCoordinates[0], routeCoordinates[0]));
  roadMap.fitBounds(bounds, { padding: mapPadding(), duration: animated ? 1000 : 0, maxZoom: 8.2 });
  window.setTimeout(() => roadMap.easeTo({ pitch: 54, bearing: -8, duration: animated ? 700 : 0 }), animated ? 650 : 0);
}

function addMapLayers() {
  const firstSymbol = roadMap.getStyle().layers.find(layer => layer.type === "symbol")?.id;
  roadMap.addSource("satellite-source", {
    type: "raster",
    tiles: ["https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg"],
    tileSize: 256,
    attribution: "Sentinel-2 cloudless — EOX"
  });
  roadMap.addLayer({ id: "satellite", type: "raster", source: "satellite-source", layout: { visibility: "visible" }, paint: { "raster-opacity": .82, "raster-saturation": -.08, "raster-contrast": .12 } }, firstSymbol);
  roadMap.addSource("terrain-source", { type: "raster-dem", url: "https://tiles.mapterhorn.com/tilejson.json", tileSize: 512 });
  roadMap.setTerrain({ source: "terrain-source", exaggeration: 1.22 });
  roadMap.addLayer({ id: "terrain-shade", type: "hillshade", source: "terrain-source", paint: { "hillshade-shadow-color": "#203a2b", "hillshade-highlight-color": "#f5e8c8", "hillshade-exaggeration": .45 } }, firstSymbol);

  roadMap.addSource("route", { type: "geojson", lineMetrics: true, data: routeFeature(routeCoordinates) });
  roadMap.addSource("route-progress", { type: "geojson", data: routeFeature([routeCoordinates[0], routeCoordinates[0]]) });
  roadMap.addLayer({ id: "route-casing", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#092b34", "line-width": ["interpolate",["linear"],["zoom"],5,7,11,14], "line-opacity": .92 } });
  roadMap.addLayer({ id: "route-base", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff1d4", "line-width": ["interpolate",["linear"],["zoom"],5,4,11,9], "line-opacity": .96 } });
  roadMap.addLayer({ id: "route-complete", type: "line", source: "route-progress", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#f17824", "line-width": ["interpolate",["linear"],["zoom"],5,3,11,7], "line-opacity": 1 } });
}

async function initialiseMap() {
  const loading = document.getElementById("map-loading");
  if (typeof maplibregl === "undefined") {
    loading.innerHTML = "<strong>The 3D map could not start. Check your connection and refresh.</strong>";
    return;
  }
  roadMap = new maplibregl.Map({
    container: "road-map",
    style: "https://tiles.openfreemap.org/styles/bright",
    center: [168.85, -44.82], zoom: 6.3, pitch: 54, bearing: -8,
    maxPitch: 85, antialias: true, cooperativeGestures: true, attributionControl: false
  });
  roadMap.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-left");
  roadMap.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  roadMap.once("load", async () => {
    await loadRoadRoute();
    addMapLayers();
    mapReady = true;
    activeRouteSignature = routeSignature();
    renderMapMarkers();
    renderStopRail();
    createCarMarker();
    setCarAtStop(selectedStop);
    fitRoute(false);
    renderBudget();
    loading.classList.add("hidden");
  });
}

function createCarMarker() {
  const element = document.createElement("div");
  element.className = "route-car-marker";
  element.setAttribute("aria-hidden", "true");
  element.innerHTML = '<img src="assets/orange-landcruiser.webp" alt="">';
  carImage = element.querySelector("img");
  carMarker = new maplibregl.Marker({ element, anchor: "center" }).setLngLat(state.stops[selectedStop].coord).addTo(roadMap);
}

function renderMapMarkers() {
  stopMarkers.forEach(marker => marker.remove());
  stopMarkers = state.stops.map((stop, index) => {
    const element = document.createElement("button");
    element.type = "button";
    element.className = `route-marker${index === selectedStop ? " selected" : ""}`;
    element.dataset.label = index === state.stops.length - 1 ? `Return · ${stop.name}` : stop.name;
    element.setAttribute("aria-label", `Drive to stop ${index + 1}, ${stop.name}`);
    element.textContent = index + 1;
    element.addEventListener("click", event => { event.stopPropagation(); selectStop(index, true); });
    return new maplibregl.Marker({ element, anchor: "bottom" }).setLngLat(stop.coord).addTo(roadMap);
  });
}

function renderStopRail() {
  const rail = document.getElementById("stop-rail");
  rail.innerHTML = state.stops.map((stop, index) => `<button class="rail-stop ${index === selectedStop ? "active" : ""}" data-stop="${index}" type="button"><span>${index + 1}</span>${escapeHtml(index === state.stops.length - 1 ? "Return" : stop.name)}</button>`).join("");
  rail.querySelectorAll("[data-stop]").forEach(button => button.addEventListener("click", () => selectStop(Number(button.dataset.stop), true)));
}

function updateMarkerSelection() {
  stopMarkers.forEach((marker, index) => marker.getElement().classList.toggle("selected", index === selectedStop));
  document.querySelectorAll(".rail-stop").forEach((button, index) => button.classList.toggle("active", index === selectedStop));
}

function updateProgressLine(routeIndex) {
  if (!mapReady || !roadMap.getSource("route-progress")) return;
  const safeIndex = clamp(routeIndex, 0, routeCoordinates.length - 1);
  const completed = routeCoordinates.slice(0, safeIndex + 1);
  if (completed.length === 1) completed.push(completed[0]);
  roadMap.getSource("route-progress").setData(routeFeature(completed));
  document.getElementById("trip-progress-bar").style.width = `${(safeIndex / Math.max(1, routeCoordinates.length - 1)) * 100}%`;
}

function focusStop(index, duration = 900) {
  if (!mapReady) return;
  roadMap.easeTo({ center: state.stops[index].coord, zoom: index === 2 || index === 4 ? 10 : 9.2, pitch: 63, bearing: index % 2 ? 12 : -14, padding: window.innerWidth <= 760 ? { bottom: 300 } : { right: 330 }, duration });
}

function setCarAtStop(index) {
  if (!carMarker || !routeCoordinates.length) return;
  const routeIndex = routeStopIndices[index] ?? 0;
  carMarker.setLngLat(routeCoordinates[routeIndex] || state.stops[index].coord);
  if (carImage) carImage.style.transform = "scaleX(1)";
  currentCarStop = index;
  updateProgressLine(routeIndex);
}

function updateTripHud(kicker, leg) {
  document.getElementById("trip-kicker").textContent = kicker;
  document.getElementById("trip-leg").textContent = leg;
}

function arriveAtStop(index, focus = true) {
  selectedStop = index;
  currentCarStop = index;
  state.selectedStop = index;
  renderStopSheet();
  updateMarkerSelection();
  renderStopRail();
  setCarAtStop(index);
  const stop = state.stops[index];
  updateTripHud(`STOP ${index + 1} · ARRIVED`, `${stop.name} · ${stop.activity}`);
  if (focus) focusStop(index);
  saveState();
}

function routeSlice(fromStop, toStop) {
  const from = routeStopIndices[fromStop] ?? 0;
  const to = routeStopIndices[toStop] ?? from;
  const step = from <= to ? 1 : -1;
  const points = [];
  for (let index = from; step > 0 ? index <= to : index >= to; index += step) points.push({ coord: routeCoordinates[index], routeIndex: index });
  return points;
}

function animateCar(fromStop, toStop, duration = 2200, serial = animationSerial) {
  return new Promise(resolve => {
    const points = routeSlice(fromStop, toStop);
    if (points.length < 2) { arriveAtStop(toStop); resolve(true); return; }
    const lengths = [];
    let total = 0;
    for (let index = 1; index < points.length; index++) {
      const a = points[index - 1].coord;
      const b = points[index].coord;
      total += Math.hypot((b[0] - a[0]) * .72, b[1] - a[1]);
      lengths.push(total);
    }
    const destination = state.stops[toStop];
    const origin = state.stops[fromStop];
    selectedStop = toStop;
    renderStopSheet();
    updateMarkerSelection();
    renderStopRail();
    updateTripHud(`DRIVING TO STOP ${toStop + 1}`, `${origin.name} → ${destination.name} · ${destination.drive}`);
    carMarker.getElement().classList.add("driving");
    roadMap.easeTo({ center: destination.coord, zoom: 8.3, pitch: 62, bearing: toStop % 2 ? 14 : -14, padding: window.innerWidth <= 760 ? { bottom: 300 } : { right: 330 }, duration: Math.min(1500, duration * .65) });
    const start = performance.now();
    const frame = now => {
      if (serial !== animationSerial) { carMarker.getElement().classList.remove("driving"); resolve(false); return; }
      const progress = Math.min(1, (now - start) / duration);
      const distance = total * progress;
      let segment = lengths.findIndex(length => length >= distance);
      if (segment < 0) segment = lengths.length - 1;
      const before = segment ? lengths[segment - 1] : 0;
      const segmentLength = lengths[segment] - before || 1;
      const local = (distance - before) / segmentLength;
      const a = points[segment].coord;
      const b = points[segment + 1].coord;
      const coord = [a[0] + (b[0] - a[0]) * local, a[1] + (b[1] - a[1]) * local];
      carMarker.setLngLat(coord);
      if (carImage) carImage.style.transform = `scaleX(${b[0] >= a[0] ? 1 : -1}) rotate(${clamp((b[1] - a[1]) * 40, -8, 8)}deg)`;
      updateProgressLine(Math.round(points[segment].routeIndex + local * Math.abs(points[segment + 1].routeIndex - points[segment].routeIndex)));
      if (progress < 1) requestAnimationFrame(frame);
      else { carMarker.getElement().classList.remove("driving"); arriveAtStop(toStop); resolve(true); }
    };
    requestAnimationFrame(frame);
  });
}

async function selectStop(index, animate = false) {
  if (index < 0 || index >= state.stops.length) return;
  const previous = currentCarStop;
  animationSerial += 1;
  const serial = animationSerial;
  drivingAll = false;
  updateDriveButton();
  if (animate && mapReady && previous !== index) await animateCar(previous, index, 1550, serial);
  else arriveAtStop(index);
}

async function refreshRoadRoute() {
  if (!mapReady) return;
  document.getElementById("map-loading").classList.remove("hidden");
  await loadRoadRoute();
  roadMap.getSource("route").setData(routeFeature(routeCoordinates));
  activeRouteSignature = routeSignature();
  renderMapMarkers();
  renderStopRail();
  setCarAtStop(selectedStop);
  fitRoute();
  document.getElementById("map-loading").classList.add("hidden");
}

function renderMap() {
  if (!mapReady) return;
  if (activeRouteSignature !== routeSignature()) refreshRoadRoute();
  else { renderMapMarkers(); renderStopRail(); setCarAtStop(selectedStop); }
}

function renderStopSheet() {
  const stop = state.stops[selectedStop];
  document.getElementById("stop-number").textContent = `STOP ${String(selectedStop + 1).padStart(2,"0")}`;
  document.getElementById("stop-date").textContent = stop.shortDate;
  document.getElementById("stop-name").textContent = stop.name;
  document.getElementById("stop-subtitle").textContent = stop.subtitle;
  document.getElementById("stop-drive").textContent = stop.drive;
  document.getElementById("stop-nights").textContent = stop.nights;
  document.getElementById("stop-cost").textContent = money(stop.cost);
  document.getElementById("stop-stay").textContent = stop.stay;
  document.getElementById("stop-stay-note").textContent = stop.stayNote;
  document.getElementById("stop-must-do").textContent = stop.activity;
  document.getElementById("stop-must-note").textContent = stop.activityNote;
  const statusButton = document.getElementById("stop-status");
  statusButton.textContent = stop.status[0].toUpperCase() + stop.status.slice(1);
}

function renderRoadbook() {
  const container = document.getElementById("roadbook");
  container.innerHTML = state.stops.map((stop, index) => `
    <article class="day-row">
      <div class="day-date">${stop.shortDate}</div>
      <div class="day-number">${index + 1}</div>
      <div class="day-main"><h3>${escapeHtml(stop.name)}</h3><p>${escapeHtml(stop.activity)} · ${escapeHtml(stop.drive)}</p></div>
      <div class="day-stay"><strong>${escapeHtml(stop.stay)}</strong><p>${stop.nights ? `${stop.nights} night${stop.nights === 1 ? "" : "s"}` : "Day stop"} · ${money(stop.cost)}</p></div>
      <div class="day-actions">
        <button class="icon-button" data-move="up" data-index="${index}" aria-label="Move ${escapeHtml(stop.name)} earlier" ${index === 0 ? "disabled" : ""}>↑</button>
        <button class="icon-button" data-move="down" data-index="${index}" aria-label="Move ${escapeHtml(stop.name)} later" ${index === state.stops.length - 1 ? "disabled" : ""}>↓</button>
      </div>
    </article>`).join("");
  container.querySelectorAll("[data-move]").forEach(button => button.addEventListener("click", () => moveStop(Number(button.dataset.index), button.dataset.move)));
}

function moveStop(index, direction) {
  const other = direction === "up" ? index - 1 : index + 1;
  if (other < 0 || other >= state.stops.length) return;
  [state.stops[index], state.stops[other]] = [state.stops[other], state.stops[index]];
  selectedStop = other;
  currentCarStop = other;
  saveState();
  renderAll();
  toast("Route order updated");
}

function renderStays() {
  const grid = document.getElementById("stay-grid");
  grid.innerHTML = state.stays.map(stay => `
    <article class="stay-card" style="--card-accent:${stay.colour}">
      <div class="stay-top"><span class="stay-type">${escapeHtml(stay.type)}</span>${stay.picked ? '<span class="pick-badge">GROUP PICK</span>' : ""}</div>
      <h2>${escapeHtml(stay.place)}</h2>
      <h3>${escapeHtml(stay.name)}</h3>
      <p>${escapeHtml(stay.note)}</p>
      <div class="stay-tags">${stay.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      <div class="stay-price">${money(stay.price)} <small>total</small></div>
      <div class="stay-bottom"><a class="listing-link" href="${stay.url}" target="_blank" rel="noopener">Search options ↗</a><button class="status-button" data-pick-stay="${stay.id}">${stay.picked ? "Unpick" : "Pick this"}</button></div>
    </article>`).join("");
  grid.querySelectorAll("[data-pick-stay]").forEach(button => button.addEventListener("click", () => {
    const stay = state.stays.find(item => item.id === button.dataset.pickStay);
    stay.picked = !stay.picked;
    saveState(); renderStays();
  }));
}

function renderActivities() {
  const names = ["You", "Mate 2", "Mate 3", "Mate 4"];
  const list = document.getElementById("activity-list");
  list.innerHTML = state.activities.map((activity, index) => `
    <article class="activity-row">
      <div class="activity-index">${String(index + 1).padStart(2,"0")}</div>
      <div class="activity-copy"><span class="eyebrow">${escapeHtml(activity.stop)}</span><h3>${escapeHtml(activity.name)}</h3><p>${escapeHtml(activity.note)}</p></div>
      <div class="vote-row" aria-label="Votes for ${escapeHtml(activity.name)}">${names.map((name, voter) => `<button class="vote-chip ${activity.votes[voter] ? "on" : ""}" data-activity="${activity.id}" data-voter="${voter}">${name}</button>`).join("")}</div>
      <div class="activity-price"><strong>${activity.price ? money(activity.price) : "FREE"}</strong><a href="${activity.url}" target="_blank" rel="noopener">${escapeHtml(activity.source)} ↗</a></div>
    </article>`).join("");
  list.querySelectorAll(".vote-chip").forEach(button => button.addEventListener("click", () => {
    const activity = state.activities.find(item => item.id === button.dataset.activity);
    const voter = Number(button.dataset.voter);
    activity.votes[voter] = !activity.votes[voter];
    saveState(); renderActivities();
  }));
}

function renderBudget() {
  const table = document.getElementById("budget-table");
  table.innerHTML = state.budget.map(item => `
    <label class="budget-row">
      <input type="checkbox" data-budget-toggle="${item.id}" ${item.included ? "checked" : ""} aria-label="Include ${escapeHtml(item.label)}">
      <span>${escapeHtml(item.label)}</span>
      <input type="number" min="0" step="10" value="${item.amount}" data-budget-amount="${item.id}" aria-label="Cost for ${escapeHtml(item.label)}">
      <button type="button" data-budget-remove="${item.id}" aria-label="Remove ${escapeHtml(item.label)}">×</button>
    </label>`).join("") + `<button type="button" class="small-button ghost" id="add-budget-row">+ Add cost</button>`;
  table.querySelectorAll("[data-budget-toggle]").forEach(input => input.addEventListener("change", () => {
    state.budget.find(item => item.id === input.dataset.budgetToggle).included = input.checked; saveState(); updateBudgetTotals();
  }));
  table.querySelectorAll("[data-budget-amount]").forEach(input => input.addEventListener("change", () => {
    state.budget.find(item => item.id === input.dataset.budgetAmount).amount = Number(input.value) || 0; saveState(); updateBudgetTotals();
  }));
  table.querySelectorAll("[data-budget-remove]").forEach(button => button.addEventListener("click", () => {
    state.budget = state.budget.filter(item => item.id !== button.dataset.budgetRemove); saveState(); renderBudget();
  }));
  document.getElementById("add-budget-row").addEventListener("click", addBudgetItem);
  updateBudgetTotals();
}

function updateBudgetTotals() {
  const subtotal = state.budget.filter(item => item.included).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const bufferAmount = subtotal * state.buffer / 100;
  const total = subtotal + bufferAmount;
  document.getElementById("budget-total").textContent = money(total);
  document.getElementById("budget-each").textContent = money(total / 4);
  document.getElementById("budget-buffer").textContent = money(bufferAmount);
  document.getElementById("buffer-label").textContent = `${state.buffer}%`;
  document.getElementById("buffer-range").value = state.buffer;
}

function addBudgetItem() {
  const label = prompt("What cost do you want to add?");
  if (!label) return;
  const amount = Number(prompt("Estimated group cost in AUD?", "200"));
  if (!Number.isFinite(amount)) return;
  state.budget.push({ id: `${slug(label)}-${Date.now()}`, label, amount, included: true });
  saveState(); renderBudget();
}

function addStayOption() {
  const place = prompt("Which destination?");
  if (!place) return;
  const name = prompt("Short name for the option?", "View house + private spa");
  if (!name) return;
  const price = Number(prompt("Estimated total price in AUD?", "450"));
  const url = prompt("Paste the listing or search link (optional)", "https://www.airbnb.com.au/") || "https://www.airbnb.com.au/";
  state.stays.push({ id: `stay-${Date.now()}`, place, type: "SAVED OPTION", name, note: "Saved by the group. Add the final fees before booking.", tags: ["View", "Spa", "Saved"], price: Number.isFinite(price) ? price : 0, picked: false, colour: "#ec6e1c", url });
  saveState(); renderStays();
}

function openEditor() {
  const stop = state.stops[selectedStop];
  document.getElementById("dialog-title").textContent = stop.name;
  document.getElementById("field-date").value = stop.date;
  document.getElementById("field-nights").value = stop.nights;
  document.getElementById("field-drive").value = stop.drive;
  document.getElementById("field-stay").value = stop.stay;
  document.getElementById("field-stay-note").value = stop.stayNote;
  document.getElementById("field-activity").value = stop.activity;
  document.getElementById("field-activity-note").value = stop.activityNote;
  document.getElementById("field-cost").value = stop.cost;
  document.getElementById("edit-dialog").showModal();
}

function saveStopFromForm() {
  const stop = state.stops[selectedStop];
  stop.date = document.getElementById("field-date").value;
  stop.shortDate = stop.date.toUpperCase().replace(" 2026", "");
  stop.nights = Number(document.getElementById("field-nights").value) || 0;
  stop.drive = document.getElementById("field-drive").value;
  stop.stay = document.getElementById("field-stay").value;
  stop.stayNote = document.getElementById("field-stay-note").value;
  stop.activity = document.getElementById("field-activity").value;
  stop.activityNote = document.getElementById("field-activity-note").value;
  stop.cost = Number(document.getElementById("field-cost").value) || 0;
  saveState(); renderAll(); toast("Stop updated");
}

function addPresetStop(key) {
  const preset = STOP_PRESETS[key];
  if (!preset) return;
  const insertAt = Math.max(1, state.stops.length - 1);
  state.stops.splice(insertAt, 0, {
    id: `${key}-${Date.now()}`, name: preset.name, shortDate: "DATE TBC", date: "Date TBC", nights: 1,
    coord: preset.coord, subtitle: preset.subtitle, drive: preset.drive, stay: "Accommodation TBC", stayNote: "Add a place once the route is locked.",
    activity: preset.activity, activityNote: "Editable group idea.", cost: preset.cost, status: "considering"
  });
  selectedStop = insertAt; currentCarStop = insertAt;
  saveState(); renderAll(); toast(`${preset.name} added to the loop`);
}

async function driveWholeRoute() {
  if (drivingAll) {
    drivingAll = false;
    animationSerial += 1;
    updateDriveButton();
    updateTripHud("TRIP PAUSED", `${state.stops[currentCarStop].name} · choose any stop to continue`);
    return;
  }
  animationSerial += 1;
  const serial = animationSerial;
  drivingAll = true;
  updateDriveButton();
  arriveAtStop(0, true);
  await new Promise(resolve => setTimeout(resolve, 900));
  for (let index = 1; index < state.stops.length; index++) {
    if (!drivingAll || serial !== animationSerial) return;
    const completed = await animateCar(index - 1, index, 2300, serial);
    if (!completed || !drivingAll) return;
    await new Promise(resolve => setTimeout(resolve, 950));
  }
  saveState();
  drivingAll = false;
  updateDriveButton();
  updateTripHud("LOOP COMPLETE", "Queenstown · fourbie parked, nightlife unlocked");
  fitRoute();
  toast("Fourbie made it back to Queenstown");
}

function updateDriveButton() {
  const button = document.getElementById("drive-route");
  button.innerHTML = drivingAll ? "<span>■</span> Stop the trip" : "<span>▶</span> Start the trip";
}

function toggleMapStyle() {
  if (!mapReady || !roadMap.getLayer("satellite")) return;
  satelliteVisible = !satelliteVisible;
  roadMap.setLayoutProperty("satellite", "visibility", satelliteVisible ? "visible" : "none");
  document.getElementById("map-style").textContent = satelliteVisible ? "Road map" : "Satellite view";
  toast(satelliteVisible ? "Satellite terrain on" : "Road map on");
}

function showView(viewName) {
  document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.view === viewName));
  document.querySelectorAll(".view").forEach(view => { const active = view.id === `view-${viewName}`; view.hidden = !active; view.classList.toggle("active", active); });
  if (viewName === "map") requestAnimationFrame(() => { if (mapReady) { roadMap.resize(); setCarAtStop(selectedStop); } });
}

async function sharePlan() {
  saveState();
  const url = `${window.location.origin}${window.location.pathname}#plan=${encodePlan()}`;
  try {
    if (navigator.share) await navigator.share({ title: "South Island Roadie", text: "Here’s our South Island road-trip plan", url });
    else { await navigator.clipboard.writeText(url); toast("Share link copied"); }
  } catch (error) {
    if (error?.name !== "AbortError") {
      try { await navigator.clipboard.writeText(url); toast("Share link copied"); }
      catch (_) { prompt("Copy this plan link", url); }
    }
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#039;", '"':"&quot;" })[character]);
}

let toastTimer;
function toast(message) {
  const element = document.getElementById("toast");
  if (!element) return;
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("show"), 2200);
}

function renderAll() {
  renderMap();
  renderStopSheet();
  renderRoadbook();
  renderStays();
  renderActivities();
  renderBudget();
  requestAnimationFrame(() => setCarAtStop(selectedStop));
}

document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => showView(tab.dataset.view)));
document.getElementById("share-plan").addEventListener("click", sharePlan);
document.getElementById("drive-route").addEventListener("click", driveWholeRoute);
document.getElementById("fit-route").addEventListener("click", () => fitRoute());
document.getElementById("map-style").addEventListener("click", toggleMapStyle);
document.getElementById("previous-stop").addEventListener("click", () => selectStop(Math.max(0, currentCarStop - 1), true));
document.getElementById("next-stop").addEventListener("click", () => selectStop(Math.min(state.stops.length - 1, currentCarStop + 1), true));
document.getElementById("edit-stop").addEventListener("click", openEditor);
document.getElementById("stop-status").addEventListener("click", () => {
  const order = ["considering", "planned", "booked"];
  const stop = state.stops[selectedStop];
  stop.status = order[(order.indexOf(stop.status) + 1) % order.length];
  saveState(); renderStopSheet();
});
document.getElementById("edit-form").addEventListener("submit", event => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault(); saveStopFromForm(); document.getElementById("edit-dialog").close();
});
document.getElementById("add-stop").addEventListener("click", () => document.getElementById("add-stop-dialog").showModal());
document.getElementById("add-stop-form").addEventListener("submit", event => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault(); addPresetStop(document.getElementById("new-stop-preset").value); document.getElementById("add-stop-dialog").close();
});
document.getElementById("add-stay").addEventListener("click", addStayOption);
document.getElementById("buffer-range").addEventListener("input", event => { state.buffer = Number(event.target.value); saveState(); updateBudgetTotals(); });
window.addEventListener("resize", () => { if (mapReady) roadMap.resize(); });

renderStopSheet();
renderRoadbook();
renderStays();
renderActivities();
renderBudget();
initialiseMap();
