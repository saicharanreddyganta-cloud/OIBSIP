import { motion } from 'framer-motion';
import { FaCircleNotch } from 'react-icons/fa';

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen bg-secondary">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1 }}
      >
        <FaCircleNotch className="text-primary text-5xl" />
      </motion.div>
    </div>
  );
}
