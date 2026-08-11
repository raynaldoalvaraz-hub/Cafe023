export default function About() {
  return (
    <section id="about" style={styles.section}>
      <h2 style={styles.sectionTitle}>About Cafe</h2>
      <div style={styles.aboutContent}>
        <h3 style={{ marginTop: 0 }}>Qoofe</h3>
        <p style={styles.textLight}><strong>ที่ตั้ง:</strong> อ.เมือง จ.สระบุรี</p>
        <p style={styles.textLight}>
          <strong>จุดเด่น:</strong> กาแฟ Speciality เมล็ดคั่วเอง บรรยากาศเงียบสงบเหมาะแก่การทำงาน
        </p>
        <p style={styles.aboutDescription}>
          ร้านกาแฟสไตล์มินิมอลที่เน้นความโปร่ง สบาย และเป็นกันเอง คัดสรรเมล็ดกาแฟคุณภาพเยี่ยมจากเกษตรกรไทยและต่างประเทศ พร้อมเสิร์ฟคู่กับเบเกอรี่อบใหม่สดทุกวัน ให้คุณได้ผ่อนคลายในวันสบาย ๆ
        </p>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '4rem 2rem',
    maxWidth: '800px',
    margin: '0 auto'
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#4a3525'
  },
  aboutContent: {
    backgroundColor: '#fdfdfd',
    padding: '2rem',
    borderRadius: '8px',
    border: '1px solid #eee'
  },
  textLight: {
    color: '#666666',
    margin: '0.25rem 0'
  },
  aboutDescription: {
    marginTop: '1rem',
    lineHeight: '1.6'
  }
};