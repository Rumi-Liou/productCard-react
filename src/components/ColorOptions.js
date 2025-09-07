import { useProduct } from './ProductContext';

const colorMap = {
  gold: '#FFD700',
  gray: '#f5f5dc',
  white: '#C0C0C0',
  red: 'red',
  orange: 'orange',
  brown: 'brown',
};

export default function ColorOptions() {
  const { selectedColor, setSelectedColor } = useProduct();

  const colorOptionsWrapperStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginLeft: '20px',
    marginTop: '10px',
    fontSize: '20px',
    fontFamily: "'Roboto', 'Arial', sans-serif",
  };

  const colorTextStyle = {
    fontWeight: 100,
    fontSize: '20px',
    color: 'white',
    marginRight: '12px',
    whiteSpace: 'nowrap',
  };

  const circlesContainerStyle = {
    display: 'flex',
    gap: '10px',
  };

  const getColorCircleStyle = (isActive) => ({
    width: '25px',
    height: '25px',
    borderRadius: '50%',
    cursor: 'pointer',
    transform: 'scale(1)',
    outline: isActive ? '2px solid #40e0d0' : 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  });

  return (
    <div style={colorOptionsWrapperStyle}>
      <p style={colorTextStyle}>COLOR</p>
      <div style={circlesContainerStyle}>
        {Object.entries(colorMap).map(([name, hex]) => (
          <div
            key={name}
            style={{
              ...getColorCircleStyle(name === selectedColor),
              backgroundColor: hex,
            }}
            onClick={() => setSelectedColor(name)}
            title={name}
            tabIndex={0}
            role="button"
            aria-pressed={name === selectedColor}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                setSelectedColor(name);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}