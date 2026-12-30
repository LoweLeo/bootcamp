import styled from "styled-components";
import { GlobalStyle } from "./GlobalStyle";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

const StyledPage = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh;
  min-width: 400px;
  text-align: center;
  background-color: white;
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <StyledPage>
        <Header />
        <Main />
        <Footer />
      </StyledPage>
    </>
  );
}

export default App;
