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
    Cookies.remove("user");
    console.log(Cookies.remove)
  }
  
  return (
<div className='relative bg-slate-600  border border-slate-500'>
            <div className="absolute flex justify-between left-0 right-0  rounded-lg p-4  
                          bg-slate-800 bg-opacity-75 backdrop-filter 
                          backdrop-blur-sm filters m-4">
              <div className='font-bold text-4xl text-white title'>
                <Link to={"/"}>Bicolor</Link>
              </div>
              <div className='flex justify-center gap-4'>
                <div className='text-white'>
                  <Link to={"/"}>Home</Link>
                </div>
                <div className='text-white'>
                  <Link to={"/games"}>Games</Link>
                </div>
                <div className='text-white'>
                  <Link to={"/highscore"}>HighScore</Link>
                </div>
              </div>
              <div className='flex justify-center gap-3'>
                
                {user && user.roles.includes("ROLE_ADMIN") && 
                  <div className="text-white">
                    <a href={`http://0.0.0.0:8000/admin/users/${token}`} className="nav-link" >Admin</a>
                  </div>}

                <div className='text-white'>
                  {user ? 
                  <>
                    <Link to={'/profile'} className='text-white'>{user.username}</Link>
                      <button type="button" onClick={logOut} > Logout</button>
                  </> : 
                    <div className=""><Link to={"/auth"} className="" >AUTH</Link></div>}
                </div>
                
              </div>
            </div>
            <img className='h-96 w-full object-cover' src="https://www.xtrafondos.com/wallpapers/lauren-fortnite-11187.jpg" alt="" />
            {/* <div className='absolute left-0 top-0 bottom-0 right-0 w-full h-full flex gap-4 justify-center items-center flex-col'>
              <div className='text-4xl text-center font-semibold backdrop-filter backdrop-blur-sm rounded-xl text-white'>Lorem ipsum dolor sit amet.</div>
              <div className='text-lg  backdrop-filter backdrop-blur-sm rounded-xl text-white text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum quam, necessitatibus fugiat quibusdam itaque expedita?</div>
            </div> */}
          </div>
    
    // <nav className=" ">
    //   <div className="container">
    //     <Link to={"/"} className="navbar-brand">BICOLOR</Link>

    //     <div className="d-flex ml-auto">
    //       <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#globalNavbar" aria-controls="globalNavbar" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
    //     </div>

    //     <div className="collapse navbar-collapse" id="globalNavbar">
    //       <ul className="navbar-nav mr-auto order-1">
    //         <li className="nav-item dropdown"><a className="nav-link dropdown-toggle" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Games</a>
    //           <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
    //             <Link to={"/game1"} className="dropdown-item" >Game 1</Link>
    //             <Link to={"/game2"} className="dropdown-item" >Game 1 back</Link>
    //             <Link to={"/game3"} className="dropdown-item" >Game 3</Link>
    //           </div>
    //         </li>
    //         <li className="nav-item"><Link to={"/"} className="nav-link">Home</Link></li>
    //         <li className="nav-item"><Link to={"/highscore"} className="nav-link">Highscore</Link></li>


            
    //         {user && user.roles.includes("ROLE_ADMIN") && <li className="nav-item"><a href="http://0.0.0.0:8000/admin/users" className="nav-link" >Admin</a></li>}
    //       </ul>
    //       <ul className="navbar-nav d-none d-lg-flex ml-2 order-3">

    //         {user ? <><Link to={'/profile'}>{user.username}</Link>
    //           <button type="button" onClick={logOut} > Logout</button></>
    //           : <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>}

    //       </ul>
    //       <ul className="navbar-nav d-lg-none">
    //         <li className="nav-item-divider"></li>
    //         <li className="nav-item"><Link to={"/auth"} className="nav-link" >AUTH</Link></li>

    //       </ul>
    //     </div>
    //   </div>
    // </nav >

  )
}










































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
