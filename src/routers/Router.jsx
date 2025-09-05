import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import PublicPage from "../layouts/PublicPage";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Details from "../pages/Details";
import MeetingPoints from "../pages/MeetingPoints";
import Menu from "../pages/Menu";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ScrollToTop from "../pages/ScrollToTop"; // ✅ əlavə olundu
import Wishlist from "../pages/Wishlist";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import End from "../pages/End";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<><ScrollToTop /><PublicPage /></>}>  {/* ✅ ScrollToTop bura qoyuldu */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/details" element={<Details />} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/meetingpoints" element={<MeetingPoints />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/end" element={<End />} />
    </Route>
  )
);
