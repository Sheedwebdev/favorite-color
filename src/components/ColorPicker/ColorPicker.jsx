import React  from 'react';
import styled from 'styled-components';

  function ColorPicker() {

    const [isColor, setIsColor] = React.useState(false);

    const handleToggle = () => {
      setIsColor(!isColor);
    }

    return (
      <>
        <Wrapper>
          <Header>Color Picker</Header>
          <Button onClick={handleToggle}>
            Change Color
          </Button>
          <Colors boxColor={isColor}/>
        </Wrapper>
      </>
    );
  }

  const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100vw;
  `;

  const Header = styled.header`
    font-size: 3rem;
    font-weight: 600;
  `;

  const Button = styled.button`
  background: hsl(45deg 100% 50%);
  color: hsl(0deg 0% 0%);
  padding: 20px 20px;
  border-radius: 8px;
  border: none;
  font-size: 1.5rem;
    font-weight: 900;
  cursor: pointer;
  margin-top: 250px;
  margin-bottom: 100px;
`;

  const Colors = styled.div`
    background-color: ${({ boxColor }) =>
      boxColor ? "hsl(0deg 100% 50%)" : "hsl(240deg 100% 50%)"};
    width: 100px;
    height: 100px;
  `;

export default ColorPicker;