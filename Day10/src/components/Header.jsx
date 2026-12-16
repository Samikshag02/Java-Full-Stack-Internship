function Header({ title, subtitle }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>{subtitle}</p>

      <nav>
        <a href="#home">Home</a>
        <a href="#students">Students</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}

export default Header;