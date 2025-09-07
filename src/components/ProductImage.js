import { useProduct } from './ProductContext';

const colorToImageMap = {
  gold: '/image/06.jpeg',
  gray: '/image/04.jpeg',
  white: '/image/05.jpeg',
  red: '/image/03.jpeg',
  orange: '/image/02.jpeg',
  brown: '/image/01.jpeg',
};

export default function ProductImage() {
  const { selectedColor } = useProduct();
  const imageSrc = colorToImageMap[selectedColor] || '/image/06.jpeg';

  const pictureStyle = {
    flex: '1 1 50%',
    backgroundColor: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px',
  };

  const imageStyle = {
    maxWidth: '100%',
    height: 'auto',
    objectFit: 'contain',
  };

  return (
    <div style={pictureStyle}>
      <img src={imageSrc} alt={`Modern Chair in ${selectedColor}`} style={imageStyle} />
    </div>
  );
}