import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg bg-primary">
          <div className="container py-2">
            <NavLink className="navbar-brand text-light fs-3" to="/">
              Employ Hub
            </NavLink>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <NavLink className="nav-link text-light fw-light fs-5" aria-current="page" to="/">
                    Job Postings
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-light fw-light fs-5" to="/post-a-job">
                    Post A Job
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
export default Header;
