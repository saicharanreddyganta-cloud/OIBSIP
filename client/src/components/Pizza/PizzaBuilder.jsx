import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/cartSlice.js';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const BASES = [
  { name: 'Thin Crust', price: 150, image: 'https://img.icons8.com/fluency/96/pizza.png' },
  { name: 'Cheese Burst', price: 200, image: 'https://img.icons8.com/fluency/96/cheese.png' },
  { name: 'Wheat Base', price: 160, image: 'https://img.icons8.com/fluency/96/wheat.png' },
  { name: 'Classic Base', price: 140, image: 'https://img.icons8.com/fluency/96/pizza.png' },
  { name: 'Stuffed Crust', price: 250, image: 'https://img.icons8.com/fluency/96/pizza.png' },
];

const SAUCES = [
  { name: 'Tomato Sauce', price: 0, image: 'https://img.icons8.com/fluency/96/tomato.png' },
  { name: 'BBQ Sauce', price: 20, image: 'https://img.icons8.com/fluency/96/ketchup-bottle.png' },
  { name: 'Pesto Sauce', price: 30, image: 'https://img.icons8.com/fluency/96/basil.png' },
  { name: 'Garlic Sauce', price: 25, image: 'https://img.icons8.com/fluency/96/garlic.png' },
  { name: 'Spicy Sauce', price: 20, image: 'https://img.icons8.com/fluency/96/chili-pepper.png' },
];

const CHEESES = [
  { name: 'Mozzarella', price: 80, image: 'https://img.icons8.com/fluency/96/cheese.png' },
  { name: 'Cheddar', price: 100, image: 'https://img.icons8.com/fluency/96/cheese.png' },
  { name: 'Parmesan', price: 120, image: 'https://img.icons8.com/fluency/96/cheese.png' },
  { name: 'Cheese Blend', price: 140, image: 'https://img.icons8.com/fluency/96/cheese.png' },
];

const VEGGIES = [
  { name: 'Onion', price: 20, image: 'https://img.icons8.com/fluency/96/onion.png' },
  { name: 'Capsicum', price: 25, image: 'https://img.icons8.com/fluency/96/green-pepper.png' },
  { name: 'Mushroom', price: 30, image: 'https://img.icons8.com/fluency/96/mushroom.png' },
  { name: 'Corn', price: 30, image: 'https://img.icons8.com/fluency/96/corn.png' },
  { name: 'Jalapeno', price: 35, image: 'https://img.icons8.com/fluency/96/jalapeno.png' },
  { name: 'Pineapple', price: 50, image: 'https://img.icons8.com/fluency/96/pineapple.png' },
  { name: 'Tomato', price: 15, image: 'https://img.icons8.com/fluency/96/tomato.png' },
  { name: 'Olives', price: 40, image: 'https://img.icons8.com/fluency/96/olive.png' },
];

const MEATS = [
  { name: 'Chicken', price: 80, image: 'https://img.icons8.com/fluency/96/chicken.png' },
  { name: 'Mutton', price: 140, image: 'https://img.icons8.com/fluency/96/meat.png' },
  { name: 'Sausage', price: 90, image: 'https://img.icons8.com/fluency/96/sausage.png' },
  { name: 'Paneer', price: 70, image: 'https://img.icons8.com/fluency/96/cheese.png' },
];

