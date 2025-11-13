import { v4 as uuidv4 } from "uuid";
import { Component } from "react";
import "./app.css";
import Movie from "../movie-list/movie-list";
import AppInfo from "../app-info/app-info";
import AppFilter from "../app-filter/app-filter";
import SearchPanel from "../search-panel/search-panel";
import MoviesAddForm from "../movies-add-form/movies-add-form";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [
        {
          name: "Empire of osman",
          viewers: "990",
          favourite: false,
          id: 1,
          like: false,
        },
        {
          name: "Hitman",
          viewers: "958",
          favourite: false,
          id: 2,
          like: false,
        },
        {
          name: "Chinatown ",
          viewers: "999",
          favourite: false,
          id: 3,
          like: false,
        },
      ],
      term: "",
      filter: "all",
    };
  }
  filterHandler = (arr, filter) => {
    switch (filter) {
      case "popular":
        return arr.filter((c) => c.like);
      case "mostViews":
        return arr.filter((c) => +c.viewers > 800);

      default:
        return arr;
    }
  };

  onDelete = (id) => {
    this.setState(({ data }) => {
      // const index = data.findIndex(c => c.id === id);
      // data.splice(index, 1); //Mutable togridan togri o'zgartirish
      const newArr = data.filter((c) => c.id !== id);
      return {
        data: newArr,
      }; //Bu esa Immutuble react qonunlariga asosan ozgaruvchiga saqlab keyin ozgartiramiz
    });
  };
  addForm = (item) => {
    this.setState(({ data }) => {
      const newArr = [
        ...data,
        {
          name: item.name,
          viewers: item.viewers,
          favourite: false,
          like: false,
          id: uuidv4(),
        },
      ];
      return {
        data: newArr,
      };
    });
  };

  onToggleProp = (id, prop) => {
    this.setState(({ data }) => ({
      data: data.map((item) => {
        if (item.id === id) {
          return { ...item, [prop]: !item[prop] };
        }
        return item;
      }),
    }));
  };
  searchHandler = (arr, term) => {
    if (term.length === 0) {
      return arr;
    }
    return arr.filter((item) => item.name.toLowerCase().indexOf(term) > -1);
  };
  updateTermHandler = (term) => {
    this.setState({ term });
  };
  updateFilterHandler = (filter) => this.setState({ filter });

  render() {
    const { data, term, filter } = this.state;
    const allMoviesCount = data.length;
    const favouriteMoviesCount = data.filter((c) => c.favourite).length;
    const visibleData = this.filterHandler(
      this.searchHandler(data, term),
      filter
    );
    return (
      <div className="app font-monospace ">
        <div className="content">
          <AppInfo
            allMoviesCount={allMoviesCount}
            favouriteMoviesCount={favouriteMoviesCount}
          />

          <div className="search-panel">
            <SearchPanel updateTermHandler={this.updateTermHandler} />
            <AppFilter
              filter={filter}
              updateFilterHandler={this.updateFilterHandler}
            />
          </div>
          <Movie
            onToggleProp={this.onToggleProp}
            data={visibleData}
            onDelete={this.onDelete}
          />
          <MoviesAddForm addForm={this.addForm} />
        </div>
      </div>
    );
  }
}

export default App;
