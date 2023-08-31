export default function Profile() {
  return (
    <div className="profile text-white text-2xl">
      <div className="username">
        <h1>USERNAME</h1>
        <button type="button" className="edit">Edit</button>
      </div>
      <div className="info-user">
        <div className="score-user">My Score</div>
        <div className="stat-user">My Statisti</div>
      </div>
    </div>
  )
}