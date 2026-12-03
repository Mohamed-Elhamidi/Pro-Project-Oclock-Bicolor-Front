import "./Auth.scss";
import { Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setToken, setUser } from "../../store/global";
import { RootStateI } from "../../store/CreateStore";
import Cookies from "js-cookie";


export default function Auth() {
  const [email, setEmail] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  //memorisé le token on a recuperé
  const token = useSelector((state: RootStateI) => state.global.token)

  const dispatch = useDispatch()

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
      Cookies.set('user', userToString, { expires: exp });

      console.log(username, roles.includes("ROLE_ADMIN"));
      // localStorage.setItem("token", token);
    } else { // je n'ai pas de token donc j'affiche une erreur
      // je fais apparaitre une notification ou n'importe quoi pour dire à l'utilisateur que l'identification a fail
      setErrorMessage('CANNOT LOGIN')
    }
  };

  if (token) {
    return <Navigate to="/" />
  }

  return (

    <div className="flex justify-center items-center h-[60vh] ">
      <div className="w-full max-w-md ">
        <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-32">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email address">
              Adresse email
            </label>
            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="inputEmail" type="email" placeholder="Adresse email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password" >
              Mot de passe
            </label>
            <input className="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="**********" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <p className="text-red-500 text-xs italic">{errorMessage}</p>
          </div>
          <div className="flex items-center justify-between">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit" onClick={onClickSubmit}>
              Se connecter
            </button>
            <div className="flex items-center font-bold text-sm text-blue-500 hover:text-blue-800 gap-3">
              <a className="inline-block align-baseline " href="#">
                {/* Forgot Password? */}
              </a><Link to={"/signup"}>Créer un compte</Link>
            </div>
          </div>
        </form>
        <p className="text-center text-gray-500 text-xs">

        </p>
      </div>
    </div>

  )
}

