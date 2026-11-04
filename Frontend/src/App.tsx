import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import RegisterFormPage from "./pages/RegisterFormPage";
import ManageEventPage from "./pages/ManageEventPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register-form" element={<RegisterFormPage />} />
        <Route path="/event-management" element={<ManageEventPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
