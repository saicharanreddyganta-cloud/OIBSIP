import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice.js';
import toast from 'react-hot-toast';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';

export default function HomePage() {
  const dispatch = useDispatch();

  const pizzas = [
    {
      id: 'popular-1',
      name: 'Margherita',
      description: 'Classic pizza with tomato and mozzarella',
      price: 299,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=400&fit=crop',
      rating: 4.5,
      base: { name: 'Classic Base', price: 140 },
      sauce: { name: 'Tomato Sauce', price: 0 },
      cheese: { name: 'Mozzarella', price: 80 },
      veggies: [],
      meat: []
    },
    {
      id: 'popular-2',
      name: 'Pepperoni',
      description: 'Loaded with pepperoni slices',
      price: 349,
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=400&fit=crop',
      rating: 4.7,
      base: { name: 'Classic Base', price: 140 },
      sauce: { name: 'Tomato Sauce', price: 0 },
      cheese: { name: 'Mozzarella', price: 80 },
      veggies: [],
      meat: [{ name: 'Pepperoni', price: 100 }]
    },
    {
      id: 'popular-3',
      name: 'Veggie Supreme',
      description: 'Loaded with fresh vegetables',
      price: 279,
      image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400&h=400&fit=crop',
      rating: 4.3,
      base: { name: 'Thin Crust', price: 150 },
      sauce: { name: 'Tomato Sauce', price: 0 },
      cheese: { name: 'Mozzarella', price: 80 },
      veggies: [
        { name: 'Capsicum', price: 25 },
        { name: 'Onion', price: 20 },
        { name: 'Mushroom', price: 30 },
        { name: 'Corn', price: 30 }
      ],
      meat: []
    },
    {
      id: 'popular-4',
      name: 'BBQ Chicken',
      description: 'Smoky BBQ with grilled chicken',
      price: 329,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop',
      rating: 4.6,
      base: { name: 'Stuffed Crust', price: 250 },
      sauce: { name: 'BBQ Sauce', price: 20 },
      cheese: { name: 'Cheddar', price: 100 },
      veggies: [],
      meat: [{ name: 'Chicken', price: 80 }]
    },
  ];

  const handleBuyPopular = (pizza) => {
    const cartItem = {
      id: `${pizza.id}-${Date.now()}`,
      pizzaName: pizza.name,
      image: pizza.image,
      base: pizza.base,
      sauce: pizza.sauce,
      cheese: pizza.cheese,
      veggies: pizza.veggies,
      meat: pizza.meat,
      quantity: 1,
      price: pizza.price
    };

    dispatch(addToCart(cartItem));
    toast.success(`${pizza.name} added to cart!`);
  };

  return (
    <div className="bg-secondary min-h-screen text-white">
      <Navbar />

      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary to-accent py-20 px-4"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">🍕 Pizza Palace</h1>
          <p className="text-2xl mb-8">Delivering Happiness, One Slice at a Time</p>
          <Link to="/pizza-builder" className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition">
            Build Your Pizza
          </Link>
        </div>
      </motion.section>

      {/* Featured Pizzas */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="py-16 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Popular Pizzas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pizzas.map(pizza => (
              <motion.div
                key={pizza.id}
                whileHover={{ scale: 1.05 }}
                className="bg-white text-secondary rounded-lg overflow-hidden shadow-xl"
              >
                <img src={pizza.image} alt={pizza.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2">{pizza.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{pizza.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-primary">₹{pizza.price}</span>
                    <span className="text-yellow-500">⭐ {pizza.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Custom Pizza Builder CTA */}
      <section className="py-16 px-4 bg-opacity-50">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white bg-opacity-10 border border-white border-opacity-10 rounded-3xl p-10 text-center">
            <h2 className="text-4xl font-bold mb-4">Create Your Own Pizza</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Design your perfect pizza with custom bread, sauce, cheese, veggies, and meat options. Build it your way and add it directly to your cart.
            </p>
            <Link to="/pizza-builder" className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-accent transition inline-flex items-center gap-2">
              Start Custom Pizza Builder
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="py-16 px-4 bg-opacity-50"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 rounded-lg p-6 text-center">
              <p className="text-4xl mb-4">🚚</p>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-300">30 minutes guaranteed delivery</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-6 text-center">
              <p className="text-4xl mb-4">🎯</p>
              <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
              <p className="text-gray-300">Only premium quality ingredients</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-6 text-center">
              <p className="text-4xl mb-4">💳</p>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-300">Safe and encrypted transactions</p>
            </div>
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}
