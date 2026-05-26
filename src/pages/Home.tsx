import { Link } from 'react-router-dom'

const gallery = [
  { url: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&h=600&fit=crop', label: 'Vegetable soup' },
  { url: 'https://i.pinimg.com/736x/0b/fa/5f/0bfa5f5595843b5bb8501c856bba2f73.jpg', label: 'Egusi Soup' },
  { url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', label: 'Suya' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop', label: 'Pepper Soup' },
  { url: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=300&fit=crop', label: 'Grilled Tilapia' },
  { url: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop', label: 'Spaghetti' },
]

export default function Home() {
  return (
    <>
      <section className="hero" style={{
        background: `linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&h=900&fit=crop) center/cover`,
      }}>
        <div className="hero-content">
          <span className="tag">Authentic Nigerian Cuisine</span>
          <h1>Welcome to<br />Naija Kitchen</h1>
          <p>Bold West African flavors, crafted with tradition and served with soul.</p>
          <Link to="/menu" className="btn">Explore Our Menu</Link>
        </div>
      </section>

      <section className="section">
        <h2>From Our <span>Kitchen</span></h2>
        <p className="section-sub">A taste of every region of Nigeria</p>
        <div className="gallery">
          {gallery.map((img) => (
            <div key={img.label} className="gallery-item" style={{ backgroundImage: `url(${img.url})` }}>
              <div className="overlay">{img.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-wide" style={{ background: '#f0ebe3' }}>
        <div className="features">
          <div className="feature">
            <div className="feature-img" style={{
              backgroundImage: `url(https://i.pinimg.com/736x/fc/6c/cf/fc6ccf6314f207173840e9e368cc20b0.jpg)`,
            }} />
            <div className="feature-text">
              <h3>Party Jollof Rice</h3>
              <p>
                Our signature Jollof is slow-cooked in rich tomato & pepper stew with
                aromatic spices and smoky flavors. Served with your choice of chicken,
                beef, or fish — just like grandmother used to make.
              </p>
              <Link to="/menu" className="btn">View Full Menu</Link>
            </div>
          </div>

          <div className="feature reverse">
            <div className="feature-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=500&fit=crop)`,
            }} />
            <div className="feature-text">
              <h3>Suya — Street Food Royalty</h3>
              <p>
                Tender beef skewers coated in our house yaji spice blend — ground
                peanuts, ginger, paprika, and Scotch bonnet. Grilled to perfection
                over open flame and served with sliced onions and tomatoes.
              </p>
              <Link to="/menu" className="btn">View Full Menu</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Reserve Your Table</h2>
        <p>Book now and enjoy a complimentary welcome drink on arrival.</p>
        <Link to="/contact" className="btn">Make a Reservation</Link>
      </section>
    </>
  )
}
