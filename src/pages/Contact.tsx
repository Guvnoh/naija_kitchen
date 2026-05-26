import type { FormEvent } from 'react'

export default function Contact() {
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    alert('Thank you! We will confirm your reservation shortly.')
  }

  const hours = [
    { day: 'Monday', time: '11:00 AM – 10:00 PM' },
    { day: 'Tuesday', time: '11:00 AM – 10:00 PM' },
    { day: 'Wednesday', time: '11:00 AM – 10:00 PM' },
    { day: 'Thursday', time: '11:00 AM – 10:00 PM' },
    { day: 'Friday', time: '11:00 AM – 11:00 PM' },
    { day: 'Saturday', time: '11:00 AM – 11:00 PM' },
    { day: 'Sunday', time: '12:00 PM – 9:00 PM' },
  ]

  return (
    <section className="contact-page">
      <div className="contact-hero" style={{
        background: `linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&h=500&fit=crop) center/cover`,
      }}>
        <div>
          <h1>Contact Us</h1>
        </div>
      </div>

      <div className="contact-body">
        <div className="contact-card">
          <h3>Visit Us</h3>
          <p><strong>Address:</strong> 27 Naija Avenue, Lekki Phase 1</p>
          <p><strong>Phone:</strong> +1 (555) 789-0123</p>
          <p><strong>Email:</strong> hello@naijakitchen.com</p>

          <h3 style={{ marginTop: '2rem' }}>Hours</h3>
          <div className="hours-grid">
            {hours.map((h) => (
              <>
                <span className="day">{h.day}</span>
                <span className="time">{h.time}</span>
              </>
            ))}
          </div>
        </div>

        <div className="contact-card">
          <h3>Reserve a Table</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input type="text" required />
            <label>Email</label>
            <input type="email" required />
            <label>Phone</label>
            <input type="tel" />
            <label>Details (guests, date, time, requests)</label>
            <textarea rows={5} required />
            <button type="submit" className="btn">Send Reservation</button>
          </form>
        </div>
      </div>
    </section>
  )
}
