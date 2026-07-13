import React from 'react'

const Homepage = () => {
  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1500&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="card shadow-lg border-0 text-center p-4"
        style={{
          maxWidth: "700px",
          backgroundColor: "rgba(255,255,255,0.9)",
          borderRadius: "20px"
        }}>

        <div className="card-body">

          <h1 className="display-4 text-primary">
            ✈️ Flight Management System
          </h1>

          <p className="lead mt-3">
            Welcome to the Flight Management Application.
          </p>

          <p className="text-muted">
            Manage flights, schedules, destinations, and passenger
            information with ease through a simple and modern interface.
          </p>

          <hr />

          <div className="d-flex justify-content-center gap-3 mt-4">

            <button className="btn btn-primary btn-lg">
              View Flights
            </button>

            <button className="btn btn-outline-primary btn-lg">
              Add Flight
            </button>

          </div>

          <div className="mt-4 text-secondary">
            <small>Safe • Fast • Reliable ✈️</small>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Homepage