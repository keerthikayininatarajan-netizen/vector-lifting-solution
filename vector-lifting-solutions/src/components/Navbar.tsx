function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                <span>Vector</span> Lifting Solutions
            </div>

            <ul className="nav-links">
                <li>
                    <a href="#home">Home</a>
                </li>

                <li>
                    <a href="#about">About</a>
                </li>

                <li>
                    <a href="#products">Products</a>
                </li>

                <li>
                    <a href="#services">Services</a>
                </li>

                <li>
                    <a href="#contact">Contact</a>
                </li>
            </ul>

            <button className="quote-btn">
                Get Quote
            </button>

        </nav>
    );
}

export default Navbar;