import styled from 'styled-components';

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
`;

const BaseButton = styled.a`
  display: block;
  width: 300px;
  margin: 0 auto;
  padding: 12px 30px;
  line-height: 10px;
  border-radius: 25px;
  font-family: 'Futura', 'Avenir', 'Trebuchet MS', 'Arial', sans-serif;
  letter-spacing: 2px;
  font-size: 20px;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const BtnStyle1 = styled(BaseButton)`
  color: white;
  background-color: #272727;
  border: 1px solid white;

  &:hover {
    background-color: white;
    color: #272727;
  }
`;

const BtnStyle2 = styled(BaseButton)`
  color: black;
  background-color: #40e0d0;
  border: none;

  &:hover {
    background-color: #38cfc9;
  }
`;

export default function ActionButtons() {
  return (
    <ButtonContainer>
      <BtnStyle1 href="#">ADD TO MY WISHLIST</BtnStyle1>
      <BtnStyle2 href="#">ADD TO CART</BtnStyle2>
    </ButtonContainer>
  );
}
