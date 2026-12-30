import styled from "styled-components";
import FooterLink from "./FooterLink";

const StyledFooter = styled.footer`
  background-color: #f2f2f2;
`;

const StyledLocation = styled.div`
  display: flex;
  padding: 6px 16px;
  border-bottom: 1px solid #d4d4d4;
  color: #70757a;
  font-size: 16px;

  @media (min-width: 768px) {
    padding: 16px 30px;
    color: black;
    font-size: 15px;
  }
`;

const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    padding: 14px 32px;
  }
`;

const StyledLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;

  @media (min-width: 768px) {
    gap: 28px;
  }
`;

function Footer() {
  return (
    <StyledFooter>
      <StyledLocation>Colombia</StyledLocation>
      <StyledContainer>
        <StyledLinks>
          <FooterLink label="About" href="#" />
          <FooterLink label="Advertising" href="#" />
          <FooterLink label="Business" href="#" />
          <FooterLink label="How search works" href="#" />
        </StyledLinks>
        <StyledLinks>
          <FooterLink label="Privacy" href="#" />
          <FooterLink label="Terms" href="#" />
          <FooterLink label="Settings" href="#" />
        </StyledLinks>
      </StyledContainer>
    </StyledFooter>
  );
}

export default Footer;
