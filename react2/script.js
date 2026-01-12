// script.js - Taxi Booking with Dynamic Pricing & WhatsApp

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('booking-form');
    const carBrandSelect = document.getElementById('car-brand');
    const passengersInput = document.getElementById('passengers');
    const priceDisplay = document.getElementById('ride-price');

    // Base price + per passenger extra (in Naira)
    const basePrices = {
        'Toyota Camry': 12000,
        'Mercedes E-Class': 25000,
        'BMW 5 Series': 28000,
        'Tesla Model Y': 35000,
        'Lexus ES': 22000
    };

    const perPassengerExtra = 1500; // ₦1,500 per extra passenger

    // Update price when brand or passengers change
    function updatePrice() {
        const brand = carBrandSelect.value;
        const passengers = parseInt(passengersInput.value) || 1;

        if (!brand || !basePrices[brand]) {
            priceDisplay.textContent = '₦0';
            return;
        }

        const base = basePrices[brand];
        const extra = (passengers - 1) * perPassengerExtra;
        const total = base + extra;

        priceDisplay.textContent = `₦${total.toLocaleString()}`;
    }

    carBrandSelect.addEventListener('change', updatePrice);
    passengersInput.addEventListener('input', updatePrice);

    // Initial price update
    updatePrice();

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        document.querySelectorAll('.error').forEach(el => el.textContent = '');

        let isValid = true;

        const fields = {
            pickup: document.getElementById('pickup').value.trim(),
            dropoff: document.getElementById('dropoff').value.trim(),
            datetime: document.getElementById('datetime').value,
            carBrand: carBrandSelect.value,
            passengers: passengersInput.value,
            notes: document.getElementById('notes').value.trim()
        };

        if (!fields.pickup) {
            document.getElementById('pickup-error').textContent = 'Required';
            isValid = false;
        }
        if (!fields.dropoff) {
            document.getElementById('dropoff-error').textContent = 'Required';
            isValid = false;
        }
        if (!fields.datetime) {
            document.getElementById('datetime-error').textContent = 'Required';
            isValid = false;
        }
        if (!fields.carBrand) {
            document.getElementById('car-brand-error').textContent = 'Select a brand';
            isValid = false;
        }

        if (!isValid) return;

        // Get the selected WhatsApp number from data attribute
        const selectedOption = carBrandSelect.options[carBrandSelect.selectedIndex];
        const whatsappNumber = selectedOption.dataset.whatsapp || '+2347038231108'; // Fallback

        // Very concise WhatsApp message
        const message = encodeURIComponent(
            `*New Ride*\n` +
            `From: ${fields.pickup}\n` +
            `To: ${fields.dropoff}\n` +
            `When: ${new Date(fields.datetime).toLocaleString()}\n` +
            `Car: ${fields.carBrand}\n` +
            `Passengers: ${fields.passengers}` +
            (fields.notes ? `\nNotes: ${fields.notes}` : '')
        );

        // Open WhatsApp
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');

        // Reset form after success
        form.reset();
        updatePrice();
    });
});