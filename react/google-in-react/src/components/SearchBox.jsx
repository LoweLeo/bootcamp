import styled from "styled-components";

const StyledSearchBox = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 360px;

  @media (min-width: 768px) {
    width: 580px;
  }
`;

const StyledInput = styled.input`
  width: 100%;
  height: 48px;
  padding: 0 6rem 0 3rem;
  border: 1px solid #dfe1e5;
  border-radius: 24px;
  background-color: transparent;

  @media (min-width: 768px) {
    box-shadow: 0px 2px 8px 0px rgba(60, 64, 67, 0.25);

    &:focus {
      outline: none;
    }
  }
`;

const StyledSearchIcon = styled.span`
  position: absolute;
  left: 1rem;
  color: #70757a;
  pointer-events: none;
`;

const StyledActions = styled.div`
  position: absolute;
  right: 1rem;
  display: flex;
  gap: 16px;
  cursor: pointer;
`;

function SearchBox() {
  return (
    <StyledSearchBox>
      <StyledSearchIcon className="material-symbols-outlined">
        search
      </StyledSearchIcon>
      <StyledInput type="text" aria-label="Search" />
      <StyledActions>
        <span className="material-symbols-outlined">mic</span>
        <span className="material-symbols-outlined">photo_camera</span>
      </StyledActions>
    </StyledSearchBox>
  );
}

export default SearchBox;
