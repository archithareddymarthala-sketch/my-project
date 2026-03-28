import { useState } from "react";
import "./Dashboard.css";

// Transport Buttons
function TransportButtons({ type, setType }) {
  const buttons = [
    { label: "Buses", value: "bus" },
    { label: "Trains", value: "train" },
    { label: "Flights", value: "flight" },
  ];

  return (
    <div className="transport-buttons">
      {buttons.map((btn) => (
        <button
          key={btn.value}
          className={type === btn.value ? "active" : ""}
          onClick={() => setType(btn.value)}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}

// Search Box
function SearchBox({ from, to, setFrom, setTo, handleSearch }) {
  return (
    <div className="search-box">
      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        <option value="">From</option>
        <option>Chennai</option>
        <option>Bangalore</option>
      </select>

      <select value={to} onChange={(e) => setTo(e.target.value)}>
        <option value="">To</option>
        <option>Bangalore</option>
        <option>Hyderabad</option>
      </select>

      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

// Result Card
function ResultCard({ item, index, onBook }) {

  // ✅ Different colors based on type
  const gradients = {
    bus: [
      "linear-gradient(135deg, #ff9a9e, #fad0c4)",
      "linear-gradient(135deg, #f6d365, #fda085)"
    ],
    train: [
      "linear-gradient(135deg, #a18cd1, #fbc2eb)",
      "linear-gradient(135deg, #84fab0, #8fd3f4)"
    ],
    flight: [
      "linear-gradient(135deg, #43e97b, #38f9d7)",
      "linear-gradient(135deg, #fa709a, #fee140)"
    ]
  };

  const colorSet = gradients[item.type];

  return (
    <div
      className="result-card"
      style={{
        animationDelay: `${index * 0.2}s`,
        background: colorSet[index % colorSet.length],
      }}
    >
      <h3>{item.from} → {item.to}</h3>
      <p>{item.time}</p>
      <p>₹{item.price}</p>
      <button className="book-btn" onClick={() => onBook(item)}>
        Book Now
      </button>
    </div>
  );
}

// Offer Card
function OfferCard({ label, colorClass, onClick }) {
  return (
    <div className={`offer-card ${colorClass}`} onClick={onClick}>
      {label}
    </div>
  );
}

// Booking Form (Used for BOTH booking + offers)
function BookingForm({ title, selectedTrip, onClose, onConfirm }) {
  const [name, setName] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [gender, setGender] = useState("");

  return (
    <div className="booking-modal">
      <div className="booking-form">
        <h2>{title}</h2>

        {selectedTrip && (
          <>
            <p><b>{selectedTrip.from} → {selectedTrip.to}</b></p>
            <p>{selectedTrip.time}</p>
          </>
        )}

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Gender */}
        <div className="gender">
          <label><input type="radio" name="gender" value="Male" onChange={(e)=>setGender(e.target.value)} /> Male</label>
          <label><input type="radio" name="gender" value="Female" onChange={(e)=>setGender(e.target.value)} /> Female</label>
          <label><input type="radio" name="gender" value="Other" onChange={(e)=>setGender(e.target.value)} /> Other</label>
        </div>

        <div className="counter">
          <button onClick={() => setPassengers(Math.max(1, passengers - 1))}>-</button>
          <span>{passengers}</span>
          <button onClick={() => setPassengers(passengers + 1)}>+</button>
        </div>

        {selectedTrip && (
          <p>Total: ₹{passengers * selectedTrip.price}</p>
        )}

        <button
          className="confirm-btn"
          onClick={() => {
            if (!name || !gender) {
              alert("Enter all details");
              return;
            }
            onConfirm();
          }}
        >
          Confirm
        </button>

        <button className="close-btn" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

// Main Dashboard
function Dashboard() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [type, setType] = useState("bus");
  const [results, setResults] = useState([]);

  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const [offerForm, setOfferForm] = useState(false);
  const [offerTitle, setOfferTitle] = useState("");

  // DATA
  const travelData = [
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "bus",
      from: "Chennai",
      to: "Bangalore",
      time: `${6 + i}:00 AM`,
      price: 500 + i * 50
    })),
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "train",
      from: "Chennai",
      to: "Bangalore",
      time: `${5 + i}:30 AM`,
      price: 450 + i * 40
    })),
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "flight",
      from: "Chennai",
      to: "Bangalore",
      time: `${8 + i}:00 AM`,
      price: 3000 + i * 200
    })),

    ...Array.from({ length: 10 }, (_, i) => ({
      type: "bus",
      from: "Bangalore",
      to: "Hyderabad",
      time: `${7 + i}:00 AM`,
      price: 600 + i * 50
    })),
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "train",
      from: "Bangalore",
      to: "Hyderabad",
      time: `${9 + i}:00 AM`,
      price: 700 + i * 40
    })),
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "flight",
      from: "Bangalore",
      to: "Hyderabad",
      time: `${6 + i}:30 PM`,
      price: 4000 + i * 200
    })),
  ];

  const handleSearch = () => {
    if (!from || !to) {
      alert("Please select From and To locations");
      return;
    }

    const filtered = travelData.filter(
      (item) => item.type === type && item.from === from && item.to === to
    );

    setResults(filtered);
    setConfirmed(false);
  };

  const handleBook = (trip) => {
    setSelectedTrip(trip);
    setShowForm(true);
  };

  const handleConfirm = () => {
    setShowForm(false);
    setOfferForm(false);
    setConfirmed(true);
  };

  return (
    <div className="dashboard-container">
      <h1 className="title">Book Your Journey</h1>

      <TransportButtons type={type} setType={setType} />

      <SearchBox
        from={from}
        to={to}
        setFrom={setFrom}
        setTo={setTo}
        handleSearch={handleSearch}
      />

      <div className="results">
        {results.length === 0 && <p className="no-results">No routes found</p>}

        {results.map((item, index) => (
          <ResultCard
            key={index}
            item={item}
            index={index}
            onBook={handleBook}
          />
        ))}
      </div>

      {/* Booking Form */}
      {showForm && (
        <BookingForm
          title="Booking Form"
          selectedTrip={selectedTrip}
          onClose={() => setShowForm(false)}
          onConfirm={handleConfirm}
        />
      )}

      {/* Offer Form */}
      {offerForm && (
        <BookingForm
          title={offerTitle}
          selectedTrip={null}
          onClose={() => setOfferForm(false)}
          onConfirm={handleConfirm}
        />
      )}

      {confirmed && (
        <h2 className="success-msg">✅ Success!</h2>
      )}

      {/* OFFERS */}
      <h2 className="offers-title">Special Offers</h2>
      <div className="offers-container">
        <OfferCard label="₹200 OFF" colorClass="red"
          onClick={() => {
            setOfferTitle("₹200 OFF Offer");
            setOfferForm(true);
          }} />

        <OfferCard label="15% Student Discount" colorClass="blue"
          onClick={() => {
            setOfferTitle("Student Discount");
            setOfferForm(true);
          }} />

        <OfferCard label="Festival 20% OFF" colorClass="green"
          onClick={() => {
            setOfferTitle("Festival Offer");
            setOfferForm(true);
          }} />

        <OfferCard label="First Booking Bonus" colorClass="orange"
          onClick={() => {
            setOfferTitle("First Booking Bonus");
            setOfferForm(true);
          }} />
      </div>
    </div>
  );
}

export default Dashboard;