import React from 'react'
import { Routes, Route } from 'react-router-dom'
import RootLayout from './layout/RootLayout'
import Home from './pages/Home'
import About from './pages/About'
import Shop from './pages/Shop'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import Conditions from './pages/Conditions'
import Exchange from './pages/Exchange'
import FAQs from './pages/FAQs'
import PrivacyPolicy from './pages/PrivacyPolicy'
import ShippingPolicy from './pages/ShippingPolicy'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="shop" element={<Shop />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQs />} />
        <Route path="shipping" element={<ShippingPolicy />} />
        <Route path="returns" element={<Exchange />} />
        <Route path="privacy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<Conditions />} />
      </Route>
    </Routes>
  )
}

export default App