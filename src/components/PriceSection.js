import { useProduct } from './ProductContext';

export default function PriceSection() {
  const { unitPrice } = useProduct();
  
  const priceContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    margin: '20px',
  };

  const priceStyle = {
    fontFamily: "'Roboto', 'Arial', sans-serif",
    fontWeight: 1000,
    fontSize: '30px',
    color: 'white',
  };

  const starsStyle = {
    fontFamily: 'Arial, sans-serif',
    fontWeight: 1000,
    fontSize: '30px',
    letterSpacing: '1px',
    color: 'white',
    marginLeft: 'auto',
  };

  return (
    <div style={priceContainerStyle}>
      <span style={priceStyle}>${unitPrice}</span>
      <span style={starsStyle}>★★★★☆</span>
    </div>
  );
}