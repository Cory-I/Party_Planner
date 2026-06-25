const state = {
  parties: [],
  selectedParty: null,
  error: null,
};

const fetchParties = async () => {
  try {
    const res = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2605-ftb-et-web-ft/events",
    );
    const { data } = await res.json();
    state.parties = data;
  } catch (err) {
    state.error = "Failed to load parties.";
    console.error(err);
  }
};

const fetchPartyById = async (id) => {
  try {
    const res = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2605-ftb-et-web-ft/events/${id}`,
    );
    const { data } = await res.json();
    state.selectedParty = data;
  } catch (err) {
    state.error = "Failed to load party details.";
    console.error(err);
  }
};
const PartyListItem = (party) => `
  <div class="party-name" data-id="${party.id}">
    ${party.name}
  </div>
`;
const PartyDetails = (party) => `
  <div class="party-details">
    <h2>${party.name}</h2>
    <p><strong>ID:</strong> ${party.id}</p>
    <p><strong>Date:</strong> ${new Date(party.date).toLocaleDateString()}</p>
    <p><strong>Description:</strong> ${party.description}</p>
    <p><strong>Location:</strong> ${party.location}</p>
  </div>
`;
const EmptyState = () => `
  <p>Please select a party from the list.</p>
`;
const renderPartyList = () => {
  const list = document.querySelector("#partyList");

  list.innerHTML = state.parties.map((party) => PartyListItem(party)).join("");

  // Add click listeners
  list.querySelectorAll(".party-name").forEach((item) => {
    item.addEventListener("click", async (e) => {
      const id = e.target.dataset.id;
      await fetchPartyById(id);
      render();
    });
  });
};
const renderPartyDetails = () => {
  const details = document.querySelector("#partyDetails");

  if (state.error) {
    details.innerHTML = `<p class="error">${state.error}</p>`;
    return;
  }

  if (!state.selectedParty) {
    details.innerHTML = EmptyState();
    return;
  }

  details.innerHTML = PartyDetails(state.selectedParty);
};
const render = () => {
  renderPartyList();
  renderPartyDetails();
};

const init = async () => {
  await fetchParties();
  render();
};

init();
