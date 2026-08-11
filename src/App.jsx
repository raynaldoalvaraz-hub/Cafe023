import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx'; // เติม .jsx เข้าไปตรงนี้
import About from './components/About.jsx';
import Menu from './components/Menu.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', color: '#333333', scrollBehavior: 'smooth' }}>
      <Header />
      <Hero />
      <About />
      <Menu />
      <Contact />
      <Footer />
    </div>
  );
}