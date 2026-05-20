// state
const upcoming = [];
const details = [];
const BASE =
  "https://fsa-crud-2aa9294fe819.herokuapp.com/api/COHORT_CODE/events";
const COHORT = "/2109-CPU-RM-WEB-PT";
const RESOURCE = "/events";
const API = `${BASE}${COHORT}${RESOURCE}`;
let events = [];
let selectedEvent;

// Helper functions
async function getEvents() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    events = result.data;
    render();
  } catch (e) {
    console.error(e);
  }
}
async function getOneEvent(id) {
  try {
    const response = await fetch(`${API}/${id}`);
    const result = await response.json();
    selectedEvent = result.data;
    render();
  } catch (e) {
    console.error(e);
  }
}

// Components

function EventCardDetails(event) {
  const $card = document.createElement("card");
  $card.innerHTML = `
  <a href="#selected">${event.name}</a>`;
  $card.addEventListener("click", () => getEvent(event.id));
  return $card;
}
function EventList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("lineup");

  const $events = events.map(EventCardDetails);
  $ul.replaceChildren(...$events);

  return $ul;
}
function EventDetails() {
  if (!selectedEvent) {
    const $p = document.createElement("p");
    $p.textContent = "Please select an event to learn more.";
    return $p;
  }
  const $event = dosument.createElement("section");
  $event.classsList.add("event");
  $event.innerHTML = `
<h3>${selectedEvent.name} ${selectedEvent.id}</h3>
<figure>
${selectedEvent.date} ${selectedEvent.location}</figure>
<p>${selectedEvent.description}</p>`;
}

// RENDER
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
 <h1>Party Planner</h1>
 <main>
 <section>
 <h2>Upcoming Events</h2>
 <EventList></EventList>
 </section>
<section id ="selected">
<h2>Event Details</h2>
<EventDetails></EventDetails>
</section>
 </main>
 `;
  $app.querySelector("EventList").replaceWith(EventList());
  $app.querySelector("EventDetails").replaceWith(EventDetails());
}
async function init() {
  await getEvents();
  render();
}

init();
