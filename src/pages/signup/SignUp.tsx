import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("")
  const signUpSubmit = (e: any) => {
    e.preventDefault();
    console.log(name, email, password)
  }

  return (
    <div className="auth-container d-flex justify-content-center">
      <form className="form-signin">
        <h1 className="h3 mb-3 font-weight-normal">Please sign up</h1>
        <label className="sr-only">Name</label>
        <input className="form-control" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
        <label htmlFor="inputEmail" className="sr-only">Email address</label>
        <input type="email" id="inputEmail" className="form-control" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        <label htmlFor="inputPassword" className="sr-only">Password</label>
        <input type="password" id="inputPassword" className="form-control" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <div className="checkbox mb-3">
        </div>
        <div>
          <button className="btn btn-lg btn-primary btn-block" onClick={signUpSubmit} type="submit">Sign up</button>
        </div>

      </form>
    </div>
  )
};