"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    subject: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    if (!form.name || !form.email || !form.contact || !form.subject) {
      setErrorMsg("Please fill all required fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data?.error || "Failed to send message.");
      }

      setSuccessVisible(true);
      setForm({
        name: "",
        email: "",
        contact: "",
        subject: "",
        reason: "",
      });

      setTimeout(() => setSuccessVisible(false), 4000);
    } catch (err) {
      console.error("Contact form error:", err);
      setErrorMsg(err.message || "Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            value={form.name}
            onChange={onChange}
            type="text"
            id="name"
            name="name"
            placeholder="e.g. Rajesh Patel"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            value={form.email}
            onChange={onChange}
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            required
          />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="contact">Contact Number *</label>
          <input
            value={form.contact}
            onChange={onChange}
            type="tel"
            id="contact"
            name="contact"
            placeholder="+91 98XXX XXXXX"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="subject">Subject *</label>
          <input
            value={form.subject}
            onChange={onChange}
            type="text"
            id="subject"
            name="subject"
            placeholder="Home Order / Bulk Inquiry"
            required
          />
        </div>
      </div>

      <div className="form-group full-width">
        <label htmlFor="reason">Message (Optional)</label>
        <textarea
          value={form.reason}
          onChange={onChange}
          id="reason"
          name="reason"
          rows="5"
          placeholder="Tell us the pack size, quantity, or city for delivery..."
        ></textarea>
      </div>

      <button type="submit" className="btn" disabled={loading}>
        <Send size={16} />
        {loading ? "Sending..." : "Send Message"}
      </button>

      {errorMsg && <div className="error-box">{errorMsg}</div>}

      {successVisible && (
        <div className="success-box" role="status" aria-live="polite">
          <strong>Thank you!</strong> Your message has been sent. We will
          contact you soon.
        </div>
      )}
    </form>
  );
}
