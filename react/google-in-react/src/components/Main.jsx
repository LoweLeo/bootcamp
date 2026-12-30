import styled from "styled-components";
import SearchBox from "./SearchBox";

const StyledMain = styled.main`
  display: grid;
  place-items: center;
  gap: 16px;
  padding: 40px 20px;
`;

const StyledLogo = styled.img`
  width: auto;
  max-height: 90px;

  @media (min-width: 768px) {
    max-height: 92px;
  }
`;

const StyledButtons = styled.div`
  margin-top: 3px;
`;

const StyledButton = styled.button`
  margin: 11px 4px;
  padding: 9px 16px;
  border: none;
  border-radius: 4px;
  background-color: #f8f9fa;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background-color: #e8e8e8;
  }
`;

const StyledLanguage = styled.div`
  font-size: 0.9rem;
`;

const StyledLanguageLink = styled.a`
  color: blue;
  text-decoration: none;
`;

function Main() {
  return (
    <StyledMain>
      <StyledLogo
        src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
        alt="Google Logo"
      />
      <SearchBox />
      <StyledButtons>
        <StyledButton type="button">Google Search</StyledButton>
        <StyledButton type="button">I'm Feeling Lucky</StyledButton>
      </StyledButtons>
      <StyledLanguage>
        Google offered in:{" "}
        <StyledLanguageLink href="#">
          Español (Latinoamérica)
        </StyledLanguageLink>
      </StyledLanguage>
    </StyledMain>
  );
}

export default Main;
