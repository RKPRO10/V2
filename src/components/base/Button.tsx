
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  className = '',
  type = 'button',
  disabled = false
}: ButtonProps) {
  const baseClasses = 'font-semibold rounded-xl cursor-pointer whitespace-nowrap flex items-center justify-center';
  
  const variants = {
    primary: 'glass-btn text-white',
    secondary: 'text-white font-bold',
    outline: 'text-white'
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {},
    secondary: {
      background: 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,0.12)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)'
    },
    outline: {
      background: 'transparent',
      border: '1px solid rgba(139,92,246,0.4)',
      boxShadow: '0 2px 12px rgba(139,92,246,0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
    }
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className} transition-all duration-400`}
      style={variantStyles[variant]}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
