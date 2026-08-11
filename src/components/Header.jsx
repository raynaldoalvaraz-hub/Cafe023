export default function Header() {
  return (
    <header
      style={{
        width: '100%',
        padding: '1rem 3rem',
        backgroundColor: 'rgba(74, 53, 37, 0.92)', // โทนน้ำตาลกาแฟเข้ม อบอุ่น
        backdropFilter: 'blur(10px)', // เอฟเฟกต์กระจกใส
        color: '#fff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        boxSizing: 'border-box'
      }}
    >
      {/* โลโก้ร้าน */}
      <a
        href="#hero"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: '#fff',
          fontSize: '1.4rem',
          fontWeight: 'bold',
          letterSpacing: '1px'
        }}
      >
        <span style={{ fontSize: '1.8rem' }}>☕</span>
        <span style={{ fontFamily: 'Georgia, serif', color: '#f3e5ab' }}>
          CAFE <span style={{ color: '#fff', fontWeight: '300' }}>HOUSE</span>
        </span>
      </a>

      {/* เมนูนำทาง */}
      <nav style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
        {[
          { name: 'หน้าแรก', href: '#hero' },
          { name: 'เกี่ยวกับเรา', href: '#about' },
          { name: 'เมนู', href: '#menu' },
          { name: 'ติดต่อ', href: '#contact' },
        ].map((link, index) => (
          <a
            key={index}
            href={link.href}
            style={{
              color: '#e0d6cc',
              textDecoration: 'none',
              fontWeight: '500',
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              position: 'relative',
              padding: '4px 0'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#fff';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#e0d6cc';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {link.name}
          </a>
        ))}

        {/* ปุ่มสั่งซื้อ/จองโต๊ะ สไตล์พรีเมียม */}
        <a
          href="#menu"
          style={{
            padding: '8px 20px',
            backgroundColor: '#e67e22',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '25px',
            fontWeight: 'bold',
            fontSize: '0.9rem',
            boxShadow: '0 4px 10px rgba(230, 126, 34, 0.3)',
            transition: 'all 0.3s ease',
            marginLeft: '10px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#d35400';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#e67e22';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          สั่งเลย
        </a>
      </nav>
    </header>
  );
}