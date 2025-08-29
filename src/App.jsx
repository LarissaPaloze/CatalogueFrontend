import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import ProductsList from './pages/ProductsList';
import ProductDetail from './pages/ProductDetail';
import ProductForm from './pages/ProductForm';

function App(){
 return (
  <div style={{ backgroundColor: '#fcfcfcff', minHeight: '100vh' }}>
   <BrowserRouter>
     <Routes>
       <Route path='/' element={<Home/>} />
       <Route path='/products' element={<ProductsList/>} />
       <Route path='/products/new' element={<ProductForm/>} />
       <Route path='/products/:id' element={<ProductDetail/>} />
       <Route path='/products/:id/edit' element={<ProductForm/>} />
       <Route path='*' element={<Navigate to='/' />} />
     </Routes>
   </BrowserRouter>
   </div>
 );
}
export default App;

