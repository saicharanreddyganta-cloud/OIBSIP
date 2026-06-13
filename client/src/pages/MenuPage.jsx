import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';
import { addToCart } from '../redux/cartSlice.js';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaStar, FaSlidersH, FaFire } from 'react-icons/fa';

const POPULAR_PIZZAS = [
  {
    id: 'popular-1',
    name: 'Margherita Pizza',
    description: 'Classic delight with 100% real mozzarella cheese & signature tomato sauce.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=400&fit=crop',
    rating: 4.5,
    base: { name: 'Classic Base', price: 140 },
    sauce: { name: 'Tomato Sauce', price: 0 },
    cheese: { name: 'Mozzarella', price: 80 },
    veggies: [],
    meat: []
  },
  {
    id: 'popular-2',
    name: 'Pepperoni Pizza',
    description: 'Loaded with double layers of spicy pepperoni slices and extra mozzarella.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=400&fit=crop',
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
    description: 'A loaded veggie combo of fresh onions, capsicum, mushroom, corn, and tomatoes.',
    price: 279,
    image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=500&h=400&fit=crop',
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
    name: 'BBQ Chicken Pizza',
    description: 'Smoky BBQ sauce base topped with premium grilled chicken pieces and cheddar cheese.',
    price: 329,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop',
    rating: 4.6,
    base: { name: 'Stuffed Crust', price: 250 },
    sauce: { name: 'BBQ Sauce', price: 20 },
    cheese: { name: 'Cheddar', price: 100 },
    veggies: [],
    meat: [{ name: 'Chicken', price: 80 }]
  }
];

export default function MenuPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
    <div className="bg-secondary min-h-screen text-white flex flex-col justify-between">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-12 w-full flex-grow">
        {/* Banner */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-bold tracking-widest text-sm uppercase bg-primary bg-opacity-10 px-4 py-1.5 rounded-full"
          >
            Freshly Baked
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold mt-3 mb-4"
          >
            Explore Our Pizza Menu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto"
          >
            Choose from our pre-configured chef's specials or use our custom builder to design your perfect custom pizza.
          </motion.p>
        </div>

        {/* Custom Pizza Banner Card */}
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="bg-gradient-to-r from-primary via-orange-600 to-accent rounded-2xl p-8 md:p-10 mb-16 flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black bg-opacity-20 backdrop-blur-[1px] -z-10"></div>
          <div>
            <span className="flex items-center gap-1.5 bg-black bg-opacity-35 text-white font-bold text-xs uppercase px-3 py-1 rounded-full w-fit mb-4">
              <FaFire className="text-amber-400" /> Build Your Dream Pizza
            </span>
            <h2 className="text-3xl font-extrabold mb-2 text-white">Create a Custom Pizza</h2>
            <p className="text-orange-100 max-w-lg">
              Pick your crust, select your favorite signature sauces, choose premium cheeses, and pile on any veggies and meats you like!
            </p>
          </div>
          <button
            onClick={() => navigate('/pizza-builder')}
            className="bg-white text-primary hover:bg-orange-100 px-8 py-4 rounded-xl font-bold transition shadow-lg flex items-center gap-2 whitespace-nowrap"
          >
            <FaSlidersH /> Start Pizza Builder
          </button>
        </motion.div>

        {/* Popular Items section */}
        <div>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="bg-primary p-2.5 rounded-xl"><FaStar className="text-white text-lg" /></span>
            Popular Pizzas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {POPULAR_PIZZAS.map(pizza => (
              <motion.div
                key={pizza.id}
                whileHover={{ y: -6 }}
                className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl overflow-hidden border border-white border-opacity-10 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="relative h-52">
                    <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover" />
                    <span className="absolute top-4 right-4 bg-black bg-opacity-70 text-yellow-400 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1">
                      ★ {pizza.rating}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{pizza.name}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{pizza.description}</p>
                    
                    {/* Ingredients summary */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      <span className="text-xs bg-white bg-opacity-10 px-2 py-0.5 rounded text-gray-300">
                        {pizza.base.name}
                      </span>
                      <span className="text-xs bg-white bg-opacity-10 px-2 py-0.5 rounded text-gray-300">
                        {pizza.sauce.name}
                      </span>
                      <span className="text-xs bg-white bg-opacity-10 px-2 py-0.5 rounded text-gray-300">
                        {pizza.cheese.name}
                      </span>
                      {pizza.meat.map(m => (
                        <span key={m.name} className="text-xs bg-red-500 bg-opacity-15 px-2 py-0.5 rounded text-red-300">
                          {m.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex justify-between items-center border-t border-white border-opacity-5">
                  <span className="text-2xl font-extrabold text-primary">₹{pizza.price}</span>
                  <button
                    onClick={() => handleBuyPopular(pizza)}
                    className="bg-primary hover:bg-accent text-white px-4 py-2.5 rounded-xl font-bold transition flex items-center gap-2 text-sm shadow-md"
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
