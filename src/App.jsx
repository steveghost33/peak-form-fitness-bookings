import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import BookingFlow from "./components/BookingFlow.jsx";
import LeadCapture from "./components/LeadCapture.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="min-h-screen text-slate-50 gradient-bg">
      <Header />
      <main className="pt-20">
        <Hero />
        <Services />
        <BookingFlow />
        <LeadCapture />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;


