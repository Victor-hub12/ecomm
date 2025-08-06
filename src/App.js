import './App.css';
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './pages/shop';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/product';

function App () {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>
            <Route path='/mens' element={<ShopCategory category="mens"/>}/>
            <Route path='/womens' element={<ShopCategory category="women"/>}/>
            <Route path='/kids' element={<ShopCategory category="kid"/>}/>
            <Route path="/Product" element={<product/>}>
            <Route path=':productId' element={<Product />} />
         </Route>
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<LoginSignup />} />

       </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App;