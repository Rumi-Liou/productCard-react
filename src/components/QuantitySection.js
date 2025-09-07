import { useProduct } from './ProductContext';

export default function QuantitySection() {
  const { quantity, totalPrice, handleIncrease, handleDecrease } = useProduct();

  const totalStyle = {
    display: 'flex',
    padding: '10px 20px',
  };

  const totalSpanStyle = {
    display: 'flex',
    alignItems: 'center',
  };

  const getTotalPStyle = (bold = false, clickable = false) => ({
    fontFamily: "'Roboto', 'Arial', 'sans-serif'",
    padding: '0 10px',
    fontWeight: bold ? 'bold' : 100,
    fontSize: '20px',
    color: 'white',
    cursor: clickable ? 'pointer' : 'default',
    userSelect: 'none',
  });

  const numberStyle = {
    fontWeight: 'bold',
    backgroundColor: 'lightgray',
    borderRadius: '5px',
    padding: '0 10px',
  };

  const totalPriceStyle = {
    marginLeft: 'auto',
    fontFamily: "'Roboto', 'Arial', 'sans-serif'",
    fontSize: '20px',
    fontWeight: 100,
    color: 'white',
  };

  return (
    <div style={totalStyle}>
      <span style={totalSpanStyle}>
        <p style={getTotalPStyle(true, false)}>QUANTITY</p>
        <p style={getTotalPStyle(false, true)} onClick={handleDecrease}>-</p>
        <p style={numberStyle}>{quantity}</p>
        <p style={getTotalPStyle(false, true)} onClick={handleIncrease}>+</p>
      </span>
      <div style={totalPriceStyle}>
        <span style={totalSpanStyle}>
          <p style={getTotalPStyle(true, false)}>TOTAL PRICE</p>
          <p style={getTotalPStyle(false, false)}>${totalPrice}</p>
        </span>
      </div>
    </div>
  );
}