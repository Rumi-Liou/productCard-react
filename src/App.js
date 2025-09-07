import Product from './components/Product';
import { ProductProvider } from './components/ProductContext';

export default function App() {
  const wrapperStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#40e0d0',
    boxSizing: 'border-box',
    padding: '20px',
  };

  return (
    <div style={wrapperStyle}>
      <ProductProvider>
        <Product />
      </ProductProvider>
    </div>
  );
}