import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light">
      <div className="container">
        <Link to={"/"} className="navbar-brand">BICOLOR</Link>

        <div className="d-flex ml-auto">
          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#globalNavbar" aria-controls="globalNavbar" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
        </div>

        <div className="collapse navbar-collapse" id="globalNavbar">
          <ul className="navbar-nav mr-auto order-1">
            <li className="nav-item dropdown"><a className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Games</a>
              <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                <div className="navbar-collapse navbar-top-collapse">
                  <ul id="menu-top-menu" className="nav navbar-nav">
                    <li id="menu-item-601" className="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-601">
                      <Link to={"/games"} >Game 1</Link>
                    </li>
                    <li id="menu-item-601" className="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-601">
                      <Link to={"/games"} >Game 2</Link>
                    </li>
                    <li id="menu-item-601" className="menu-item menu-item-type-taxonomy menu-item-object-product_cat menu-item-601">
                      <Link to={"/games"} >Game 3</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
            <li className="nav-item"><Link to={"/"} className="nav-link">Home</Link></li>
            <li className="nav-item"><Link to={"/highscore"} className="nav-link">Highscore</Link></li>

          </ul>
          <ul className="navbar-nav d-none d-lg-flex ml-2 order-3">
            <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>
          </ul>
          <ul className="navbar-nav d-lg-none">
            <li className="nav-item-divider"></li>
            <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>
          </ul>
        </div>
      </div>
    </nav>









  )
}
