import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { RootStateI } from "../store/CreateStore";
import { setToken, setUser } from "../store/global";

export default function Header() {
  const token = useSelector((state: RootStateI) => state.global.token)
  const dispatch = useDispatch()
  const user = useSelector((state: RootStateI) => state.global.user)

  const logOut = (e: any) => {
    e.preventDefault()
    dispatch(setToken(null)) // à regarder dispatch/ useDispatch/ setToken()
    dispatch(setUser(null))
    Cookies.remove("token");
  }
  console.log(user)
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
                <Link to={"/game1"} className="dropdown-item" >Game 1</Link>
                <Link to={"/game2"} className="dropdown-item" >Game 1 back</Link>
                <Link to={"/game3"} className="dropdown-item" >Game 3</Link>
              </div>
            </li>
            <li className="nav-item"><Link to={"/"} className="nav-link">Home</Link></li>
            <li className="nav-item"><Link to={"/highscore"} className="nav-link">Highscore</Link></li>
            {user && user.roles.includes("ROLE_ADMIN") && <li className="nav-item"><a href="http://0.0.0.0:8000/admin/users" className="nav-link" >Admin</a></li>}
          </ul>
          <ul className="navbar-nav d-none d-lg-flex ml-2 order-3">

            {user ? <><Link to={'/profile'}>{user.username}</Link>
              <button type="button" onClick={logOut} > Logout</button></>
              : <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>}

          </ul>
          <ul className="navbar-nav d-lg-none">
            <li className="nav-item-divider"></li>
            <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>

          </ul>
        </div>
      </div>
    </nav >









  )
}
