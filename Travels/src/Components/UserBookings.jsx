// import axios from "axios";
// import React, { useEffect, useState } from "react";

// const UserBookings = ({ token, userId }) => {
//   const [bookings, setBookings] = useState([]);
//   const [bookingError, setBookingError] = useState(null);

//   useEffect(() => {
//     const fetchBookingDetail = async () => {
//       if (!token || !userId) {
//         return;
//       }
//       try {
//         const res = await axios.get(
//           `http://localhost:8000/api/user/${userId}/bookings/`,
//           {
//             headers: {
//               Authorization: `Token ${token}`,
//             },
//           }
//         );
//         console.log("dataaaa:", res.data);
//         setBookings(res.data);
//       } catch (error) {
//         console.log("fetching user details faild", error);
//         setBookingError(error.res?.data?.message);
//       }
//     };
//     fetchBookingDetail();
//   }, [userId, token]);

//   return (
//     <div>
//       {bookings.map((item) => {
//         return (
//           <div style={{border:"2px solid black", margin:"20px", padding:"10px", width:"max-content"}}>
//             <p>user name : {item.user}</p>
//             <p>bus : {item.bus}</p>
//             <p>seat : {item.seat}</p>
//             <p>time : {item.booking_time}</p>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default UserBookings;

import axios from "axios";
import React, { useEffect, useState } from "react";
import "./UserBookings.css"; // Import the CSS file

const UserBookings = ({ token, userId }) => {
  const [bookings, setBookings] = useState([]);
  const [bookingError, setBookingError] = useState(null);

  useEffect(() => {
    const fetchBookingDetail = async () => {
      if (!token || !userId) return;

      try {
        const res = await axios.get(
          `http://localhost:8000/api/user/${userId}/bookings/`,
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );
        console.log("Fetched bookings:", res.data);
        setBookings(res.data);
      } catch (error) {
        console.error("Fetching user bookings failed:", error);
        setBookingError(error.response?.data?.message || "Failed to fetch bookings");
      }
    };
    fetchBookingDetail();
  }, [userId, token]);

  return (
    <div className="user-bookings-container">
      <h2>Your Bookings</h2>
      {bookingError && <p className="error-message">{bookingError}</p>}

      {bookings.length === 0 ? (
        <p className="no-bookings">No bookings found.</p>
      ) : (
        bookings.map((item, index) => (
          <div className="booking-card" key={index}>
            <p><strong>User:</strong> {item.user}</p>
            <p><strong>Bus:</strong> {item.bus}</p>
            <p><strong>Seat:</strong> {item.seat}</p>
            <p><strong>Booking Time:</strong> {new Date(item.booking_time).toLocaleString()}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default UserBookings;
