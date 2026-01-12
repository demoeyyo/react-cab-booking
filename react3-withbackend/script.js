// script.js – Motion Taxi Booking Form

const pricing = {
  "Toyota Camry":     { base: 12000, whatsapp: "2348031234567" },
  "Mercedes E-Class": { base: 25000, whatsapp: "2348123456789" },
  "BMW 5 Series":     { base: 28000, whatsapp: "2349012345678" },
  "Tesla Model Y":    { base: 35000, whatsapp: "2348098765432" },
  "Lexus ES":         { base: 22000, whatsapp: "2348076543210" }
};

const extraPerPassenger = 2000;

function updatePrice() {
  const brandSelect = document.getElementById("car-brand");
  const paxInput    = document.getElementById("passengers");
  const priceEl     = document.getElementById("estimated-price");

  if (!priceEl) return;

  const brand = brandSelect?.value || "";
  const pax   = Number(paxInput?.value) || 1;

  if (!brand || !pricing[brand]) {
    priceEl.textContent = "0";
    return;
  }

  const base  = pricing[brand].base || 0;
  const extra = (pax - 1) * extraPerPassenger;
  const total = base + extra;

  priceEl.textContent = total.toLocaleString();
}

function showError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
}

function getFormData() {
  return {
    pickup:   document.getElementById("pickup")?.value.trim()   || "",
    dropoff:  document.getElementById("dropoff")?.value.trim()  || "",
    datetime: document.getElementById("datetime")?.value        || "",
    carBrand: document.getElementById("car-brand")?.value       || "",
    passengers: document.getElementById("passengers")?.value    || "1",
    phone:    document.getElementById("phone")?.value.trim()    || "",
    notes:    document.getElementById("notes")?.value.trim()    || ""
  };
}

function validate(data) {
  clearErrors();

  let valid = true;

  if (!data.pickup)   { showError("pickup-error",   "Required"); valid = false; }
  if (!data.dropoff)  { showError("dropoff-error",  "Required"); valid = false; }
  if (!data.datetime) { showError("datetime-error", "Required"); valid = false; }
  if (!data.carBrand) { showError("car-brand-error","Required"); valid = false; }
  if (!data.phone)    { showError("phone-error",    "Required"); valid = false; }

  return valid;
}

function sendToWhatsApp(data) {
  const brandInfo = pricing[data.carBrand] || { whatsapp: "234123456789" };
  const number    = brandInfo.whatsapp;

  const msg = [
    "New Booking",
    `Pickup: ${data.pickup}`,
    `Dropoff: ${data.dropoff}`,
    `When: ${new Date(data.datetime).toLocaleString()}`,
    `Car: ${data.carBrand}`,
    `Pax: ${data.passengers}`,
    `Phone: ${data.phone}`,
    data.notes && `Note: ${data.notes}`
  ].filter(Boolean).join("\n");

  const url = `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

document.getElementById("booking-form")?.addEventListener("submit", e => {
  e.preventDefault();

  const data = getFormData();

  if (validate(data)) {
    sendToWhatsApp(data);

    // Reset form & price
    e.target.reset();
    updatePrice();
  }
});

// Attach price listeners
document.getElementById("car-brand")?.addEventListener("change", updatePrice);
document.getElementById("passengers")?.addEventListener("input", updatePrice);

// Initial price
updatePrice();