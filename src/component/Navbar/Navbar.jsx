import "./Navbar.css";
const Navbar = () => {
  return (
    <nav className="navbar">
      <h3>PerpusDig</h3>
      <ul>
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Login</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
