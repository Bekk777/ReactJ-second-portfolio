import "./app-info.css";

const AppInfo = ({ allMoviesCount, favouriteMoviesCount }) => {
  return (
    <div className="app-info">
      <p className="fs-3 text-uppercase ">
        {" "}
        barcha kinolar soni:{allMoviesCount}{" "}
      </p>
      <p className="fs-4 text-uppercase ">
        {" "}
        ko'rilgan kinolar soni:{favouriteMoviesCount}{" "}
      </p>
    </div>
  );
};

export default AppInfo;
