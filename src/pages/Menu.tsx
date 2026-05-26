const categories = [
  {
    name: 'Small Chops',
    bg: 'https://images.unsplash.com/photo-1709549774125-1a3e32541201?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNtYWxsJTIwY2hvcHN8ZW58MHx8MHx8fDA%3D',
    items: [
      { name: 'Puff Puff', price: '$8', desc: 'Deep-fried sweet dough balls dusted with cinnamon sugar', img: 'https://images.unsplash.com/photo-1665833613236-7c1d087463b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHVmZiUyMHB1ZmZ8ZW58MHx8MHx8fDA%3D' },
      { name: 'Akara', price: '$9', desc: 'Crispy bean fritters with peppers and onions, served with fresh salsa', img: 'https://i.pinimg.com/1200x/a9/3c/87/a93c8711aae3cd668d56fb0bb5a26fa7.jpg' },
      { name: 'Moi Moi', price: '$10', desc: 'Steamed bean pudding with fish, eggs, and bell peppers', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=250&fit=crop' },
    ],
  },
  {
    name: 'Mains',
    bg: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=1100&h=300&fit=crop',
    items: [
      { name: 'Jollof Rice & Chicken', price: '$18', desc: 'Celebration-style rice with herb-roasted chicken, plantain, and coleslaw', img: 'https://i.pinimg.com/736x/fc/6c/cf/fc6ccf6314f207173840e9e368cc20b0.jpg' },
      { name: 'Egusi Soup & Pounded Yam', price: '$16', desc: 'Rich melon seed soup with assorted meat, served with smooth pounded yam', img: 'https://i.pinimg.com/736x/0b/fa/5f/0bfa5f5595843b5bb8501c856bba2f73.jpg' },
      { name: 'Oxtail Pepper Soup', price: '$20', desc: 'Spiced oxtail broth with uziza leaves — warm, bold, and deeply flavorful', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=250&fit=crop' },
      { name: 'Ofada Rice & Ayamase', price: '$17', desc: 'Local brown rice with green pepper sauce (Ayamase) and fried plantain', img: 'https://i.pinimg.com/1200x/85/88/c4/8588c43bcc2e62eea09937b22ca63646.jpg' },
    ],
  },
  {
    name: 'Grills',
    bg: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1100&h=300&fit=crop',
    items: [
      { name: 'Suya (Beef)', price: '$14', desc: 'Spiced beef skewers grilled over open flame with yaji peanut spice mix', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=250&fit=crop' },
      { name: 'Grilled Tilapia', price: '$22', desc: 'Whole tilapia marinated in herbs and Scotch bonnet, served with jollof rice', img: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=250&fit=crop' },
      { name: 'Asun', price: '$17', desc: 'Smoky grilled goat meat sautéed with bell peppers, onions, and habanero', img: 'https://i.pinimg.com/736x/88/ed/d3/88edd30291cf5e3f0f3d4df9bc9114c9.jpg' },
    ],
  },
  {
    name: 'Desserts & Drinks',
    bg: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=1100&h=300&fit=crop',
    items: [
      { name: 'Zobo', price: '$5', desc: 'Chilled hibiscus tea infused with ginger, pineapple, and cloves', img: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=250&fit=crop' },
      { name: 'Chapman', price: '$7', desc: 'Nigerian mocktail with Grenadine, Angostura bitters, and fresh fruits',  img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=250&fit=crop'},
      { name: 'Chin Chin', price: '$6', desc: 'Crunchy fried pastry bites glazed with honey and citrus zest', img: 'https://i.pinimg.com/1200x/98/a3/b1/98a3b13a9c633efd38d77df657b9702e.jpg' },
    ],
  },
]

export default function Menu() {
  return (
    <section className="menu-page">
      <div className="menu-hero" style={{
        background: `linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&h=500&fit=crop) center/cover`,
      }}>
        <div>
          <h1>Our Menu</h1>
          <p>Bold Nigerian flavors, made with love</p>
        </div>
      </div>

      <div className="menu-body">
        {categories.map((cat) => (
          <div key={cat.name} className="menu-category">
            <div className="category-header" style={{ backgroundImage: `url(${cat.bg})` }}>
              <h2>{cat.name}</h2>
            </div>
            <div className="menu-grid">
              {cat.items.map((item) => (
                <div key={item.name} className="menu-card">
                  <div className="menu-card-img" style={{ backgroundImage: `url(${item.img})` }} />
                  <div className="menu-card-body">
                    <h3>{item.name}</h3>
                    <div className="price">{item.price}</div>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
