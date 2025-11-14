import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import './BusSeats.css';

const BusSeats = ({ token }) => {
  const [bus, setBus] = useState(null);
  const [seats, setSeats] = useState([]);
  const { busid } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBusDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/buses/${busid}`);
        setBus(res.data);
        setSeats(res.data?.seats || []);
      } catch (error) {
        console.error("Error in fetching data", error);
      }
    };
    fetchBusDetails();
  }, [busid]);

  const handleBook = async (seatId) => {
    if (!token) {
      alert("Please login for booking a seat");
      navigate("/login");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:8000/api/booking/",
        { seat: seatId },
        {
          headers: { Authorization: `Token ${token}` },
        }
      );

      alert("Booking successful");

      setSeats((prevSeats) =>
        prevSeats.map((seat) =>
          seat.id === seatId ? { ...seat, is_booked: true } : seat
        )
      );
    } catch (error) {
      alert(error.response?.data?.error || "Booking failed");
    }
  };

  if (!bus) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading bus details...</p>
      </div>
    );
  }

  return (
    <div className="bus-seats-container">
      <div className="header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back to Bus List
        </button>
        <h1>Select Your Seat</h1>
        <p className="subtitle">Choose an available seat for your journey</p>
      </div>

      <div className="bus-details-card">
        <div className="bus-details-header">
          <div className="bus-info">
            <h3>{bus.bus_name}</h3>
            <span className="bus-number">{bus.number}</span>
          </div>
        </div>

        <div className="bus-details-content">
          <div className="route-section">
            <div className="route-item">
              <div className="route-label">From</div>
              <div className="route-value">{bus.origin}</div>
            </div>
            <div className="route-arrow">→</div>
            <div className="route-item">
              <div className="route-label">To</div>
              <div className="route-value">{bus.destination}</div>
            </div>
          </div>

          <div className="details-section">
            <div className="detail-item">
              <span className="detail-label">Features:</span>
              <span className="detail-value">{bus.features}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Fare per Seat:</span>
              <span className="detail-value price">₹{bus.price}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="seats-section">
        <div className="seats-header">
          <h2>Available Seats</h2>
          <div className="seat-legend">
            <div className="legend-item">
              <span className="legend-box available"></span>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <span className="legend-box booked"></span>
              <span>Booked</span>
            </div>
          </div>
        </div>

        <div className="seats-grid">
          {Array.isArray(seats) && seats.length > 0 ? (
            seats.map((seat) => (
              <button
                key={seat.id}
                onClick={() => handleBook(seat.id)}
                className={`seat-button ${seat.is_booked ? 'booked' : 'available'}`}
                disabled={seat.is_booked}
              >
                <div className="seat-number">{seat.seat_number}</div>
                <div className="seat-status">
                  {seat.is_booked ? "Booked" : "Available"}
                </div>
              </button>
            ))
          ) : (
            <div className="no-seats">
              <div className="no-seats-icon">💺</div>
              <h3>No Seats Available</h3>
              <p>There are currently no seats available for this bus.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusSeats;