import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

export default function OrderTracking() {
  const location = useLocation();
  const navigate = useNavigate();
  const deliveryMethod = location.state?.deliveryMethod || 'DELIVERY';
  const currentStep = 1;

  const steps = [
    {
      label: 'Order Received',
      description: deliveryMethod === 'DINE_IN'
        ? 'Your dine-in order has been received and is being prepared.'
        : 'Your delivery order has been received and is being prepared.',
    },
    {
      label: 'Preparing in Kitchen',
      description: 'The chef is preparing your pizza with fresh ingredients.',
    },
    {
      label: 'Baking',
      description: 'Your pizza is now in the oven and getting golden and bubbly.',
    },
    {
      label: 'Quality Check',
      description: 'We are checking your pizza for perfect taste and presentation.',
    },
    {
      label: deliveryMethod === 'DINE_IN' ? 'Ready for Pickup' : 'Out for Delivery',
      description: deliveryMethod === 'DINE_IN'
        ? 'Your order is ready to be picked up from the restaurant.'
        : 'Your delivery partner is on the way with your order.',
    },
  ];

  return (
    <div className="bg-secondary min-h-screen text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="bg-white bg-opacity-10 rounded-3xl p-8 shadow-lg shadow-black/15 ring-1 ring-white/10">
          <div className="flex flex-col gap-3 mb-8">
            <div className="inline-flex items-center gap-3 rounded-full bg-primary bg-opacity-15 px-4 py-2 text-sm text-primary font-semibold uppercase tracking-[0.2em]">
              <span>Order in progress</span>
            </div>
            <h1 className="text-4xl font-bold">Order Tracking</h1>
            <p className="text-gray-300 max-w-2xl">Here is the current progress of your order. Stay tuned for updates from the kitchen through to pickup or delivery.</p>
          </div>

          <div className="relative">
            <div className="absolute left-5 top-5 bottom-8 w-px bg-gray-600/50" />
            <div className="space-y-10">
              {steps.map((step, index) => {
                const status = index < currentStep ? 'completed' : index === currentStep ? 'current' : 'pending';
                const isLast = index === steps.length - 1;
                return (
                  <div key={step.label} className="relative pl-16">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full shadow-sm"
                      style={{ backgroundColor: status === 'completed' ? '#22c55e' : status === 'current' ? '#0ea5e9' : '#334155' }}>
                      <FaCheckCircle className={`h-5 w-5 ${status === 'pending' ? 'text-gray-500' : 'text-white'}`} />
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-sm shadow-black/20">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <h2 className={`text-xl font-semibold ${status === 'pending' ? 'text-gray-300' : 'text-white'}`}>{step.label}</h2>
                          <p className="mt-2 text-sm leading-6 text-gray-400">{step.description}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${status === 'completed' ? 'bg-emerald-500/15 text-emerald-300' : status === 'current' ? 'bg-sky-500/15 text-sky-300' : 'bg-gray-700 text-gray-400'}`}>
                          {status === 'completed' ? 'Completed' : status === 'current' ? 'In progress' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-white font-semibold hover:bg-accent transition"
            >
              Back to Home
            </button>
            <span className="text-sm text-gray-400">This page shows a multi-step timeline for better order visibility.</span>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
