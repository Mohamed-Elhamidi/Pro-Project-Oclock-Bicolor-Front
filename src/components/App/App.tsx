import './App.scss';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <nav className='navbar d-flex'>
          <div><li><img src="#" alt="Bicolor" /></li></div>
          <div className='navLink1 d-flex'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Highscore</a></li>
            <li><a href="#">Games</a></li>
          </div>
          <div className='navLink2 d-flex'>
            <li><a href="#">AUTH</a></li>
            <li><a href="#">Profile</a></li>
          </div>
        </nav>
      </header>
      <main>
        <div className='main d-flex'>
          <div className='gameList d-flex'>
            <div className='game'>game1</div>
            <div className='game'>game2</div>
            <div className='game'>game3</div>
          </div>
          <div className='rank'>ranking</div>
        </div>
      </main>
      <footer className='d-flex'>
        <li><a href="#">about</a></li>
        <div className='sociaux d-flex'>
          <li><a href="#">twiter</a></li>
          <li><a href="#">facebook</a></li>
          <li><a href="#">discord</a></li>
          <li><a href="#">instagram</a></li>
        </div>
      </footer>
    </div>
  );
}

export default App;
