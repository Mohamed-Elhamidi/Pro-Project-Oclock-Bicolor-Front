import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <main>
        <div className="p-5 mb-4 bg-body-tertiary rounded-3">
          <div className="container-fluid border py-5">
            <h1 className="display-5 fw-bold">Ranking</h1>
            <p className="col-md-8 fs-4"></p>
            <Link to={"/highscore"} className="btn btn-primary btn-sm">Highscore</Link>
          </div>
          <div className="row align-items-md-stretch">
            <div className="col-md-4">
              <div className="h-100 p-5 text-bg-dark border rounded-3">
                <h2>Game 1</h2>
                <p>description</p>
                <Link to={"/game1"} className="btn btn-primary">PLAY</Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="h-100 p-5 text-bg-dark border rounded-3">
                <h2>Game 1 back</h2>
                <p>description</p>
                <Link to={"/game2"} className="btn btn-primary">PLAY</Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="h-100 p-5 text-bg-dark border rounded-3">
                <h2>Game 3</h2>
                <p>description</p>
                <Link to={"/game3"} className="btn btn-primary">PLAY</Link>
              </div>
            </div>
          </div>
        </div>
      </main>


    </>

  )
}
