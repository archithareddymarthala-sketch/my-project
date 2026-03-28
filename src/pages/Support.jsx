import "./Support.css";

function Support() {
  return (
    <div className="support-container">
      <h1>Customer Support</h1>

      <div className="support-grid">

        <div className="support-card">
          <h3>🎫 Ticket Issues</h3>
          <p>Problems with booking or cancellation.</p>
        </div>

        <div className="support-card">
          <h3>💳 Payment Problems</h3>
          <p>Refund or payment failure issues.</p>
        </div>

        <div className="support-card">
          <h3>🚌 Bus Tracking</h3>
          <p>Track your bus live location.</p>
        </div>

        <div className="support-card">
          <h3>🔁 Cancellation</h3>
          <p>Cancel or reschedule your booking.</p>
        </div>

        <div className="support-card">
          <h3>📞 Contact Us</h3>
          <p>Email: support@busbook.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

        <div className="support-card">
          <h3>❓ FAQs</h3>
          <p>Find answers to common questions.</p>
        </div>

      </div>
    </div>
  );
}

export default Support;