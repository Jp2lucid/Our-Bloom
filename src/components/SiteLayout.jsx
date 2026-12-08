import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";

// Home, About, and Gallery share this frame.
// `children` is whatever page we put between <SiteLayout> and </SiteLayout>.
export default function SiteLayout({ children }) {
  return (
    <div className="site">
      <Nav />
      {children}
      <Footer />
    </div>
  );
}
