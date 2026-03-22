import { A } from "@solidjs/router";
import "./footer.scss";

export const Footer = () => {
  return (
    <footer>
      <div class="container">
        <div class="footer-content">
          <p class="text-center">
            SolidNotes notes a simple minimal to do app built with SolidJS and
            TypeScript
          </p>
          <div class="footer-links">
            <A class="footer-link" href="/" title="Home">
              Home
            </A>
            <A class="footer-link" href="/about" title="About">
              About
            </A>
          </div>
          <p class="text-center">&copy; Solid Notes 2026</p>
        </div>
      </div>
    </footer>
  );
};
