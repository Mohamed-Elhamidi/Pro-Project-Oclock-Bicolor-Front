import Cookies from "js-cookie";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { RootStateI } from "../store/CreateStore";
import { setToken, setUser } from "../store/global";

export default function Header() {
  const token = useSelector((state: RootStateI) => state.global.token)
  const dispatch = useDispatch()
  const user = useSelector((state: RootStateI) => state.global.user)

   // ********States pour gérer le menu hamburger
   const [burger_class, setBurgerClass] = useState("burger-bar unclicked");
   const [menu_class, setMenuClass] = useState("menu hidden");
   const [isMenuClicked, setIsMenuClicked] = useState(false);

  const logOut = (e: any) => {
    e.preventDefault()
    dispatch(setToken(null)) // à regarder dispatch/ useDispatch/ setToken()
    dispatch(setUser(null))
    Cookies.remove("token");
    Cookies.remove("user");
    console.log(Cookies.remove)
  }


  // *********Fonction pour basculer le menu hamburger
  const toggleMenu = () => {
    if (!isMenuClicked) {
      setBurgerClass("burger-bar clicked");
      setMenuClass("menu visible");
    } else {
      setBurgerClass("burger-bar unclicked");
      setMenuClass("menu hidden");
    }
    setIsMenuClicked(!isMenuClicked);
  }
  
  return (
<div className='relative bg-slate-600  border border-slate-500'>
  <div className="absolute mx-auto flex justify-between left-0 right-0 rounded-lg p-4  
                bg-slate-800 bg-opacity-75 backdrop-filter 
                backdrop-blur-sm filters m-4">
    <div className={`font-bold text-4xl text-white title ${burger_class}`}>
      <Link to={"/"}>Bicolor</Link>
    </div>
    <button className={`lg:hidden ${isMenuClicked ? 'clicked' : 'unclicked'}`} onClick={toggleMenu}>
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
    </button>
    <div className={`lg:flex lg:justify-center lg:gap-12 ${menu_class}`}>
      <div className='text-white'>
        <Link to={"/"}>
          <button><svg className='w-8 h-8 white'  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 20.0001C20 20.5524 19.5523 21.0001 19 21.0001H5C4.44772 21.0001 4 20.5524 4 20.0001V11.0001L1 11.0001L11.3273 1.61162C11.7087 1.26488 12.2913 1.26488 12.6727 1.61162L23 11.0001L20 11.0001V20.0001ZM8 15.0001V17.0001H16V15.0001H8Z" fill="rgba(255,255,255,1)"></path></svg></button>
          </Link>
      </div>
      <div className='text-white'>
        <Link to={"/games"}>
          <button><svg className='w-9 h-9 fill-white ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17 4C20.3137 4 23 6.68629 23 10V14C23 17.3137 20.3137 20 17 20H7C3.68629 20 1 17.3137 1 14V10C1 6.68629 3.68629 4 7 4H17ZM10 9H8V11H6V13H7.999L8 15H10L9.999 13H12V11H10V9ZM18 13H16V15H18V13ZM16 9H14V11H16V9Z"></path></svg></button>
          </Link>
      </div>
      <div className='text-white'>
        <Link to={"/highscore"}>
          <button><svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M13.0049 16.941V19.0029H18.0049V21.0029H6.00488V19.0029H11.0049V16.941C7.05857 16.4489 4.00488 13.0825 4.00488 9.00293V3.00293H20.0049V9.00293C20.0049 13.0825 16.9512 16.4489 13.0049 16.941ZM1.00488 5.00293H3.00488V9.00293H1.00488V5.00293ZM21.0049 5.00293H23.0049V9.00293H21.0049V5.00293Z" fill="rgba(255,255,255,1)"></path></svg></button>
          </Link>
      </div>
    </div>
    <div className='flex justify-center gap-4 mr-8'>
      
      {user && user.roles.includes("ROLE_ADMIN") && 
        <div className="text-white">
          <a href={`http://0.0.0.0:8000/admin/users`} className="nav-link" >
            <button><svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 14V22H4C4 17.5817 7.58172 14 12 14ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM21 17H22V22H14V17H15V16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16V17ZM19 17V16C19 15.4477 18.5523 15 18 15C17.4477 15 17 15.4477 17 16V17H19Z" fill="rgba(255,255,255,1)"></path></svg></button>
            </a>
        </div>}

      <div className='text-white'>
        {user ? 
        <>
          <Link to={'/profile'} className='text-white m-2'>{user.username}</Link>
            <button type="button" onClick={logOut} > 
            <svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM17 16L22 12L17 8V11H9V13H17V16Z" fill="rgba(255,255,255,1)"></path></svg>
            </button>
        </> : 
          <div className=""><Link to={"/auth"} className="" >
            <button><svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10 11H4V3C4 2.44772 4.44772 2 5 2H19C19.5523 2 20 2.44772 20 3V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V13H10V16L15 12L10 8V11Z" fill="rgba(255,255,255,1)"></path></svg></button>
          </Link></div>}
      </div>
      
    </div>
  </div>
  <img className='h-96 w-full object-cover' src="./assets/Bicolor-Background/Gaming.jpg" alt="" />
  
</div>
    
  

  )
}




















// import Cookies from "js-cookie";
// import { useDispatch, useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { RootStateI } from "../store/CreateStore";
// import { setToken, setUser } from "../store/global";


