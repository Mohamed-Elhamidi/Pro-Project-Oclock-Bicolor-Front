import React from 'react'
import Table from 'react-bootstrap/Table';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import { RootStateI } from '../../store/CreateStore';

function HighScore() {
  //sécurisé la route de highscore avec token
  const token = useSelector((state: RootStateI) => state.global.token)
  const navigate = useNavigate();
  if (!token) {
    return <Navigate to="/error" />
    
  }
  return (
    <div className="row">
      <div className="col">
        <div className="card border-0 flex-fill w-100" data-list="{&quot;valueNames&quot;: [&quot;name&quot;, &quot;email&quot;, &quot;id&quot;, {&quot;name&quot;: &quot;date&quot;, &quot;attr&quot;: &quot;data-signed&quot;}, &quot;status&quot;], &quot;page&quot;: 8}" id="users">
          <div className="card-header border-0 card-header-space-between">
            <h2 className="card-header-title h4 text-uppercase">
              RANKING
            </h2>
          </div>

          <div className="table-responsive">
            <table className="table align-middle table-edge table-hover table-nowrap mb-0">
              <thead className="thead-light">
                <tr>
                  <th className="w-60px">
                    <div className="form-check mb-0">
                      <input className="form-check-input" type="checkbox" value="" id="checkAllCheckboxes" />
                    </div>
                  </th>
                  <th>
                    <a href="javascript: void(0);" className="text-muted list-sort" data-sort="name">
                      Player
                    </a>
                  </th>

                  <th>
                    <a href="javascript: void(0);" className="text-muted list-sort" data-sort="rank">
                      Rank
                    </a>
                  </th>
                  <th>
                    <a href="javascript: void(0);" className="text-muted list-sort" data-sort="score">
                      Score
                    </a>
                  </th>
                  <th className="w-150px min-w-150px">
                    <a href="javascript: void(0);" className="text-muted list-sort" data-sort="gameId">
                      GameId
                    </a>
                  </th>
                </tr>
              </thead>

              <tbody className="list"><tr>
                <td>
                  <div className="form-check mb-0">
                    <input className="form-check-input" type="checkbox" value="" />
                  </div>
                </td>
                <td>
                  <span className="name fw-bold">Player 1</span>
                </td>
                <td className="rank">#1</td>
                <td className="score" data-signed="1648252800">score total number</td>
                <td className="gameId"><span className="legend-circle bg-success"></span>name of game</td>
              </tr><tr>

                  <td>
                    <div className="form-check mb-0">
                      <input className="form-check-input" type="checkbox" value="" />
                    </div>
                  </td>
                  <td>
                    <span className="name fw-bold">Player 2</span>
                  </td>
                  <td className="rank">#2</td>
                  <td className="score" data-signed="1648252800">score total number</td>
                  <td className="gameId"><span className="legend-circle bg-success"></span>name of game</td>

                  <td>
                    <div className="form-check mb-0">
                      <input className="form-check-input" type="checkbox" value="" />
                    </div>
                  </td>
                  <td>
                    <span className="name fw-bold">Player 3</span>
                  </td>
                  <td className="rank">#3</td>
                  <td className="score" data-signed="1648252800">score total number</td>
                  <td className="gameId"><span className="legend-circle bg-success"></span>name of game</td>
                </tr></tbody>
            </table>
          </div>

          <div className="card-footer">
            <div className="d-flex justify-content-between align-items-center">
              <div className="me-5 text-secondary small">
                Showing: <span className="list-pagination-page-first">1</span> - <span className="list-pagination-page-last">8</span> of <span className="list-pagination-pages">20</span>
              </div>


              <ul className="pagination list-pagination mb-0" ><li className="page-item active"><a className="page page-link" href="javascript: void(0);" data-i="1" data-page="8">1</a></li><li className="page-item"><a className="page page-link" href="javascript: void(0);" data-i="2" data-page="8">2</a></li><li className="page-item"><a className="page page-link" href="javascript: void(0);" data-i="3" data-page="8">3</a></li></ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HighScore;