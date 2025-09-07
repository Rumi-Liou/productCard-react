import styled from 'styled-components';

const OptionsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin: 10px 20px;
  border-bottom: 1px solid #ccc;
`;

const BaseOption = styled.div`
  padding: 8px 16px;
  font-family: Arial, sans-serif;
  font-size: 20px;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.3s ease;
`;

const Option = styled(BaseOption)`
  color: gray;
`;

const OptionActive = styled(BaseOption)`
  color: white;
  border-bottom: 1px solid #40e0d0;
`;

export default function OptionsTabs() {
  return (
    <OptionsContainer>
      <OptionActive>DESCRIPTION</OptionActive>
      <Option>DETAILS</Option>
      <Option>COMMENTS</Option>
    </OptionsContainer>
  );
}
