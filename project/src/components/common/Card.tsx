import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export default function Card({ children, className = '', hoverable = false }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hoverable ? { y: -4, scale: 1.01 } : undefined}
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 ${
        hoverable ? 'cursor-pointer transition-shadow hover:shadow-xl' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