// export default function Header() {
//   const token = useSelector((state: RootStateI) => state.global.token)
//   const dispatch = useDispatch()
//   const user = useSelector((state: RootStateI) => state.global.user)

//   const logOut = (e: any) => {
//     e.preventDefault()
//     dispatch(setToken(null)) // à regarder dispatch/ useDispatch/ setToken()
//     dispatch(setUser(null))
//     Cookies.remove("token");
//     Cookies.remove("user");
//     console.log(Cookies.remove)
//   }

//   return (
//        <div className="">
//          <div className='relative bg-slate-600  border border-slate-500'>
//             <div className="absolute flex justify-between left-0 right-0  rounded-lg p-4  
//                           bg-slate-800 bg-opacity-75 backdrop-filter 
//                           backdrop-blur-sm filters m-4">
//               <div className='font-bold text-4xl text-white title'>
//                 <Link to={"/"}>Bicolor</Link>
//               </div>
//               <div className='flex justify-center gap-4'>
//                 <div className='text-white'>
//                   <Link to={"/"}>Home</Link>
//                 </div>
//                 <div className='text-white'>
//                   <Link to={"/games"}>Games</Link>
//                 </div>
//                 <div className='text-white'>
//                   <Link to={"/highscore"}>HighScore</Link>
//                 </div>
//               </div>
//               <div className='flex justify-center gap-3'>
                
//                 {user && user.roles.includes("ROLE_ADMIN") && 
//                   <div className="text-white">
//                     {/* <button onClick={handleAdminClick} className="nav-link">Admin</button> */}
//                     <a href={`http://0.0.0.0:8000/admin/users/`} className="nav-link" >Admin</a>
//                   </div>}

//                 <div className='text-white'>
//                   {user ? 
//                   <>
//                     <Link to={'/profile'} className='text-white'>{user.username}</Link>
//                       <button type="button" onClick={logOut} > Logout</button>
//                   </> : 
//                     <div className=""><Link to={"/auth"} className="" >AUTH</Link></div>}
//                 </div>
                
//               </div>
//             </div>
//             <img className='h-96 w-full object-cover' src="./assets/Bicolor-Background/Gaming.jpg" alt="background-Header" />
//             {/* <div className='absolute left-0 top-0 bottom-0 right-0 w-full h-full flex gap-4 justify-center items-center flex-col'>
//               <div className='text-4xl text-center font-semibold backdrop-filter backdrop-blur-sm rounded-xl text-white'>Lorem ipsum dolor sit amet.</div>
//               <div className='text-lg  backdrop-filter backdrop-blur-sm rounded-xl text-white text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum quam, necessitatibus fugiat quibusdam itaque expedita?</div>
//             </div> */}
//           </div>
//         </div>

//   )
// }










































// import Cookies from "js-cookie";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, Navigate } from "react-router-dom";
// import { RootStateI } from "../store/CreateStore";
// import { setToken, setUser } from "../store/global";

// export default function Header() {
//   const token = useSelector((state: RootStateI) => state.global.token)
//   const dispatch = useDispatch()
//   const user = useSelector((state: RootStateI) => state.global.user)

//   const [errorMessage, setErrorMessage] = useState<string>("");
//   async function getAdminRoute() {
//     setErrorMessage('')

//     const response: Response = await fetch(
//       `${import.meta.env.VITE_API_URL}/api/login_check`, {// url API
//       method: 'POST',// method HTTP
//       headers: { // headers
//         'Content-Type': 'application/json',// type de contenu,
//       },
//     })
//     const token = await response.json()
//     if (token) {
//       return <Navigate to="http://127.0.0.1:8000/admin/users" />
//     } else {
//       setErrorMessage('you are not authorizied')
//     }
//   }

//   const logOut = (e: any) => {
//     e.preventDefault()
//     dispatch(setToken(null)) // à regarder dispatch/ useDispatch/ setToken()
//     dispatch(setUser(null))
//     Cookies.remove("token");
//   }

//   console.log(user)
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light">
//       <div className="container">
//         <Link to={"/"} className="navbar-brand">BICOLOR</Link>

//         <div className="d-flex ml-auto">
//           <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#globalNavbar" aria-controls="globalNavbar" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
//         </div>

//         <div className="collapse navbar-collapse" id="globalNavbar">
//           <ul className="navbar-nav mr-auto order-1">
//             <li className="nav-item dropdown"><a className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Games</a>
//               <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
//                 <Link to={"/game1"} className="dropdown-item" >Game 1</Link>
//                 <Link to={"/game2"} className="dropdown-item" >Game 1 back</Link>
//                 <Link to={"/game3"} className="dropdown-item" >Game 3</Link>
//               </div>
//             </li>
//             <li className="nav-item"><Link to={"/"} className="nav-link">Home</Link></li>
//             <li className="nav-item"><Link to={"/highscore"} className="nav-link">Highscore</Link></li>
//             {user && user.roles.includes("ROLE_ADMIN") && <li className="nav-item"><button onClick={getAdminRoute} className="nav-link" >Admin</button></li>}
//           </ul>
//           <ul className="navbar-nav d-none d-lg-flex ml-2 order-3">

//             {user ? <><Link to={'/profile'}>{user.username}</Link>
//               <button type="button" onClick={logOut} > Logout</button></>
//               : <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>}

//           </ul>
//           <ul className="navbar-nav d-lg-none">
//             <li className="nav-item-divider"></li>
//             <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>

//           </ul>
//         </div>
//       </div>
//     </nav >

    
//   )
// }
