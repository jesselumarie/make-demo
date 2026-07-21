import Brand from "../Brand/Brand.jsx";
import NavLink from "../NavLink/NavLink.jsx";

export default function SiteFooter({
  brand = "Wayfinder",
  tagline = "Small routes for big-feeling days.",
  backLabel = "Back to the top",
}) {
  return (
    <footer>
      <Brand label={brand} href="#top" variant="footer" />
      <p>{tagline}</p>
      <NavLink label={backLabel} href="#top" suffix="↑" />
    </footer>
  );
}
