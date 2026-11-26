function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>© {currentYear} Silvia Giardini</span>
      <span>Portfolio {currentYear}</span>
    </footer>
  );
}

export default Footer;
