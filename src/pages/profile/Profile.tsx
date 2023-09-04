

export default function Profile() {
  return (
    <section className="dark:bg-gray-600
                        flex flex-col items-center justify-between 
                        bg-slate-700 p-2 rounded-lg border 
                        border-slate-400
                         ">
      <div className="flex gap-4">
        <div className='cursor-pointer select-none'>
          <img src="https://i.pravatar.cc/300?id=16"
            className='h-12 w-12 rounded-full border-2 border-slate-900'
            alt="person" />
        </div>
        <h1>USERNAME</h1>
        <button>Edit</button>
      </div>

      <div className="flex justify-between p-10">
        <div className="my_score  text-white">list of jeux and score
          <div className="flex flex-col items-center gap-4 xl:gap-16">

            <div className="flex gap-8 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">game 1</div>
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>

            <div className="flex gap-8 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">game 1</div>
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>

            <div className="flex gap-8 leading-none">
              <div className="text-xs font-semibold text-white opacity-50">game 1</div>
              <div className="text-xs font-semibold text-white opacity-50">Score</div>
              <div className="text-white font-semibold text-xs xl:text-md">18 645</div>
            </div>
          </div>
        </div>
        <div className="my_stat text-white p-6">dont know</div>
      </div>
    </section>
  )
}