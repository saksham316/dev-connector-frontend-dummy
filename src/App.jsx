import { BrowserRouter, Route, Routes } from "react-router-dom";
import BaseLayout from "./components/layout/BaseLayout";
import Login from "./components/Login";
import Profile from "./components/Profile";
import SignUp from "./components/SignUp";

function App() {
  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<BaseLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
