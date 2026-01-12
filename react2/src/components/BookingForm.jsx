import { useState } from 'react';

export default function BookingForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    pickup: '',
    dropoff: '',
    datetime: '',
    carBrand: '',
    passengers: '1',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const carBrands = [
    'Toyota (Camry/Corolla)',
    'Mercedes (E-Class/S-Class)',
    'BMW (5 Series/7 Series)',
    'Tesla (Model 3/Y)',
    'Lexus (ES/LS)',
    'Honda (Accord/CR-V)',
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.pickup.trim()) newErrors.pickup = 'Pickup location is required';
    if (!formData.dropoff.trim()) newErrors.dropoff = 'Dropoff location is required';
    if (!formData.datetime) newErrors.datetime = 'Date & time is required';
    if (!formData.carBrand) newErrors.carBrand = 'Please select a car brand';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    const whatsappNumber = '234xxxxxxxxx'; // ← CHANGE THIS (your number without +)

    const message = [
      `*New Premium Ride Booking*`,
      ``,
      `Pickup: ${formData.pickup}`,
      `Dropoff: ${formData.dropoff}`,
      `Date/Time: ${new Date(formData.datetime).toLocaleString('en-US')}`,
      `Car Brand: ${formData.carBrand}`,
      `Passengers: ${formData.passengers}`,
      formData.notes && `Notes: ${formData.notes}`,
    ]
      .filter(Boolean)
      .join('\n');

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Small delay for better UX
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      onSuccess();
      setIsSubmitting(false);
      setFormData({
        pickup: '',
        dropoff: '',
        datetime: '',
        carBrand: '',
        passengers: '1',
        notes: '',
      });
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <div className="form-row">
        <div className="form-group">
          <label>Pickup Location</label>
          <input
            type="text"
            name="pickup"
            value={formData.pickup}
            onChange={handleChange}
            placeholder="Enter pickup address"
            className={errors.pickup ? 'input-error' : ''}
          />
          {errors.pickup && <span className="error-text">{errors.pickup}</span>}
        </div>

        <div className="form-group">
          <label>Dropoff Location</label>
          <input
            type="text"
            name="dropoff"
            value={formData.dropoff}
            onChange={handleChange}
            placeholder="Enter destination"
            className={errors.dropoff ? 'input-error' : ''}
          />
          {errors.dropoff && <span className="error-text">{errors.dropoff}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Date & Time</label>
          <input
            type="datetime-local"
            name="datetime"
            value={formData.datetime}
            onChange={handleChange}
            className={errors.datetime ? 'input-error' : ''}
          />
          {errors.datetime && <span className="error-text">{errors.datetime}</span>}
        </div>

        <div className="form-group">
          <label>Preferred Car Brand</label>
          <select
            name="carBrand"
            value={formData.carBrand}
            onChange={handleChange}
            className={errors.carBrand ? 'input-error' : ''}
          >
            <option value="">Select preferred brand</option>
            {carBrands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          {errors.carBrand && <span className="error-text">{errors.carBrand}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Number of Passengers</label>
          <input
            type="number"
            name="passengers"
            min="1"
            max="6"
            value={formData.passengers}
            onChange={handleChange}
          />
        </div>

        <div className="form-group full-width">
          <label>Additional Notes (optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            placeholder="Any special requests..."
          />
        </div>
      </div>

      <button type="submit" className="submit-btn" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Booking via WhatsApp'}
      </button>
    </form>
  );
}