import { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css"
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Layout from "./components/Layout";


function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://ecommerce-backend.test/api/users")
      .then(res => setUsers(res.data));
  }, []);

  return (
 <BrowserRouter>
      <Routes>
        {/* All routes use Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          {/* Add more pages here */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;