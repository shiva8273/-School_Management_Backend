// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// const BusList = () => {
//     const [ Buses,setBuses] = useState([])

//     useEffect(()=> {
//         const fetchbuses = async() => {
//             try {
//                 const res = await axios.get("http://localhost:8000/api/buses/")
//                 setBuses(res.data)
//             } catch (error) {
//                 console.log("error in fetching buses",error)
                
//             }
//         }
//         fetchbuses()
//     },[])
//     console.log("busesList", Buses)

//       const navigate = useNavigate()

//     const handleViewSeats = (id) => {
//     navigate(`/bus/${id}`)
//     }

//   return (
//    <div>
//   {Buses.map((bus) => (
//     <div key={bus.id} style={{ marginBottom: '20px' }}>
//       <h3>{bus.bus_name} ({bus.number})</h3>
//       <p>
//         Route: {bus.origin} → {bus.destination}
//       </p>
//       <p>Features: {bus.features}</p>
//       <p>Price: ₹{bus.price}</p>
//         <button onClick={()=> handleViewSeats(bus.id)}>View Seats</button>
//       {/* <div>
//         <h4>Seats:</h4>
//         {bus.seats.length > 0 ? (
//           bus.seats.map((seat) => (
//             <p key={seat.id}>Seat Number: {seat.seat_number}</p>
//           ))
//         ) : (
//           <p>No seats available</p>
//         )}
//       </div> */}
//     </div>
//   ))}
// </div>

//   )
// }

// export default BusList
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './BusList.css'

const BusList = () => {
    const [Buses, setBuses] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchbuses = async() => {
            try {
                const res = await axios.get("http://localhost:8000/api/buses/")
                setBuses(res.data)
                setLoading(false)
            } catch (error) {
                console.log("error in fetching buses", error)
                setLoading(false)
            }
        }
        fetchbuses()
    }, [])

    const navigate = useNavigate()

    const handleViewSeats = (id) => {
        navigate(`/bus/${id}`)
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading buses...</p>
            </div>
        )
    }

    return (
        <div className="bus-list-container">
            <div className="header">
                <h1>Available Buses</h1>
                <p className="subtitle">Choose your preferred bus for a comfortable journey</p>
            </div>

            <div className="buses-grid">
                {Buses.length > 0 ? (
                    Buses.map((bus) => (
                        <div key={bus.id} className="bus-card">
                            <div className="bus-card-header">
                                <div className="bus-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8M8 11h8m-8 4h8m4-10v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2z" />
                                    </svg>
                                </div>
                                <div className="bus-title">
                                    <h3>{bus.bus_name}</h3>
                                    <span className="bus-number">{bus.number}</span>
                                </div>
                            </div>

                            <div className="bus-card-body">
                                <div className="route-info">
                                    <div className="location">
                                        <span className="location-dot origin"></span>
                                        <span className="location-name">{bus.origin}</span>
                                    </div>
                                    <div className="route-line">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                    <div className="location">
                                        <span className="location-dot destination"></span>
                                        <span className="location-name">{bus.destination}</span>
                                    </div>
                                </div>

                                <div className="bus-features">
                                    <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>{bus.features}</span>
                                </div>

                                <div className="bus-footer">
                                    <div className="price-section">
                                        <span className="price-label">Starting from</span>
                                        <span className="price">₹{bus.price}</span>
                                    </div>
                                    <button 
                                        className="view-seats-btn" 
                                        onClick={() => handleViewSeats(bus.id)}
                                    >
                                        View Seats
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-buses">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3>No buses available</h3>
                        <p>Please check back later for available buses</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default BusList