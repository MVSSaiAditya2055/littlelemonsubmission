import React, { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: 1,
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.date || !formData.time) {
      setMessage("⚠️ Please fill in all required fields.");
      return;
    }

    setMessage(`✅ Booking confirmed for ${formData.name} on ${formData.date} at ${formData.time}.`);
    setFormData({ name: "", email: "", date: "", time: "", guests: 1 });
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Booking form">
      <label htmlFor="name">Name*</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        aria-required="true"
      />

      <label htmlFor="email">Email*</label>
      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        aria-required="true"
      />

      <label htmlFor="date">Date*</label>
      <input
        type="date"
        id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        aria-required="true"
      />

      <label htmlFor="time">Time*</label>
      <input
        type="time"
        id="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        aria-required="true"
      />

      <label htmlFor="guests">Number of Guests</label>
      <input
        type="number"
        id="guests"
        name="guests"
        min="1"
        max="20"
        value={formData.guests}
        onChange={handleChange}
      />

      <button type="submit">Book Now</button>

      {message && <p role="alert">{message}</p>}
    </form>
  );
}
