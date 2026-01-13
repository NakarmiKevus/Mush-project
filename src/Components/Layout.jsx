import { Outlet } from "react-router-dom";
import Header from "./Header";
import Follow from "./Follow";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Outlet />
      <Follow />
      <Footer />
    </>
  );
}
