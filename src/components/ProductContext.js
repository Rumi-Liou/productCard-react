import { createContext, useContext, useState } from 'react';

// 創建 Context
const ProductContext = createContext();

// Context Provider 組件
const ProductProvider = ({ children }) => {
  const [selectedColor, setSelectedColor] = useState('gold');
  const [quantity, setQuantity] = useState(1);
  const unitPrice = 420;
  const totalPrice = quantity * unitPrice;

  const handleIncrease = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrease = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1);
    }
  };

  const value = {
    selectedColor,
    setSelectedColor,
    quantity,
    setQuantity,
    unitPrice,
    totalPrice,
    handleIncrease,
    handleDecrease,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

// Custom hook for using product context
const useProduct = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};

export { ProductProvider, useProduct };
