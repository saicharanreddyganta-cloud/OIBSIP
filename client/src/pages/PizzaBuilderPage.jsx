import PizzaBuilder from '../components/Pizza/PizzaBuilder.jsx';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';

export default function PizzaBuilderPage() {
  return (
    <div className="bg-secondary min-h-screen text-white">
      <Navbar />
      <main className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <PizzaBuilder />
        </div>
      </main>
      <Footer />
    </div>
  );
}
