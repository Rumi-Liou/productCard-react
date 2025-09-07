import ActionButtons from './ActionButtons';
import ColorOptions from './ColorOptions';
import OptionsTabs from './OptionsTabs';
import PriceSection from './PriceSection';
import QuantitySection from './QuantitySection';

export default function ProductInfo() {
  const infoStyle = {
    flex: '1 1 690px',
    padding: '10px',
    boxSizing: 'border-box',
  };

  const tiStyle = {
    marginLeft: '20px',
    fontSize: '12px',
    fontFamily: "'Futura', 'Avenir', 'Trebuchet MS', 'Arial', sans-serif",
    color: '#40e0d0',
    marginBottom: '5px',
  };

  const nameStyle = {
    marginLeft: '20px',
    fontSize: '40px',
    fontFamily: "'Roboto', 'Helvetica Neue', 'Arial', sans-serif",
    fontWeight: 400,
    letterSpacing: '1px',
    color: 'white',
  };

  const shopStyle = {
    marginLeft: '20px',
    fontFamily: "'Futura', 'Avenir', 'Trebuchet MS', 'Arial', sans-serif",
    fontWeight: 400,
    fontStyle: 'italic',
    fontSize: '16px',
    color: '#666',
  };

  const descriptionStyle = {
    margin: '20px 20px 0 20px',
    fontFamily: "'Roboto', 'Arial', sans-serif",
    fontWeight: 200,
    fontSize: '20px',
    lineHeight: 1.5,
    color: 'white',
  };

  const readMoreStyle = {
    marginLeft: '20px',
    fontSize: '20px',
    fontFamily: "'Roboto', 'Arial', sans-serif",
    color: '#40e0d0',
    textAlign: 'right',
    cursor: 'pointer',
  };

  return (
    <div style={infoStyle}>
      <p style={tiStyle}>CHAIRS</p>
      <h1 style={nameStyle}>Modern Chair</h1>
      <p style={shopStyle}>Tinner's House</p>
      <PriceSection />
      <OptionsTabs />
      <p style={descriptionStyle}>
        Lorem ipsum dolor sit amet consectetur. Qiis suis et ullamcorper netus vitae
        tincidunt tellus a pulvinar. Amet fermentum natoque lobortis sociis. Velit praesent
        ornare lorem amet leo i.....
      </p>
      <p style={readMoreStyle}>read more</p>
      <ColorOptions />
      <QuantitySection />
      <ActionButtons />
    </div>
  );
}