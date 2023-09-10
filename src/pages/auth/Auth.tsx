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
            <p className="text-red-500 text-xs italic">Choisir un mot de passe.</p>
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



    // <section className="bg-gray-50 dark:bg-gray-900">
    //   <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

    //     <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 
    //                   dark:bg-gray-800 dark:border-gray-700">
    //       <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
    //         <h1 className="text-xl font-bold leading-tight tracking-tight 
    //                     text-gray-900 md:text-2xl dark:text-white">
    //           Sign in to your account
    //         </h1>
    //         <form className="space-y-4 md:space-y-6" action="#">
    //           <div>
    //             <label htmlFor="email"
    //               className="block mb-2 text-sm font-medium text-gray-900 
    //                               dark:text-white">Your email</label>
    //             <input type="email"
    //               name="email"
    //               id="email"
    //               className="bg-gray-50 border border-gray-300 
    //                               text-gray-900 sm:text-sm rounded-lg 
    //                               focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
    //                               dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
    //                               dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    //               placeholder="name@company.com"
    //               value={email} onChange={(e) => setEmail(e.target.value)}
    //               required />
    //           </div>
    //           <div>
    //             <label htmlFor="password"
    //               className="block mb-2 text-sm font-medium 
    //                               text-gray-900 dark:text-white">Password</label>
    //             <input type="password"
    //               name="password"
    //               id="password"
    //               placeholder="••••••••"
    //               className="bg-gray-50 border border-gray-300 
    //                               text-gray-900 sm:text-sm rounded-lg 
    //                               focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
    //                               dark:bg-gray-700 dark:border-gray-600 
    //                               dark:placeholder-gray-400 dark:text-white 
    //                               dark:focus:ring-blue-500 dark:focus:border-blue-500"
    //               value={password} onChange={(e) => setPassword(e.target.value)}
    //               required />
    //           </div>
    //           <div className="flex items-center justify-between">

    //           </div>
    //           <button type="submit"
    //             className="w-full px-2 py-1 border 
    //                   border-slate-800 rounded-lg font-bold uppercase text-xs 
    //                   bg-slate-400  
    //                   -rotate-0 hover:rotate-2 transition-all "
    //             onClick={onClickSubmit}>Sign in</button>
    //           <p className="text-sm font-light text-gray-500 dark:text-gray-400">
    //             Don’t have an account yet?<br />
    //             <Link to={"/signup"}
    //               className="font-medium text-primary-600 hover:underline dark:text-primary-500">Sign up</Link>
    //           </p>
    //         </form>
    //       </div>
    //     </div>
    //   </div>
    // </section>




  )
}






// import "./Auth.scss";
// import { Link, Navigate, redirect, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { setToken, setUser } from "../../store/global";
// import { RootStateI } from "../../store/CreateStore";
// import Cookies from "js-cookie";
// import { stringify } from "querystring";


// export default function Auth() {
//   const [roles, setRoles] = useState<string>("");
//   const [email, setEmail] = useState<string>("");
//   const [errorMessage, setErrorMessage] = useState<string>("");
//   const [password, setPassword] = useState<string>("");


//   //memorisé le token on a recuperé
//   const token = useSelector((state: RootStateI) => state.global.token)

//   //navigate vers les page sécurisé en utilisant les token
//   const navigate = useNavigate();

//   const dispatch = useDispatch()

//   const parseJwt = (token: string) => {
//     var base64Url = token.split('.')[1];
//     var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//     var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
//       return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
//     }).join(''));

//     return JSON.parse(jsonPayload);
//   }

//   const onClickSubmit = async (e: any) => {
//     setErrorMessage('')
//     e.preventDefault()

//     const form = { email, password }

//     // faire un call API afin de récupérer le token
//     // do / what for/ why
//     const response = await fetch(
//       `${import.meta.env.VITE_API_URL}/api/login_check`, {// url API
//       method: 'POST',// method HTTP
//       headers: { // headers
//         'Content-Type': 'application/json'// type de contenu,
//       },
//       body: JSON.stringify(form)// le corps de la data que j'envoie au serveur (email / password/ roles)
//     })

//     const { token } = await response.json();

//     // je vérifie que j'ai bien un token dans la réponse
//     if (token) {// j'ai bien un token donc je peux récupérer le token pour le mémoriser dans l'application

//       //dispatcher role de user
//       const { username, roles, exp } = parseJwt(token);
//       dispatch(setUser({ username, roles, exp }))

//       // mémoriser dans l'application le token pour rediriger vers la page accueil
//       // setUser()
//       dispatch(setToken(token))

//       Cookies.set('token', token, { expires: exp })

//       //memoriser user dans cookies
//       const userToString = JSON.stringify({ username, roles, exp }) //transformer objet en string
//       Cookies.set('user', userToString, { expires: exp })

//       console.log(username, roles.includes("ROLE_ADMIN"))
//       // localStorage.setItem("token", token);

//     } else {
//       // je n'ai pas de token donc j'affiche une erreur
//       // je fais apparaitre une notification ou n'importe quoi pour dire à l'utilisateur que l'identification a fail
//       setErrorMessage('CANNOT LOGIN')
//     }
//   };
//   //-----------//
//   // rediriger vers la page accueil pour pouvoir commencer à jouer par exemple
//   // redirectHome()

//   if (token) {
//     return <Navigate to="/" />
//   }

//   return (
//     <section className="bg-gray-50 dark:bg-gray-900">
//       <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

//         <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 
//                       dark:bg-gray-800 dark:border-gray-700">
//           <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
//             <h1 className="text-xl font-bold leading-tight tracking-tight 
//                         text-gray-900 md:text-2xl dark:text-white">
//               Sign in to your account
//             </h1>
//             <form className="space-y-4 md:space-y-6" action="#">
//               <div>
//                 <label htmlFor="email"
//                   className="block mb-2 text-sm font-medium text-gray-900 
//                                   dark:text-white">Your email</label>
//                 <input type="email"
//                   name="email"
//                   id="email"
//                   className="bg-gray-50 border border-gray-300 
//                                   text-gray-900 sm:text-sm rounded-lg 
//                                   focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
//                                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
//                                   dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
//                   placeholder="name@company.com"
//                   value={email} onChange={(e) => setEmail(e.target.value)}
//                   required />
//               </div>
//               <div>
//                 <label htmlFor="password"
//                   className="block mb-2 text-sm font-medium 
//                                   text-gray-900 dark:text-white">Password</label>
//                 <input type="password"
//                   name="password"
//                   id="password"
//                   placeholder="••••••••"
//                   className="bg-gray-50 border border-gray-300 
//                                   text-gray-900 sm:text-sm rounded-lg 
//                                   focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
//                                   dark:bg-gray-700 dark:border-gray-600 
//                                   dark:placeholder-gray-400 dark:text-white 
//                                   dark:focus:ring-blue-500 dark:focus:border-blue-500"
//                   value={password} onChange={(e) => setPassword(e.target.value)}
//                   required />
//               </div>
//               <div className="flex items-center justify-between">

//               </div>
//               <button type="submit"
//                 className="w-full px-2 py-1 border 
//                       border-slate-800 rounded-lg font-bold uppercase text-xs 
//                       bg-slate-400  
//                       -rotate-0 hover:rotate-2 transition-all "
//                 onClick={onClickSubmit}>Sign in</button>
//               <p className="text-sm font-light text-gray-500 dark:text-gray-400">
//                 Don’t have an account yet?<br />
//                 <Link to={"/signup"}
//                   className="font-medium text-primary-600 hover:underline dark:text-primary-500">Sign up</Link>
//               </p>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>

//   )
// }
