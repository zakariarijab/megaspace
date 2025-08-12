import React from 'react';

const StarField = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="space-nebula"></div>
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>
      
      {/* Shooting Stars */}
      <div className="shooting-stars">
        <div className="shooting-star"></div>
        <div className="shooting-star variant-1"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star variant-2"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star variant-3"></div>
        <div className="shooting-star variant-1"></div>
        <div className="shooting-star"></div>
      </div>
    </div>
  );
};

export default StarField;