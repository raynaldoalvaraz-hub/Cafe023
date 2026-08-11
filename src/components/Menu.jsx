import { useState } from 'react';

// กำหนดไอคอนประจำหมวดหมู่
const categoryIcons = {
  coffee: '☕',
  tea: '🍵',
  bakery: '🥐'
};

const menuData = [
  {
    id: 1,
    name: 'Espresso Hot',
    category: 'coffee',
    price: '60฿',
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    name: 'Iced Latte',
    category: 'coffee',
    price: '75฿',
    img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    name: 'Matcha Green Tea',
    category: 'tea',
    price: '80฿',
    img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    name: 'Thai Milk Tea',
    category: 'tea',
    price: '70฿',
    img: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 5,
    name: 'Croissant',
    category: 'bakery',
    price: '85฿',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 6,
    name: 'Chocolate Cake',
    category: 'bakery',
    price: '95฿',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80'
  },
];

export default function Menu() {
  const [filter, setFilter] = useState('all');

  const filteredMenu = filter === 'all' 
    ? menuData 
    : menuData.filter(item => item.category === filter);

  return (
    <section id="menu" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#4a3525' }}>Our Menu</h2>

      {/* ปุ่มกดเลือกหมวดหมู่ */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '2rem' }}>
        {['all', 'coffee', 'tea', 'bakery'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold',
              backgroundColor: filter === cat ? '#6f4e37' : '#f0e6df',
              color: filter === cat ? '#fff' : '#6f4e37',
              transition: 'all 0.3s ease'
            }}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* แสดงรายการเมนู */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
        {filteredMenu.map((item) => (
          <div
            key={item.id}
            style={{
              border: '1px solid #eee',
              borderRadius: '16px',
              overflow: 'hidden',
              width: '210px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              transition: 'transform 0.2s',
              cursor: 'pointer',
              backgroundColor: '#fff',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            {/* 1. ไอคอน และ ชื่อสินค้า ด้านบน */}
            <div style={{ padding: '1rem 0.8rem 0.5rem 0.8rem' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>
                {categoryIcons[item.category] || '☕'}
              </div>
              <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1rem', color: '#333' }}>{item.name}</h3>
              <p style={{ color: '#e67e22', fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>{item.price}</p>
            </div>

            {/* 2. รูปภาพสินค้า ด้านล่าง */}
            <img 
              src={item.img} 
              alt={item.name} 
              style={{ width: '100%', height: '130px', objectFit: 'cover', marginTop: 'auto' }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}