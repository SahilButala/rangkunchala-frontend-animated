import MainLayout from './layouts/MainLayout.jsx';
import Preloader from './components/Preloader/Preloader.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Services from './components/Services/Services.jsx';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs.jsx';
import Gallery from './components/Gallery/Gallery.jsx';
import Contact from './components/Contact/Contact.jsx';

export default function App() {
  return (
    <>
      <Preloader />
      <MainLayout>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Contact />
      </MainLayout>
    </>
  );
}
