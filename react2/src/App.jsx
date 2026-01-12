import './App.css';

import { useState } from 'react';

import BookingForm from './components/BookingForm';
import Header from './components/Header';

function App() {
  const [submitted, setSubmitted] = useState(false);

  const handleBookingSuccess = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000); // reset after 5s
  };

  return (
    <div className="app">
      <Header />

      <main>
        <section className="hero">
          <div className="container">
            <h1>Premium Taxi Service</h1>
            <p>Choose your preferred car brand • Instant WhatsApp booking</p>
          </div>
        </section>

        <section className="booking-section">
          <div className="container">
            {submitted ? (
              <div className="success-message">
                <h2>Booking Request Sent!</h2>
                <p>Redirecting to WhatsApp... You will be contacted shortly.</p>
              </div>
            ) : (
              <BookingForm onSuccess={handleBookingSuccess} />
            )}
          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} TaxiRide Pro • Professional & Reliable</p>
      </footer>
    </div>
  );
}

export default App;