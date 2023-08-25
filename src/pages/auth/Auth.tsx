import "./Auth.scss";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Auth() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const onClickSubmit = (e: any) => {
    e.preventDefault()
    //***************** */
    // const apiUrl = import.meta.env.VITE_API8_URL;

    fetch(`https://127.0.0.1:8000/api/login_check`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
  };
  //********************** */

return (
  <div className="auth-container d-flex justify-content-center">

    <form className="form-signin">
      <h1 className="h3 mb-3 font-weight-normal">Please sign in</h1>
      <label htmlFor="inputEmail" className="sr-only">Email address</label>
      <input type="email" id="inputEmail" className="form-control" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
      <label htmlFor="inputPassword" className="sr-only">Password</label>
      <input type="password" id="inputPassword" className="form-control" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <div className="checkbox mb-3">
      </div>
      <div>
        <button className="btn btn-lg btn-primary btn-block" type="submit" onClick={onClickSubmit}>Sign in</button>
      </div>
      <p className="mt-5 mb-3 text-muted">
        Forgot <a href="">Password?</a><Link to={"/signup"}>Sign up</Link>
      </p>
    </form>

  </div>
);
}
