const WinnerPage = () => {
  return (
    <main className="winner">
      <div className="winner__wrapper">
        <h1 className="winner__wrapper-heading">
          Game <span>Over!</span>
        </h1>

        <div className="winner__wrapper-scores">
          <div className="winner__score">
            <p>
              Pratik: <span>102</span>
            </p>
          </div>

          <div className="winner__score">
            <p>
              Pranjal: <span>81</span>
            </p>
          </div>

          <div className="winner__score">
            <p>
              Pradeep: <span>89</span>
            </p>
          </div>

          <div className="winner__score">
            <p>
              Renu: <span>75</span>
            </p>
            <span className="won">(Winner)</span>
          </div>
        </div>

        <button className="btn-primary">Restart</button>
      </div>
    </main>
  );
};

export default WinnerPage;
