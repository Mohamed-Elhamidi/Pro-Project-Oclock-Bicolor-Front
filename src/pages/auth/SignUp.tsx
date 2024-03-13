import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import validator from 'validator';

export default function Signup() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("")
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const navigate = useNavigate()

  const signUpSubmit = async (e: any) => {
    e.preventDefault();
    
    const form = { name, email, password, confirmPassword }
    if (!name.trim()) {
      setErrorMessage("Veuillez saisir un nom.");
      return;
    }

    if (!validator.isEmail(email)) {
      setErrorMessage("Veuillez entrer une adresse email valide");
      return;
    }

if (password.length < 12) {
  setErrorMessage("Le mot de passe doit comporter au moins 12 caractères.");
  return;
}

// Validation de la présence d'une lettre majuscule
if (!/[A-Z]/.test(password)) {
  setErrorMessage("Le mot de passe doit contenir au moins une lettre majuscule.");
  return;
}

// Validation de la présence d'une lettre minuscule
if (!/[a-z]/.test(password)) {
  setErrorMessage("Le mot de passe doit contenir au moins une lettre minuscule.");
  return;
}

// Validation de la présence d'un chiffre
if (!/\d/.test(password)) {
  setErrorMessage("Le mot de passe doit contenir au moins un chiffre.");
  return;
}

// Validation de la présence d'un caractère spécial
if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
  setErrorMessage("Le mot de passe doit contenir au moins un caractère spécial.");
  return;
}

// Vérification de la correspondance des mots de passe
if (password !== confirmPassword) {
  setErrorMessage("Les mots de passe ne correspondent pas.");
  return;
}

// Si toutes les validations passent, le formulaire est considéré comme valide
// Vous pouvez poursuivre avec la soumission du formulaire ou toute autre logique nécessaire.


// ***********password with many requirements*********//
    // faire un call API afin de récupérer le token
    // do / what for/ wh
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/createUser`, {// url API
      method: 'POST',// method HTTP
      headers: { // headers
        'Content-Type': 'application/json'// type de contenu,
      },
      body: JSON.stringify(form)// le corps de la data que j'envoie au serveur (email / password/ roles)
    })

    // const { responseApi } = await response.json();

    if (response.status == 201) {
      // return <Navigate to="/auth" />

      navigate("/auth");

      /**a tester plus tard  */
      // <Navigate to='/auth' replace={true} />
    }
  }

  return (

<>
<div className="flex justify-center items-center ">
      <div className="w-full max-w-md ">
        <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-32">
          <div className="mb-4">
          <h1 className="text-2xl mb-3">Créer un compte</h1>
        {errorMessage && <p>{errorMessage}</p>}
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              Nom
            </label>
            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="name" type="name" placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="adresse email">
              Adresse email
            </label>
            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="inputEmail" type="email" placeholder="adresse email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="mot de passe" >
              Mot de Passe
            </label>
            <input className="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="**********" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <p className="text-red-500 text-xs italic">(12 caractères minimum)</p>
            
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword" >
            Confirmer le mot de passe
            </label>
            <input className="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="confirmPassword" type="password" placeholder="**********" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            {password !== confirmPassword && (
              <p className="text-red-500 text-xs italic">
               les mots de passe ne sont pas identiques
               </p>
                  )}
          </div>
          <div className="flex items-center justify-between">
            <button className="bg-blue-500 hover:bg-blue-700 
                              text-white font-bold py-2 px-4 rounded 
                              focus:outline-none focus:shadow-outline" 
                    type="submit" 
                    onClick={signUpSubmit} >
              Créer un compte
            </button>
            <div className="flex items-center font-bold text-sm text-blue-500 hover:text-blue-800 gap-3">
           
            </div>
          </div>
        </form>
       
      </div>
    </div>
    </>
  )
};

















// import { useSelector } from "react-redux";
// import { Link, Navigate, useNavigate } from "react-router-dom";
// import { RootStateI } from "../../store/CreateStore";

// export default function Signup() {
//   const [name, setName] = useState<string>("");
//   const [email, setEmail] = useState<string>("");
//   const [password, setPassword] = useState<string>("")

//   const navigate = useNavigate()

//   const token = useSelector((state: RootStateI) => state.global.token)

//   const signUpSubmit = async (e: any) => {
//     e.preventDefault();
//     const form = { name, email, password }
    
//     const response = await fetch(
//       `${import.meta.env.VITE_API_URL}/api/createUser`, {// url API
//       method: 'POST',// method HTTP
//       headers: { // headers
//         'Content-Type': 'application/json'// type de contenu,
//       },
//       body: JSON.stringify(form)// le corps de la data que j'envoie au serveur (email / password/ roles)
//     })
//     if (response.ok) {
//       navigate("/auth")
//     }
//   }

//   return (
//     <section className="bg-gray-50 dark:bg-gray-900">
//       <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

//         <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 
//                       dark:bg-gray-800 dark:border-gray-700">
//           <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
//             <h1 className="text-xl font-bold leading-tight tracking-tight 
//                         text-gray-900 md:text-2xl dark:text-white">
//               Create your account here
//             </h1>
//             <form className="space-y-4 md:space-y-6" action="#">
//               <div>
//                 <label htmlFor="name"
//                   className="block mb-2 text-sm font-medium text-gray-900 
//                                   dark:text-white">Your Name</label>
//                 <input type=""
//                   name="name"
//                   id="name"
//                   className="bg-gray-50 border border-gray-300 
//                                   text-gray-900 sm:text-sm rounded-lg 
//                                   focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
//                                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
//                                   dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
//                   placeholder="name@company.com"
//                   value={name} onChange={(e) => setName(e.target.value)}
//                   required />
//               </div>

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

//               <button type="submit"
//                 className="w-full px-2 py-1 border 
//                       border-slate-800 rounded-lg font-bold uppercase text-xs 
//                       bg-slate-400  
//                       -rotate-0 hover:rotate-2 transition-all "
//                 onClick={signUpSubmit}>Sign up</button>

//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// };