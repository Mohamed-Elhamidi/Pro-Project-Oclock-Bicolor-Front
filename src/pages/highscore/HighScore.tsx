import React from 'react'
import Table from 'react-bootstrap/Table';

function HighScore() {
  return (
    <div className='highscore d-flex'>
      <div> titre de la page</div>
      <button className='button-1 button-select' type='button'>Game Selection Dropdown</button>
      <p>Highscore Table</p>
      <table className="table table-bordered table-style">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Username</th>
            <th>Score</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>User 1</td>
            <td>500</td>
            <td>....</td>
          </tr>
          <tr>
            <td>2</td>
            <td>User 2</td>
            <td>480</td>
            <td>...</td>
          </tr>
          <tr>
            <td>3</td>
            <td >User 3</td>
            <td>460</td>
            <td>...</td>
          </tr>
        </tbody>
      </table>
      <button className='button-2 button-wrapscore' type='button'>Pagination</button>

    </div>
  )
}

export default HighScore;