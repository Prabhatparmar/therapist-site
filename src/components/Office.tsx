import officeImg from "../assets/WhatsApp Image 2026-02-04 at 11.14.44 AM (1).jpeg";

const Office = () => {
  return (
    <section className="office">
      <div className="container office-grid">
        <div>
          <h2>Office & Telehealth</h2>
          <p>123th Street 45 W, Santa Monica, CA 90401</p>
          <p>
            In-person therapy in Santa Monica and secure telehealth sessions
            across California.
          </p>
        </div>

        <img src={officeImg} alt="Therapy office in Santa Monica" />
      </div>
    </section>
  );
};

export default Office;
