import { useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { RootStateI } from "../../store/CreateStore";

export default function GameList(){
  const token = useSelector((state: RootStateI) => state.global.token)
  
  const navigate = useNavigate();
  if (!token) {
    return <Navigate to="/error" />
  }
  return(
    <div className="gameList bg-slate-600  border border-slate-500">
      <div className="w-full xl:w-1/3 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-1 items-center">
              <div className="font-semibold text-white text-lg">Liste des jeux</div>
              <div className="text-white text-opacity-50">(3)</div>
            </div>
            <div className="px-2 py-1 border border-slate-800 rounded-lg font-bold uppercase text-xs bg-slate-400 rotate-3 hover:rotate-0 transition-all">Voir plus</div>
          </div>


          <div className="grid h-full md:grid-cols-4 xl:grid-cols-2 grid-flow-row gap-4">
            <Link to={"/game1"}>
              <div className="relative overflow-hidden rounded-xl">
                <img  className='h-64 w-full object-cover hover:scale-150 transition-all rounded-xl' 
                      src="./assets/Bicolor-Background/25.jpg" 
                      alt="" />
                <div className="absolute text-center py-2 
                                border-t bottom-0 left-0 right-0 w-full backdrop-filter backdrop-blur-xl 
                                rounded-xl">
                  <div className="text-white font-semibold  text-sm uppercase">
                    guess the color
                  </div>
                </div>
              </div>
            </Link>
            <div className="relative overflow-hidden  rounded-xl">
              <Link to={"/game2"}>
                <img className='h-64 w-full object-cover rounded-xl  hover:scale-150 transition-all' src="./assets/Bicolor-Background/23.jpg" alt="" />
                <div className="absolute text-center py-2 border-t bottom-0 left-0 right-0 w-full backdrop-filter backdrop-blur-xl rounded-xl">
                  <div className="text-white font-semibold  text-sm uppercase">
                    classify colors
                  </div>
                </div>
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-xl ">
              <Link to={"/game3"}>
                <img className='h-64 w-full object-cover rounded-xl  hover:scale-150 transition-all' src="./assets/Bicolor-Background/22.jpg" alt="" />
                <div className="absolute text-center py-2 border-t bottom-0 left-0 right-0 w-full backdrop-filter backdrop-blur-xl rounded-xl">
                  <div className="text-white font-semibold text-sm uppercase">
                    guess the hexa color
                  </div>
                </div>
              </Link>
            </div>
            <div className="relative bg-slate-950 overflow-hidden  rounded-xl">

            {/* <Link to={"/game4"}> */}
            <div className="relative overflow-hidden ">
                <img className='h-64 w-full object-cover rounded-xl  hover:scale-150 transition-all' src="./assets/Bicolor-Background/24.jpg" alt="" />
                <div className="absolute text-center py-2 border-t bottom-0 left-0 right-0 w-full backdrop-filter backdrop-blur-xl rounded-xl">
                  <div className="text-white font-semibold text-sm uppercase">
                    next game coming soon
                  </div>
                </div>
            </div>
            {/* </Link> */}
            </div>
          </div>
        </div>
    </div>
  )
}