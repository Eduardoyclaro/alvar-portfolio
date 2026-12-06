
export default function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        ALVAR<span>.</span>
      </a>

      <p>© {new Date().getFullYear()} Alvar T. Ladja. All rights reserved.</p>

      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
