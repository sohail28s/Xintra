// import React, { lazy, Suspense } from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { Show } from '@clerk/react';
// import MainLayout from './Layout/MainLayout';
// import SignInPage from './Components/Common/SignInpage.jsx';
// import SignUpPage from './Components/Common/SignUpPage.jsx';
// import DashboardSkeleton from './Components/Common/DashboardSkeleton';
// import AddProduct from './Pages/Apps/Ecommerce/AddProducts.jsx';
// import Cart from './Pages/Apps/Ecommerce/Cart.jsx';
// import Checkout from './Pages/Apps/Ecommerce/Checkout.jsx';


// const Sales = lazy(() => import('./Pages/Dashboard/Sales.jsx'));
// const Analytics = lazy(() => import('./Pages/Dashboard/Analytics.jsx'));
// const Ecommerce = lazy(() => import('./Pages/Dashboard/Ecommerce.jsx'));
// const CRM = lazy(() => import('./Pages/Dashboard/CRM.jsx'));

// const App = () => {
//   return (
//   <Routes>
      
//       <Route path="/sign-in/*" element={<SignInPage />} />
//       <Route path="/sign-up/*" element={<SignUpPage />} />

//       <Route path="/" element={
//         <>
//           <Show when="signed-out"><Navigate to="/sign-in" replace /></Show>
//           <Show when="signed-in"><Navigate to="/sales" replace /></Show>
//         </>
//       } />
//       <Route 
//         element={
//             <MainLayout />
//         }
//       >
//         <Route path="/ecommerce" element={<Ecommerce />} />
//       </Route>

//       <Route 
//         element={
//           <>
//             <Show when="signed-in">
//               <Suspense fallback={<DashboardSkeleton />}>
//                 <MainLayout />
//               </Suspense>
//             </Show>
            
//             <Show when="signed-out">
//               <Navigate to="/sign-in" replace />
//             </Show>
//           </>
//         }
//       >
//         <Route path="/sales" element={<Sales />} />
//         <Route path="/analytics" element={<Analytics />} />
//         <Route path="/crm" element={<CRM />} />
//         <Route path="/app/ecommerce/addproducts" element={<AddProduct/>} />
//         <Route path="/app/ecommerce/cart" element={<Cart/>} />
//         <Route path="/app/ecommerce/checkout" element={<Checkout/>} />
//       </Route>

//     </Routes>
//   );
// };

// export default App;



import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './Layout/MainLayout';
import SignInPage from './Components/Common/SignInpage.jsx';
import SignUpPage from './Components/Common/SignUpPage.jsx';
import DashboardSkeleton from './Components/Common/DashboardSkeleton';
import AddProduct from './Pages/Apps/Ecommerce/AddProducts.jsx';
import Cart from './Pages/Apps/Ecommerce/Cart.jsx';
import Checkout from './Pages/Apps/Ecommerce/Checkout.jsx';

const Sales = lazy(() => import('./Pages/Dashboard/Sales.jsx'));
const Analytics = lazy(() => import('./Pages/Dashboard/Analytics.jsx'));
const Ecommerce = lazy(() => import('./Pages/Dashboard/Ecommerce.jsx'));
const CRM = lazy(() => import('./Pages/Dashboard/CRM.jsx'));

const App = () => {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/sign-in/*" element={<SignInPage />} />
      <Route path="/sign-up/*" element={<SignUpPage />} />

      {/* Root Route: Automatically redirects to sales */}
      <Route path="/" element={<Navigate to="/sales" replace />} />

      {/* Main App Routes with Suspense and Layout */}
      <Route 
        element={
          <Suspense fallback={<DashboardSkeleton />}>
            <MainLayout />
          </Suspense>
        }
      >
        <Route path="/sales" element={<Sales />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/ecommerce" element={<Ecommerce />} />
        <Route path="/app/ecommerce/addproducts" element={<AddProduct />} />
        <Route path="/app/ecommerce/cart" element={<Cart />} />
        <Route path="/app/ecommerce/checkout" element={<Checkout />} />
      </Route>
    </Routes>
  );
};

export default App;