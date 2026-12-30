import styled from "styled-components";

const StyledHeader = styled.header`
  display: flex;
  width: 100%;
  min-height: 48px;

  @media (min-width: 768px) {
    justify-content: flex-end;
    margin-top: 6px;
  }
`;

const StyledMenu = styled.div`
  padding: 12px 16px;
  color: #70757a;

  @media (min-width: 768px) {
    display: none;
  }
`;

const StyledTabs = styled.nav`
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  padding-left: 16px;

  @media (min-width: 768px) {
    width: auto;
  }
`;

const StyledTab = styled.a`
  margin-right: 8px;
  padding: 0 8px;
  color: #70757a;
  font-size: 12px;
  font-weight: 600;
  line-height: 3rem;
  text-decoration: none;
  text-transform: uppercase;

  @media (min-width: 768px) {
    color: black;
    font-weight: 500;
    text-transform: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const StyledUser = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  padding-right: 16px;
`;

const StyledAvatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

function Header() {
  return (
    <StyledHeader>
      <StyledMenu>
        <span className="material-symbols-outlined">menu</span>
      </StyledMenu>
      <StyledTabs>
        <StyledTab href="#">Gmail</StyledTab>
        <StyledTab href="#">Images</StyledTab>
      </StyledTabs>
      <StyledUser>
        <span className="material-symbols-outlined">apps</span>
        <StyledAvatar
          src="https://www.creativefabrica.com/wp-content/uploads/2020/03/18/golden-lion-head-mascot-logo-design-Graphics-3674957-1-1-580x386.png"
          alt="user-profile"
        />
      </StyledUser>
    </StyledHeader>
  );
}

export default Header;
