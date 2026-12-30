import styled from "styled-components";

const StyledLink = styled.a`
  color: #70757a;
  font-size: 14px;
  text-decoration: none;

  @media (min-width: 768px) {
    color: black;
  }
`;

function FooterLink({ label, href }) {
  return <StyledLink href={href}>{label}</StyledLink>;
}

export default FooterLink;
