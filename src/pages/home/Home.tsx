import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>

      <div className="flex flex-col xl:flex-row gap-4 h-full">
        <div className="w-full xl:w-2/3 flex flex-col gap-4">

          <div className="flex justify-between items-center">
            <div className="flex gap-1 items-center">
              <div className="font-semibold text-white text-lg">Classement des joueurs</div>
              <div className="text-white text-opacity-50">(199)</div>
            </div>
            <Link to={'/highscore'} ><button type="button" className="px-2 py-1 border border-slate-800 
                            rounded-lg font-bold uppercase text-xs 
                            bg-slate-400  -rotate-3 hover:rotate-0 
                            transition-all">Voir plus
            </button></Link>
          </div>

          <div className="w-full flex flex-col gap-4">
            <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
              <div className="flex items-center gap-4 xl:gap-16">
                <div className='cursor-pointer select-none'>
                  <img src="https://i.pravatar.cc/300?id=16"
                    className='h-12 w-12 rounded-full border-2 border-slate-900'
                    alt="person" />
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Email</div>
                  <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Score</div>
                  <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
                </div>
              </div>
              <div>
                <div className="flex flex-col gap-1 leading-none text-right">
                  <div className="text-xs font-semibold text-white opacity-50">Position</div>
                  <div className="text-white text-xs xl:text-md font-semibold">1</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
              <div className="flex items-center gap-4 xl:gap-16">
                <div className='cursor-pointer select-none'>
                  <img src="https://i.pravatar.cc/300?id=16" className='h-12 w-12 rounded-full border-2 border-slate-900' alt="person" />
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Email</div>
                  <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Score</div>
                  <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
                </div>
              </div>
              <div>
                <div className="flex flex-col gap-1 leading-none text-right">
                  <div className="text-xs font-semibold text-white opacity-50">Position</div>
                  <div className="text-white text-xs xl:text-md font-semibold">1</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
              <div className="flex items-center gap-4 xl:gap-16">
                <div className='cursor-pointer select-none'>
                  <img src="https://i.pravatar.cc/300?id=16" className='h-12 w-12 rounded-full border-2 border-slate-900' alt="person" />
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Email</div>
                  <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Score</div>
                  <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
                </div>
              </div>
              <div>
                <div className="flex flex-col gap-1 leading-none text-right">
                  <div className="text-xs font-semibold text-white opacity-50">Position</div>
                  <div className="text-white text-xs xl:text-md font-semibold">1</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
              <div className="flex items-center gap-4 xl:gap-16">
                <div className='cursor-pointer select-none'>
                  <img src="https://i.pravatar.cc/300?id=16" className='h-12 w-12 rounded-full border-2 border-slate-900' alt="person" />
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Email</div>
                  <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Score</div>
                  <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
                </div>
              </div>
              <div>
                <div className="flex flex-col gap-1 leading-none text-right">
                  <div className="text-xs font-semibold text-white opacity-50">Position</div>
                  <div className="text-white text-xs xl:text-md font-semibold">1</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg border border-slate-700 ">
              <div className="flex items-center gap-4 xl:gap-16">
                <div className='cursor-pointer select-none'>
                  <img src="https://i.pravatar.cc/300?id=16" className='h-12 w-12 rounded-full border-2 border-slate-900' alt="person" />
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Email</div>
                  <div className="text-white text-xs xl:text-md font-semibold">test@bicolor.io</div>
                </div>
                <div className="flex flex-col gap-1 leading-none">
                  <div className="text-xs font-semibold text-white opacity-50">Score</div>
                  <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
                </div>
              </div>
              <div>
                <div className="flex flex-col gap-1 leading-none text-right">
                  <div className="text-xs font-semibold text-white opacity-50">Position</div>
                  <div className="text-white text-xs xl:text-md font-semibold">1</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full xl:w-1/3 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-1 items-center">
              <div className="font-semibold text-white text-lg">Liste des jeux</div>
              <div className="text-white text-opacity-50">(3)</div>
            </div>
            <Link to={'/games'} ><button type='button'
              className="px-2 py-1 border border-slate-800 rounded-lg 
                            font-bold uppercase text-xs 
                            bg-slate-400 rotate-3 
                            hover:rotate-0 transition-all">Voir plus
            </button></Link>
          </div>


          <div className="grid h-full md:grid-cols-4 xl:grid-cols-2 grid-flow-row gap-4">
            <Link to={"/game1"}>
              <div className="relative overflow-hidden rounded-xl">
                <img className='h-64 w-full object-cover hover:scale-150 transition-all rounded-xl'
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
            <Link to={"/game2"}>
              <div className="relative overflow-hidden  rounded-xl">
                <img className='h-64 w-full object-cover rounded-xl  hover:scale-150 transition-all' src="./assets/Bicolor-Background/23.jpg" alt="" />
                <div className="absolute text-center py-2 border-t bottom-0 left-0 right-0 w-full backdrop-filter backdrop-blur-xl rounded-xl">
                  <div className="text-white font-semibold  text-sm uppercase">
                    classify colors
                  </div>
                </div>
              </div>
            </Link>
            <Link to={"/game3"}>
              <div className="relative overflow-hidden rounded-xl">
                <img className='h-64 w-full object-cover rounded-xl  hover:scale-150 transition-all' src="./assets/Bicolor-Background/22.jpg" alt="" />
                <div className="absolute text-center py-2 border-t bottom-0 left-0 right-0 w-full backdrop-filter backdrop-blur-xl rounded-xl">
                  <div className="text-white font-semibold text-sm uppercase">
                    guess the hexa color
                  </div>
                </div>
              </div>
            </Link>

            {/* <div className="relative bg-slate-950 overflow-hidden  rounded-xl "> </div> */}
            <Link to={"/game4"}>
              <div className="relative overflow-hidden rounded-xl">
                <img className='h-64 w-full object-cover rounded-xl  hover:scale-150 transition-all' src="./assets/Bicolor-Background/24.jpg" alt="" />
                <div className="absolute text-center py-2 border-t bottom-0 left-0 right-0 w-full backdrop-filter backdrop-blur-xl rounded-xl">
                  <div className="text-white font-semibold text-sm uppercase">
                    next game coming soon
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

    </>

  )
}
