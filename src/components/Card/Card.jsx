
import React from 'react';

export const Card = ({ 
  title, 
  description, 
  imageUrl,
  footer,
  children,
  className = '',
  variant = 'default'
}) => {
  const variants = {
    default: 'bg-white border-gray-200',
    primary: 'bg-blue-50 border-blue-200',
    secondary: 'bg-gray-50 border-gray-200'
  };

  return (
    <div 
      className={`border rounded-lg shadow-md overflow-hidden ${variants[variant]} ${className}`} 
      data-testid="card"
    >
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={title || 'Card image'} 
          className="w-full h-48 object-cover"
          data-testid="card-image"
        />
      )}
      <div className="p-6">
        {title && (
          <h3 className="text-xl font-bold mb-2 text-gray-900" data-testid="card-title">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-gray-600 mb-4" data-testid="card-description">
            {description}
          </p>
        )}
        {children && (
          <div className="mb-4" data-testid="card-content">
            {children}
          </div>
        )}
        {footer && (
          <div className="border-t pt-4 mt-2" data-testid="card-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};