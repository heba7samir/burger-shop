import React, { Fragment, useContext, useEffect, useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/home/Home'
import { About } from './pages/about/About'
import { Shop } from './pages/shop/Shop'
import { Contact } from './pages/contact/Contact'
import { Whishlist } from './pages/whishlist/Whishlist'
import { Cart } from './pages/cart/Cart'
import { MobileHandlerContext, MobileHandlerProvider } from './utlis/mobileHandler'
import { LoadingPage } from './components/LoadingPage/LoadingPage'
import ProductDetails from './pages/productDetails/ProductDetails'
import { Provider } from 'react-redux'
import { store } from './reduxToolkit/store/store'
import CartProvider from './pages/cart/CartContext'


export const App = () => {
  const [isLoading, setIsLoading] = useState(false);
  const Routing = createBrowserRouter([{
    path: "/", element: <Layout />,
    children: [{
      index: true, element: <Home />
    },
    { path: "about", element: <About /> },
    { path: "shop", element: <Shop /> },
    { path: "contact", element: <Contact /> },
    { path: "whishlist", element: <Whishlist /> },
    { path: "cart", element: <Cart /> },
    { path: "shop/:slug", element: <ProductDetails /> },

    ]
  }
  ], {
    basename: "/burger-shop",
  }
  )
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Fragment>
      <Provider store={store}>
        <CartProvider>
          <MobileHandlerProvider>
            {isLoading ? <LoadingPage /> : <RouterProvider router={Routing} />}

          </MobileHandlerProvider>
        </CartProvider>
      </Provider>
    </Fragment>
  )
};
