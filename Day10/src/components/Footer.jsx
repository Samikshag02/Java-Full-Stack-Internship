function Footer({ developer, institute, year }) {
  return (
    <footer className="footer">
      <p>Developed by {developer}</p>
      <p>{institute} Internship {year}</p>
      <p>Java Full Stack Development</p>
    </footer>
  );
}

export default Footer;