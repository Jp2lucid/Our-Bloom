import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// After a link changes the page, jump back to the top.
// useEffect runs this code after React paints, whenever `pathname` changes.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
