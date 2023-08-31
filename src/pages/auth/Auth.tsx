import "./Auth.scss";
import { Link, Navigate, redirect, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setToken, setUser } from "../../store/global";
import { RootStateI } from "../../store/CreateStore";
import Cookies from "js-cookie";
import { stringify } from "querystring";


export default function Auth() {
  const [roles, setRoles] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [password, setPassword] = useState<string>("");


  //memorisé le token on a recuperé
  const token = useSelector((state: RootStateI) => state.global.token)

  //navigate vers les page sécurisé en utilisant les token
  const navigate = useNavigate();

  const dispatch = useDispatch()

  //https://stackoverflow.com/questions/38552003/how-to-decode-jwt-token-in-javascript-without-using-a-library: 
  //Cette fonction JavaScript, nommée parseJwt, est conçue pour décoder et analyser un token JWT (JSON Web Token) afin de les rendre utilisables dans une application.

  const parseJwt = (token: string) => {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  }

  const onClickSubmit = async (e: any) => {
    setErrorMessage('')
    e.preventDefault()

    const form = { email, password }

    // faire un call API afin de récupérer le token
    // do / what for/ why
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/login_check`, {// url API
      method: 'POST',// method HTTP
      headers: { // headers
        'Content-Type': 'application/json'// type de contenu,
      },
      body: JSON.stringify(form)// le corps de la data que j'envoie au serveur (email / password/ roles)
    })

    const { token } = await response.json();

    // je vérifie que j'ai bien un token dans la réponse
    if (token) {// j'ai bien un token donc je peux récupérer le token pour le mémoriser dans l'application

      //dispatcher role de user
      const { username, roles, exp } = parseJwt(token);
      dispatch(setUser({ username, roles, exp }))

      // mémoriser dans l'application le token pour rediriger vers la page accueil
      // setUser()
      dispatch(setToken(token))

      Cookies.set('token', token, { expires: exp })

      //memoriser user dans cookies
      const userToString = JSON.stringify({ username, roles, exp }) //transformer objet en string
      Cookies.set('user', userToString, { expires: exp })

      console.log(username, roles.includes("ROLE_ADMIN"))
      // localStorage.setItem("token", token);

      // on a besoin de ce token pour savoir qu'on est authentifié dans l'application(BICOLOR FRONT)
      // on a besoin de ce token pour pouvoir accéder à des routes API (BICOLOR BACK) protégé
      // => envoyer le token lorsqu'on fait des appels API pour que le serveur sache qui fait le call API
      // => ai-je un token valid, et potentiellement vérifier les rôles de l'utilisateur(correspondant a ce token) correspondent aux droits des routes

      // je dois ajouter ce token dans le state de mon utilisateur
      // on pourrait mémoriser l'email ainsi que le token (email, token)
      // ah merde on n'a pas de store
      // instlaler redux
      // creer un store user
      // creer un setter de mon user (email, token)
    } else { // je n'ai pas de token donc j'affiche une erreur
      // je fais apparaitre une notification ou n'importe quoi pour dire à l'utilisateur que l'identification a fail
      setErrorMessage('CANNOT LOGIN')
    }
  };


  //-----------//
  // rediriger vers la page accueil pour pouvoir commencer à jouer par exemple
  // redirectHome()

  if (token) {
    return <Navigate to="/" />
  }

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
        {errorMessage && <div>{errorMessage}</div>}
        <p className="mt-5 mb-3 text-muted">
          Forgot <a href="">Password?</a><Link to={"/signup"}>Sign up</Link>
        </p>
      </form>

    </div>
  )
}