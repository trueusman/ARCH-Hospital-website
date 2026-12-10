import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Doctors from './components/Doctors.jsx';
import Facilities from './components/Facilities.jsx';
import Booking from './components/Booking.jsx';
import Message from './components/Message.jsx';
import Contact from './components/Contact.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import Loader from './components/Loader.jsx';
import ComingSoon from './components/ComingSoon.jsx';
import useNotes from './components/useNotes.js';

export default function App() {
  useNotes();
  return (
    <>
      <Loader />
      <Header />
      <Hero />
      <About />
      <Services />
      <Doctors />
      <Facilities />
      <Booking />
      <Message />
      <Contact />
      <Faq />
      <Footer />
      <ComingSoon />
    </>
  );
}
