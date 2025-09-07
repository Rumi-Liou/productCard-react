import { useState } from 'react';
import ProductImage from './ProductImage';
import ProductInfo from './ProductInfo';

const productStyle = {
  display: 'flex',
  backgroundColor: '#272727',
  maxWidth: '1500px',
  width: '100%',
  height: 'auto',
  padding: '16px',
  flexWrap: 'wrap',
  boxSizing: 'border-box',
};

export default function Product() {
  const [selectedColor, setSelectedColor] = useState('gold');

  return (
    <div style={productStyle}>
      <ProductImage color={selectedColor} />  
      <ProductInfo selectedColor={selectedColor} onColorChange={setSelectedColor} />
    </div>
  );
}
