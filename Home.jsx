import "./Home.css";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Your Health Is Our Priority</h1>
          <p>
            Professional healthcare services with experienced doctors and
            modern facilities.
          </p>

          <button>Book Appointment</button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=600"
            alt="doctor"
          />
        </div>
      </section>

      <section className="services">
        <h2>Our Services</h2>

        <div className="cards">
          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400"
              alt=""
            />
            <h3>Consultation</h3>
            <p>Expert doctors available 24/7.</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400"
              alt=""
            />
            <h3>Health Checkup</h3>
            <p>Complete body health packages.</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400"
              alt=""
            />
            <h3>Emergency Care</h3>
            <p>Immediate emergency treatment.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;