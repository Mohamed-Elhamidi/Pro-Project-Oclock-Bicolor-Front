import { Link } from "react-router-dom";

export default function Auth() {
  return (
    <div >

      <form className="form-signin">
        <h1 className="h3 mb-3 font-weight-normal">Please sign in</h1>
        <label htmlFor="inputEmail" className="sr-only">Email address</label>
        <input type="email" id="inputEmail" className="form-control" placeholder="Email address" required autoFocus />
        <label htmlFor="inputPassword" className="sr-only">Password</label>
        <input type="password" id="inputPassword" className="form-control" placeholder="Password" required />
        <div className="checkbox mb-3">
        </div>
        <div>
          <button className="btn btn-lg btn-primary btn-block" type="submit">Sign in</button>
        </div>
        <p className="mt-5 mb-3 text-muted">
          Forgot <a href="">Password?</a><Link to={"/signup"}>Sign up</Link>
        </p>
      </form>

    </div>
  )
}