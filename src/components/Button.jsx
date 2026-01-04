import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({ children, to, onClick, variant = 'primary', className = '', ...props }) => {
    const baseClass = 'btn';
    const variantClass = variant === 'outline' ? 'btn-outline' : 'btn-primary';
    const combinedClass = `${baseClass} ${variantClass} ${className}`;

    const content = (
        <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={combinedClass}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.span>
    );

    if (to) {
        return <Link to={to}>{content}</Link>;
    }

    return <button className={combinedClass} onClick={onClick} {...props}>{children}</button>;
};

export default Button;