export default function PizzaBuilder() {
  const [step, setStep] = useState(1);
  const [selectedBase, setSelectedBase] = useState(BASES[0]);
  const [selectedSauce, setSelectedSauce] = useState(SAUCES[0]);
  const [selectedCheese, setSelectedCheese] = useState(CHEESES[0]);
  const [selectedVeggies, setSelectedVeggies] = useState([]);
  const [selectedMeats, setSelectedMeats] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  const selectedToppings = [...selectedVeggies, ...selectedMeats];
  const previewToppingPieces = selectedToppings.flatMap((topping, toppingIndex) => {
    const pieceCount = 4;
    return Array.from({ length: pieceCount }, (_, pieceIndex) => ({
      id: `${topping.name}-${toppingIndex}-${pieceIndex}`,
      topping,
      index: toppingIndex * pieceCount + pieceIndex,
      pieceIndex,
    }));
  });

  const getToppingStyle = (index) => {
    const angle = ((index * 47) % 360) * (Math.PI / 180);
    const distance = 14 + ((index % 5) * 4);
    const x = 50 + Math.cos(angle) * distance;
    const y = 48 + Math.sin(angle) * distance;
    const rotate = (index * 29) % 360;

    return {
      top: `${y}%`,
      left: `${x}%`,
      rotate,
    };
  };

  const pizzaBaseColors = {
    'Thin Crust': 'from-yellow-100 to-yellow-200',
    'Cheese Burst': 'from-yellow-200 to-amber-200',
    'Wheat Base': 'from-amber-100 to-amber-200',
    'Classic Base': 'from-slate-100 to-slate-200',
    'Stuffed Crust': 'from-orange-100 to-orange-200',
  };

  const sauceClasses = {
    'Tomato Sauce': 'bg-red-500/30',
    'BBQ Sauce': 'bg-orange-700/30',
    'Pesto Sauce': 'bg-emerald-500/20',
    'Garlic Sauce': 'bg-white/70',
    'Spicy Sauce': 'bg-orange-500/25',
  };

  const cheeseClasses = {
    Mozzarella: 'bg-yellow-200/70',
    Cheddar: 'bg-orange-200/70',
    Parmesan: 'bg-amber-100/70',
    'Cheese Blend': 'bg-yellow-300/70',
  };

  const calculatePrice = () => {
    let total = selectedBase.price + selectedSauce.price + selectedCheese.price;
    total += selectedVeggies.reduce((sum, v) => sum + v.price, 0);
    total += selectedMeats.reduce((sum, m) => sum + m.price, 0);
    return total * quantity;
  };

  const toggleVeggie = (veggie) => {
    setSelectedVeggies(prev =>
      prev.find(v => v.name === veggie.name)
        ? prev.filter(v => v.name !== veggie.name)
        : [...prev, veggie]
    );
  };

  const toggleMeat = (meat) => {
    setSelectedMeats(prev =>
      prev.find(m => m.name === meat.name)
        ? prev.filter(m => m.name !== meat.name)
        : [...prev, meat]
    );
  };

  const handleAddToCart = () => {
    const pizza = {
      id: `pizza-${Date.now()}`,
      pizzaName: 'Custom Pizza',
      image: selectedBase.image,
      base: selectedBase,
      sauce: selectedSauce,
      cheese: selectedCheese,
      veggies: selectedVeggies,
      meat: selectedMeats,
      quantity,
      price: calculatePrice() / quantity,
    };

    dispatch(addToCart(pizza));
    toast.success('Pizza added to cart!');
    setStep(1);
    setSelectedBase(BASES[0]);
    setSelectedSauce(SAUCES[0]);
    setSelectedCheese(CHEESES[0]);
    setSelectedVeggies([]);
    setSelectedMeats([]);
    setQuantity(1);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-xl p-8 max-w-6xl mx-auto">
      <div className="md:flex md:gap-8">
        <div className="md:flex-1">
          <h2 className="text-3xl font-bold text-secondary mb-4">🍕 Build Your Pizza</h2>
          <p className="text-gray-500 mb-8">
            Choose your favorite bread, sauces, cheeses and toppings. The animated preview will update every time you add or remove ingredients.
          </p>

          <div className="mb-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
              {['Bread', 'Sauce', 'Cheese', 'Veggies', 'Meat'].map((label, index) => (
                <button
                  key={label}
                  onClick={() => setStep(index + 1)}
                  className={`px-4 py-3 text-sm md:text-base rounded-2xl font-semibold transition shadow-sm ${
                    step === index + 1 ? 'bg-primary text-white shadow-primary/30' : 'bg-gray-100 text-secondary hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {step === 1 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Choose Your Bread</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {BASES.map(base => {
                    const selected = selectedBase.name === base.name;
                    return (
                      <motion.button
                        key={base.name}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedBase(base)}
                        className={`relative p-4 rounded-3xl border-2 transition overflow-hidden text-left ${
                          selected
                            ? 'border-primary bg-primary bg-opacity-15 shadow-[0_10px_30px_rgba(59,130,246,0.12)]'
                            : 'border-gray-300 bg-white hover:border-primary'
                        }`}
                      >
                        {selected && (
                          <div className="absolute top-3 right-3 text-primary">
                            <FaCheckCircle className="w-5 h-5" />
                          </div>
                        )}
                        <img
                          src={base.image}
                          alt={base.name}
                          className="w-full h-28 md:h-32 object-cover rounded-2xl mb-3"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://img.icons8.com/fluency/96/pizza.png'; }}
                        />
                        <p className="font-semibold text-secondary mb-1">{base.name}</p>
                        <p className="text-primary font-semibold">₹{base.price}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Choose Your Sauce</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {SAUCES.map(sauce => {
                    const selected = selectedSauce.name === sauce.name;
                    return (
                      <motion.button
                        key={sauce.name}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedSauce(sauce)}
                        className={`relative p-4 rounded-3xl border-2 transition overflow-hidden text-left ${
                          selected
                            ? 'border-primary bg-primary bg-opacity-15 shadow-[0_10px_30px_rgba(59,130,246,0.12)]'
                            : 'border-gray-300 bg-white hover:border-primary'
                        }`}
                      >
                        {selected && (
                          <div className="absolute top-3 right-3 text-primary">
                            <FaCheckCircle className="w-5 h-5" />
                          </div>
                        )}
                        <img
                          src={sauce.image}
                          alt={sauce.name}
                          className="w-full h-28 md:h-32 object-cover rounded-2xl mb-3"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://img.icons8.com/fluency/96/tomato.png'; }}
                        />
                        <p className="font-semibold text-secondary mb-1">{sauce.name}</p>
                        <p className="text-primary font-semibold">+₹{sauce.price}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Choose Your Cheese</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {CHEESES.map(cheese => {
                    const selected = selectedCheese.name === cheese.name;
                    return (
                      <motion.button
                        key={cheese.name}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedCheese(cheese)}
                        className={`relative p-4 rounded-3xl border-2 transition overflow-hidden text-left ${
                          selected
                            ? 'border-primary bg-primary bg-opacity-15 shadow-[0_10px_30px_rgba(59,130,246,0.12)]'
                            : 'border-gray-300 bg-white hover:border-primary'
                        }`}
                      >
                        {selected && (
                          <div className="absolute top-3 right-3 text-primary">
                            <FaCheckCircle className="w-5 h-5" />
                          </div>
                        )}
                        <img
                          src={cheese.image}
                          alt={cheese.name}
                          className="w-full h-28 md:h-32 object-cover rounded-2xl mb-3"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://img.icons8.com/fluency/96/cheese.png'; }}
                        />
                        <p className="font-semibold text-secondary mb-1">{cheese.name}</p>
                        <p className="text-primary font-semibold">+₹{cheese.price}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Add Veggie Toppings</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {VEGGIES.map(veggie => {
                    const selected = selectedVeggies.find(v => v.name === veggie.name);
                    return (
                      <motion.button
                        key={veggie.name}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => toggleVeggie(veggie)}
                        className={`relative p-4 rounded-3xl border-2 transition overflow-hidden text-left ${
                          selected
                            ? 'border-primary bg-primary bg-opacity-15 shadow-[0_10px_30px_rgba(59,130,246,0.12)]'
                            : 'border-gray-300 bg-white hover:border-primary'
                        }`}
                      >
                        {selected && (
                          <div className="absolute top-3 right-3 text-primary">
                            <FaCheckCircle className="w-5 h-5" />
                          </div>
                        )}
                        <img
                          src={veggie.image}
                          alt={veggie.name}
                          className="w-full h-28 md:h-32 object-cover rounded-2xl mb-3"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://img.icons8.com/fluency/96/vegetarian-food.png'; }}
                        />
                        
                        <p className="font-semibold text-secondary mb-1">{veggie.name}</p>
                        <p className="text-primary font-semibold">+₹{veggie.price}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Add Meat Toppings</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {MEATS.map(meat => {
                    const selected = selectedMeats.find(m => m.name === meat.name);
                    return (
                      <motion.button
                        key={meat.name}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => toggleMeat(meat)}
                        className={`relative p-4 rounded-3xl border-2 transition overflow-hidden text-left ${
                          selected
                            ? 'border-primary bg-primary bg-opacity-15 shadow-[0_10px_30px_rgba(59,130,246,0.12)]'
                            : 'border-gray-300 bg-white hover:border-primary'
                        }`}
                      >
                        {selected && (
                          <div className="absolute top-3 right-3 text-primary">
                            <FaCheckCircle className="w-5 h-5" />
                          </div>
                        )}
                        <img
                          src={meat.image}
                          alt={meat.name}
                          className="w-full h-28 md:h-32 object-cover rounded-2xl mb-3"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://img.icons8.com/fluency/96/meat.png'; }}
                        />
                        
                        <p className="font-semibold text-secondary mb-1">{meat.name}</p>
                        <p className="text-primary font-semibold">+₹{meat.price}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="md:w-[440px] bg-gray-50 rounded-3xl p-6 shadow-xl border border-gray-200">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.4em] text-gray-500 mb-2">Your Pizza Preview</p>
            <div className="rounded-3xl bg-primary bg-opacity-10 p-5">
              <motion.div
                key={selectedBase.name}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="relative mx-auto w-full max-w-[320px] h-[320px]"
              >
                <div className="absolute inset-0 rounded-full bg-slate-100 shadow-[inset_0_0_80px_rgba(15,23,42,0.12)]" />
                <div
                  className={`absolute inset-8 rounded-full bg-gradient-to-br ${pizzaBaseColors[selectedBase.name]} shadow-xl`}
                />
                <div className={`absolute inset-12 rounded-full ${sauceClasses[selectedSauce.name]} shadow-inner`} />
                <div className={`absolute inset-[3.25rem] rounded-full ${cheeseClasses[selectedCheese.name]}`} />

                {previewToppingPieces.map(piece => {
                  const style = getToppingStyle(piece.index);
                  return (
                    <motion.div
                      key={piece.id}
                      initial={{ opacity: 0, scale: 0.4, y: -24, x: '-50%' }}
                      animate={{ opacity: 1, scale: 1, y: 0, x: '-50%', rotate: style.rotate }}
                      transition={{ duration: 0.35, delay: piece.index * 0.03, ease: 'easeOut' }}
                      style={{ top: style.top, left: style.left }}
                      className="absolute w-12 h-12 rounded-full bg-white/90 border border-gray-200 overflow-hidden shadow-lg"
                    >
                      <img
                        src={piece.topping.image}
                        alt={piece.topping.name}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://img.icons8.com/fluency/96/pizza.png'; }}
                      />
                    </motion.div>
                  );
                })}

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
                  <p className="text-lg font-bold text-secondary">{selectedBase.name}</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    <span className="rounded-full bg-white/90 text-gray-700 px-3 py-1 text-[11px] uppercase tracking-[0.16em]">{selectedSauce.name}</span>
                    <span className="rounded-full bg-white/90 text-gray-700 px-3 py-1 text-[11px] uppercase tracking-[0.16em]">{selectedCheese.name}</span>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-gray-600">
              <div className="rounded-3xl bg-white p-3 border border-gray-200 shadow-sm">
                <p className="font-semibold">Veggies</p>
                <p>{selectedVeggies.length > 0 ? selectedVeggies.map(v => v.name).join(', ') : 'None yet'}</p>
              </div>
              <div className="rounded-3xl bg-white p-3 border border-gray-200 shadow-sm">
                <p className="font-semibold">Meat</p>
                <p>{selectedMeats.length > 0 ? selectedMeats.map(m => m.name).join(', ') : 'None yet'}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <motion.div animate={{ opacity: 1 }} initial={{ opacity: 0 }} transition={{ duration: 0.4 }} className="rounded-3xl bg-white p-4 border border-gray-200">
              <h4 className="text-sm text-gray-500 uppercase mb-3">Bread</h4>
              <p className="font-semibold">{selectedBase.name}</p>
              <p className="text-xs text-gray-400">₹{selectedBase.price}</p>
            </motion.div>
            <motion.div animate={{ opacity: 1 }} initial={{ opacity: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="rounded-3xl bg-white p-4 border border-gray-200">
              <h4 className="text-sm text-gray-500 uppercase mb-3">Sauce</h4>
              <p className="font-semibold">{selectedSauce.name}</p>
              <p className="text-xs text-gray-400">+₹{selectedSauce.price}</p>
            </motion.div>
            <motion.div animate={{ opacity: 1 }} initial={{ opacity: 0 }} transition={{ duration: 0.4, delay: 0.2 }} className="rounded-3xl bg-white p-4 border border-gray-200">
              <h4 className="text-sm text-gray-500 uppercase mb-3">Cheese</h4>
              <p className="font-semibold">{selectedCheese.name}</p>
              <p className="text-xs text-gray-400">+₹{selectedCheese.price}</p>
            </motion.div>
            <motion.div animate={{ opacity: 1 }} initial={{ opacity: 0 }} transition={{ duration: 0.4, delay: 0.3 }} className="rounded-3xl bg-white p-4 border border-gray-200">
              <h4 className="text-sm text-gray-500 uppercase mb-3">Toppings</h4>
              <div className="space-y-2">
                {selectedVeggies.length === 0 && selectedMeats.length === 0 ? (
                  <p className="text-sm text-gray-400">No toppings selected yet.</p>
                ) : (
                  <div className="space-y-2">
                    {selectedVeggies.map(item => (
                      <div key={item.name} className="flex justify-between text-sm text-secondary">
                        <span>{item.name}</span>
                        <span>+₹{item.price}</span>
                      </div>
                    ))}
                    {selectedMeats.map(item => (
                      <div key={item.name} className="flex justify-between text-sm text-secondary">
                        <span>{item.name}</span>
                        <span>+₹{item.price}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </aside>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mt-8">
        <h3 className="text-lg font-semibold text-secondary mb-4">Order Summary</h3>
        <div className="space-y-2 text-sm mb-4">
          <p><span className="font-semibold">Bread:</span> {selectedBase.name} - ₹{selectedBase.price}</p>
          <p><span className="font-semibold">Sauce:</span> {selectedSauce.name} - +₹{selectedSauce.price}</p>
          <p><span className="font-semibold">Cheese:</span> {selectedCheese.name} - +₹{selectedCheese.price}</p>
          {selectedVeggies.length > 0 && (
            <p><span className="font-semibold">Veggies:</span> {selectedVeggies.map(v => v.name).join(', ')} - +₹{selectedVeggies.reduce((s, v) => s + v.price, 0)}</p>
          )}
          {selectedMeats.length > 0 && (
            <p><span className="font-semibold">Meat:</span> {selectedMeats.map(m => m.name).join(', ')} - +₹{selectedMeats.reduce((s, m) => s + m.price, 0)}</p>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <label className="font-semibold text-secondary">Quantity:</label>
            <div className="flex gap-2">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400">-</button>
              <input type="number" value={quantity} readOnly className="w-14 text-center border rounded" />
              <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400">+</button>
            </div>
          </div>
          <div className="text-right">
            <p className="text-gray-600">Total Price</p>
            <p className="text-3xl font-bold text-primary">₹{calculatePrice()}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-6">
        {step > 1 && (
          <button
            onClick={() => setStep(step - 1)}
            className="flex-1 bg-gray-400 text-white py-3 rounded-lg font-semibold hover:bg-gray-500 transition"
          >
            Previous
          </button>
        )}
        {step < 5 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-accent transition"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-accent transition"
          >
            Add to Cart
          </button>
        )}
      </div>
    </motion.div>
  );
}
