export default function About() {
  return (
    <>
      <section className="about-hero" style={{
        background: `linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&h=600&fit=crop) center/cover`,
      }}>
        <div>
          <h1>Our Story</h1>
        </div>
      </section>

      <section className="section">
        <div className="story-grid">
          <div className="story-images">
            <div className="story-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop)`,
            }} />
            <div className="story-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=300&h=300&fit=crop)`,
            }} />
            <div className="story-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=300&h=300&fit=crop)`,
            }} />
          </div>
          <div className="story-text">
            <h2>Bringing Naija to <span>your plate</span></h2>
            <p className="section-sub" style={{ textAlign: 'left' }}>Since 2005</p>
            <p>
              Naija Kitchen was born from a deep love for the bold, vibrant flavors of
              Nigerian home cooking. What started as a small family pop-up has grown
              into a beloved restaurant where every dish tells a story.
            </p>
            <p>
              From our grandmother's Jollof recipe to the perfect suya spice blend,
              every plate is a celebration of Nigeria's rich culinary heritage. We
              source the freshest ingredients and import authentic spices straight
              from West Africa.
            </p>
            <p>
              Whether you're gathering with family for a Sunday lunch or introducing
              a friend to pounded yam for the first time — we're here to make it
              unforgettable.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-wide" style={{ background: '#f0ebe3' }}>
        <h2>More Than Just <span>Food</span></h2>
        <p className="section-sub">The complete Naija Kitchen experience</p>
        <div className="offering-grid">
          <div className="offering-card">
            <div className="offering-img" style={{
              backgroundImage: `url(https://i.pinimg.com/1200x/63/11/76/631176bcd75cbba0015a3475c94d7fac.jpg)`,
            }} />
            <div className="offering-card-body">
              <h3>Private Events</h3>
              <p>Celebrate with custom catering and our famous party Jollof</p>
            </div>
          </div>
          <div className="offering-card">
            <div className="offering-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop)`,
            }} />
            <div className="offering-card-body">
              <h3>Live Music</h3>
              <p>Afrobeats and highlife every Friday and Saturday night</p>
            </div>
          </div>
          <div className="offering-card">
            <div className="offering-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=250&fit=crop)`,
            }} />
            <div className="offering-card-body">
              <h3>Cooking Classes</h3>
              <p>Learn to make your favorite Nigerian dishes from our chefs</p>
            </div>
          </div>
          <div className="offering-card">
            <div className="offering-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=250&fit=crop)`,
            }} />
            <div className="offering-card-body">
              <h3>Outdoor Seating</h3>
              <p>Enjoy your meal on our lush garden terrace</p>
            </div>
          </div>
          <div className="offering-card">
            <div className="offering-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=400&h=250&fit=crop)`,
            }} />
            <div className="offering-card-body">
              <h3>Free Delivery</h3>
              <p>Within 5 miles on orders over $30</p>
            </div>
          </div>
          <div className="offering-card">
            <div className="offering-img" style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=400&h=250&fit=crop)`,
            }} />
            <div className="offering-card-body">
              <h3>Authentic Recipes</h3>
              <p>Traditional methods passed down through generations</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
