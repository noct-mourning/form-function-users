function Header() {
    return (
        <header className="header">
        <div className="header-shapes">
        <div className="shape red"></div>
        <div className="shape blue"></div>
        <div className="shape yellow"></div>
        </div>

        <div className="header-content">
        <span className="small-text">react fetch api project</span>

        <h1>
        BAUHAUS
        <br />
        USERS
        </h1>

        <div className="header-line"></div>

        <p>
        experimental user interface inspired by bauhaus posters
        </p>
        </div>
        </header>
    );
}

export default Header;
