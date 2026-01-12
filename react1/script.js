// script.js - Taxi Booking Form with Validation & WhatsApp

document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Reset errors
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    let isValid = true;

    const fields = {
        pickup: document.getElementById('pickup'),
        dropoff: document.getElementById('dropoff'),
        datetime: document.getElementById('datetime'),
        carBrand: document.getElementById('car-brand'),
        passengers: document.getElementById('passengers')
    };

    // Validation
    if (!fields.pickup.value.trim()) {
        document.getElementById('pickup-error').textContent = 'Pickup location required';
        isValid = false;
    }
    if (!fields.dropoff.value.trim()) {
        document.getElementById('dropoff-error').textContent = 'Dropoff location required';
        isValid = false;
    }
    if (!fields.datetime.value) {
        document.getElementById('datetime-error').textContent = 'Date & time required';
        isValid = false;
    }
    if (!fields.carBrand.value) {
        document.getElementById('car-brand-error').textContent = 'Select a car brand';
        isValid = false;
    }
    if (!fields.passengers.value || fields.passengers.value < 1 || fields.passengers.value > 6) {
        document.getElementById('passengers-error').textContent = '1 to 6 passengers';
        isValid = false;
    }

    if (!isValid) return;

    // WhatsApp number (replace with your real number, format: country code without +)
    const whatsappNumber = '+2347038231108'; // ← CHANGE THIS to your WhatsApp number

    // Concise & professional message
    const message = encodeURIComponent(
        `*Premium Taxi Booking*\n\n` +
        `Pickup: ${fields.pickup.value}\n` +
        `Dropoff: ${fields.dropoff.value}\n` +
        `Date/Time: ${new Date(fields.datetime.value).toLocaleString()}\n` +
        `Car: ${fields.carBrand.value}\n` +
        `Passengers: ${fields.passengers.value}\n` +
        (document.getElementById('notes').value.trim() ? `Notes: ${document.getElementById('notes').value.trim()}` : '')
    );

    // Open WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');

    // Reset form
    document.getElementById('booking-form').reset();
});