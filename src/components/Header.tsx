import Cookies from 'js-cookie';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootStateI } from '../store/CreateStore';
import { setToken, setUser } from '../store/global';

export default function Header() {
  const token = useSelector((state: RootStateI) => state.global.token);
  const dispatch = useDispatch();
  const user = useSelector((state: RootStateI) => state.global.user);

  // ********States pour gérer le menu hamburger
  const [burger_class, setBurgerClass] = useState('burger-bar unclicked');
  const [menu_class, setMenuClass] = useState('menu hidden');
  const [isMenuClicked, setIsMenuClicked] = useState(false);

  const logOut = (e: any) => {
    e.preventDefault();
    dispatch(setToken(null)); // à regarder dispatch/ useDispatch/ setToken()
    dispatch(setUser(null));
    Cookies.remove('token');
    Cookies.remove('user');
    console.log(Cookies.remove);
  };

  // *********Fonction pour basculer le menu hamburger
  const toggleMenu = () => {
    if (!isMenuClicked) {
      setBurgerClass('burger-bar clicked');
      setMenuClass('menu visible');
    } else {
      setBurgerClass('burger-bar unclicked');
      setMenuClass('menu hidden');
    }
    setIsMenuClicked(!isMenuClicked);
  };

  return (
    <div className="relative bg-slate-600  border border-slate-500">
      <div
        className="absolute mx-auto flex justify-between left-0 right-0 rounded-2xl p-4  
                bg-slate-800 bg-opacity-75 backdrop-filter 
                backdrop-blur-sm filters m-4"
      >
        <div className={`font-bold text-4xl text-white title ${burger_class}`}>
          <Link to={'/'}>Bicolor</Link>
        </div>
        <div className="flex justify-center mr-14 lg:mr-0 ">
          <button
            className={`absolute top-5 right-0 mx-4 lg:hidden ${
              isMenuClicked ? 'clicked' : 'unclicked'
            }`}
            onClick={toggleMenu}
          >
            {isMenuClicked ? (
              // icône croix lorsque le menu est visible: clicked
              <svg
                className="h-8 w-8 text-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 384 512"
              >
                <path
                  fill="#ffffff"
                  d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"
                />
              </svg>
            ) : (
              // icône du menu standard : Unclicked
              <svg
                className="h-7 w-7 text-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              >
                <path
                  fill="#ffffff"
                  d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"
                />
              </svg>
            )}
          </button>

          <div
            className={`lg:flex lg:justify-center lg:gap-[270px] xl:gap-[340px] xxl:gap-[470px] ${menu_class}`}
          >
            <div className=" lg:flex lg:justify-center lg:gap-12">
              <div className="text-white">
                <Link to={'/'}>
                  <button>
                    <svg
                      className="w-8 h-8 fill-white"
                      xmlns="http://www.w3.org/2000/svg"
                      height="1em"
                      viewBox="0 0 576 512"
                    >
                      <path d="M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 2.7-.2 5.4-.5 8.1V472c0 22.1-17.9 40-40 40H456c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1H416 392c-22.1 0-40-17.9-40-40V448 384c0-17.7-14.3-32-32-32H256c-17.7 0-32 14.3-32 32v64 24c0 22.1-17.9 40-40 40H160 128.1c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2H104c-22.1 0-40-17.9-40-40V360c0-.9 0-1.9 .1-2.8V287.6H32c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z" />
                    </svg>
                  </button>
                </Link>
              </div>
              <div className="text-white">
                <Link to={'/games'}>
                  <button>
                    <svg
                      className="w-10 h-9 fill-white"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                    >
                      <path
                        d="M17 4C20.3137 4 23 6.68629 23 10V14C23 17.3137 20.3137 20 17 20H7C3.68629 20 1 17.3137 1 14V10C1 6.68629 3.68629 4 7 4H17ZM10 9H8V11H6V13H7.999L8 15H10L9.999 13H12V11H10V9ZM18 13H16V15H18V13ZM16 9H14V11H16V9Z"
                        fill="rgba(255,255,255,1)"
                      ></path>
                    </svg>
                  </button>
                </Link>
              </div>
              <div className="text-white">
                <Link to={'/highscore'}>
                  <button>
                    <svg
                      className="w-8 h-8 fill-white "
                      xmlns="http://www.w3.org/2000/svg"
                      height="1em"
                      viewBox="0 0 576 512"
                    >
                      <path d="M400 0H176c-26.5 0-48.1 21.8-47.1 48.2c.2 5.3 .4 10.6 .7 15.8H24C10.7 64 0 74.7 0 88c0 92.6 33.5 157 78.5 200.7c44.3 43.1 98.3 64.8 138.1 75.8c23.4 6.5 39.4 26 39.4 45.6c0 20.9-17 37.9-37.9 37.9H192c-17.7 0-32 14.3-32 32s14.3 32 32 32H384c17.7 0 32-14.3 32-32s-14.3-32-32-32H357.9C337 448 320 431 320 410.1c0-19.6 15.9-39.2 39.4-45.6c39.9-11 93.9-32.7 138.2-75.8C542.5 245 576 180.6 576 88c0-13.3-10.7-24-24-24H446.4c.3-5.2 .5-10.4 .7-15.8C448.1 21.8 426.5 0 400 0zM48.9 112h84.4c9.1 90.1 29.2 150.3 51.9 190.6c-24.9-11-50.8-26.5-73.2-48.3c-32-31.1-58-76-63-142.3zM464.1 254.3c-22.4 21.8-48.3 37.3-73.2 48.3c22.7-40.3 42.8-100.5 51.9-190.6h84.4c-5.1 66.3-31.1 111.2-63 142.3z" />
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-center gap-2 mr-2">
              {user && user.roles.includes('ROLE_ADMIN') && (
                <div className="text-white">
                  <a
                    href={`${import.meta.env.VITE_API_URL}/admin/login`}
                    className="nav-link"
                  >
                    <button>
                      <svg
                        className="w-8 h-8 fill-white"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 14V22H4C4 17.5817 7.58172 14 12 14ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM21 17H22V22H14V17H15V16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16V17ZM19 17V16C19 15.4477 18.5523 15 18 15C17.4477 15 17 15.4477 17 16V17H19Z"
                          fill="rgba(255,255,255,1)"
                        ></path>
                      </svg>
                    </button>
                  </a>
                </div>
              )}

              <div className="text-white flex flex-col lg:flex-row">
                {user ? (
                  <>
                    <Link to={'/profile'} className="text-white m-2">
                      {user.username}
                    </Link>
                    <button type="button" onClick={logOut}>
                      <svg
                        className="w-8 h-8 fill-white"
                        xmlns="http://www.w3.org/2000/svg"
                        height="1em"
                        viewBox="0 0 512 512"
                      >
                        <path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z" />
                      </svg>
                    </button>
                  </>
                ) : (
                  <div className="">
                    <Link to={'/auth'} className="">
                      <button>
                        <svg
                          className="w-8 h-8 fill-white"
                          xmlns="http://www.w3.org/2000/svg"
                          height="1em"
                          viewBox="0 0 512 512"
                        >
                          <path d="M217.9 105.9L340.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L217.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1L32 320c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM352 416l64 0c17.7 0 32-14.3 32-32l0-256c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0c53 0 96 43 96 96l0 256c0 53-43 96-96 96l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z" />
                        </svg>
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <img
        className="h-96 w-full object-cover"
        src="./assets/Bicolor-Background/Gaming.jpg"
        alt=""
      />
    </div>
  );
}














// ******ANCIEN CODE ANCIEN BURGER MENU******************************************


// import Cookies from "js-cookie";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { RootStateI } from "../store/CreateStore";
// import { setToken, setUser } from "../store/global";

// export default function Header() {
//   const token = useSelector((state: RootStateI) => state.global.token)
//   const dispatch = useDispatch()
//   const user = useSelector((state: RootStateI) => state.global.user)

//    // ********States pour gérer le menu hamburger
//    const [burger_class, setBurgerClass] = useState("burger-bar unclicked");
//    const [menu_class, setMenuClass] = useState("menu hidden");
//    const [isMenuClicked, setIsMenuClicked] = useState(false);

//   const logOut = (e: any) => {
//     e.preventDefault()
//     dispatch(setToken(null)) // à regarder dispatch/ useDispatch/ setToken()
//     dispatch(setUser(null))
//     Cookies.remove("token");
//     Cookies.remove("user");
//     console.log(Cookies.remove)
//   }


//   // *********Fonction pour basculer le menu hamburger
//   const toggleMenu = () => {
//     if (!isMenuClicked) {
//       setBurgerClass("burger-bar clicked");
//       setMenuClass("menu visible");
//     } else {
//       setBurgerClass("burger-bar unclicked");
//       setMenuClass("menu hidden");
//     }
//     setIsMenuClicked(!isMenuClicked);
//   }
  
//   return (
// <div className='relative bg-slate-600  border border-slate-500'>
//   <div className="absolute mx-auto flex justify-between left-0 right-0 rounded-2xl p-4  
//                 bg-slate-800 bg-opacity-75 backdrop-filter 
//                 backdrop-blur-sm filters m-4">
//     <div className={`font-bold text-4xl text-white title ${burger_class}`}>
//       <Link to={"/"}>Bicolor</Link>
//     </div>
//     <button className={`lg:hidden ${isMenuClicked ? 'clicked' : 'unclicked'}`} onClick={toggleMenu}>
//             {/* <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
//             </svg> */}

//             <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
//             <path fill="#ffffff" d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"/></svg>


//     </button>
//     <div className={`lg:flex lg:justify-center lg:gap-12 ${menu_class}`}>
//       <div className='text-white'>
//         <Link to={"/"}>
//           <button>
//           <svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 576 512"><path d="M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 2.7-.2 5.4-.5 8.1V472c0 22.1-17.9 40-40 40H456c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1H416 392c-22.1 0-40-17.9-40-40V448 384c0-17.7-14.3-32-32-32H256c-17.7 0-32 14.3-32 32v64 24c0 22.1-17.9 40-40 40H160 128.1c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2H104c-22.1 0-40-17.9-40-40V360c0-.9 0-1.9 .1-2.8V287.6H32c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z"/></svg>
//           </button>
//           </Link>
//       </div>
//       <div className='text-white'>
//         <Link to={"/games"}>
//           <button><svg className='w-10 h-9 fill-white'  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M17 4C20.3137 4 23 6.68629 23 10V14C23 17.3137 20.3137 20 17 20H7C3.68629 20 1 17.3137 1 14V10C1 6.68629 3.68629 4 7 4H17ZM10 9H8V11H6V13H7.999L8 15H10L9.999 13H12V11H10V9ZM18 13H16V15H18V13ZM16 9H14V11H16V9Z" fill="rgba(255,255,255,1)"></path></svg></button>
//           {/* <button><svg className='w-9 h-9 fill-white' xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 640 512"><path d="M192 64C86 64 0 150 0 256S86 448 192 448H448c106 0 192-86 192-192s-86-192-192-192H192zM496 168a40 40 0 1 1 0 80 40 40 0 1 1 0-80zM392 304a40 40 0 1 1 80 0 40 40 0 1 1 -80 0zM168 200c0-13.3 10.7-24 24-24s24 10.7 24 24v32h32c13.3 0 24 10.7 24 24s-10.7 24-24 24H216v32c0 13.3-10.7 24-24 24s-24-10.7-24-24V280H136c-13.3 0-24-10.7-24-24s10.7-24 24-24h32V200z"/></svg></button> */}
//           </Link>
//       </div>
//       <div className='text-white'>
//         <Link to={"/highscore"}>
//         <button><svg className='w-8 h-8 fill-white 'xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 576 512"><path d="M400 0H176c-26.5 0-48.1 21.8-47.1 48.2c.2 5.3 .4 10.6 .7 15.8H24C10.7 64 0 74.7 0 88c0 92.6 33.5 157 78.5 200.7c44.3 43.1 98.3 64.8 138.1 75.8c23.4 6.5 39.4 26 39.4 45.6c0 20.9-17 37.9-37.9 37.9H192c-17.7 0-32 14.3-32 32s14.3 32 32 32H384c17.7 0 32-14.3 32-32s-14.3-32-32-32H357.9C337 448 320 431 320 410.1c0-19.6 15.9-39.2 39.4-45.6c39.9-11 93.9-32.7 138.2-75.8C542.5 245 576 180.6 576 88c0-13.3-10.7-24-24-24H446.4c.3-5.2 .5-10.4 .7-15.8C448.1 21.8 426.5 0 400 0zM48.9 112h84.4c9.1 90.1 29.2 150.3 51.9 190.6c-24.9-11-50.8-26.5-73.2-48.3c-32-31.1-58-76-63-142.3zM464.1 254.3c-22.4 21.8-48.3 37.3-73.2 48.3c22.7-40.3 42.8-100.5 51.9-190.6h84.4c-5.1 66.3-31.1 111.2-63 142.3z"/></svg></button>
//           </Link>
//       </div>
//     </div>
//     <div className='flex justify-center gap-4 mr-8'>
      
//       {user && user.roles.includes("ROLE_ADMIN") && 
//         <div className="text-white">
//           <a href={`${import.meta.env.VITE_API_URL}/admin/login`} className="nav-link" >
//             <button><svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 14V22H4C4 17.5817 7.58172 14 12 14ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM21 17H22V22H14V17H15V16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16V17ZM19 17V16C19 15.4477 18.5523 15 18 15C17.4477 15 17 15.4477 17 16V17H19Z" fill="rgba(255,255,255,1)"></path></svg></button>
//             </a>
//         </div>}

//       <div className='text-white'>
//         {user ? 
//         <>
//           <Link to={'/profile'} className='text-white m-2'>{user.username}</Link>
//             <button type="button" onClick={logOut} > 
//             <svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512"><path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"/></svg>
//             </button>
//         </> : 
//           <div className=""><Link to={"/auth"} className="" >
//             <button>
//             <svg className='w-8 h-8 fill-white' xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512"><path d="M217.9 105.9L340.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L217.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1L32 320c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM352 416l64 0c17.7 0 32-14.3 32-32l0-256c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0c53 0 96 43 96 96l0 256c0 53-43 96-96 96l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>

//             </button>
//           </Link></div>}
//       </div>
      
//     </div>
//   </div>
//   <img className='h-96 w-full object-cover' src="./assets/Bicolor-Background/Gaming.jpg" alt="" />
  
// </div>
    
  

//   )
// }























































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
