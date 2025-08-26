import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Showcard from './components/ShowProducts';
import Addcard from './components/Addcard';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Show Products</Link> |{" "}
        <Link to="/add">Add Product</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Showcard />} />
        <Route path="/add" element={<Addcard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

