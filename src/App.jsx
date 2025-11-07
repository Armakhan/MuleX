import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import HeaderBar from "./Component/HeaderBar";
import MuleX from "./Component/MuleX";

function App() {
  return (
    <>
      <HeaderBar />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MuleX />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
