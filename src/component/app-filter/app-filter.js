// import "./app-filter.css";
// const btnsArr = [
//   { name: "all", label: "  Barcha kinolar" },
//   { name: "popular", label: "  Mashhur kinolar" },
//   { name: "mostViews", label: "Eng ko'p ko'rilgan kinolar" },
// ];

// const AppFilter = ({ updateFilterHandler }) => {
//   return (
//     <div className="btn-group">
//       {btnsArr.map((btn) => (
//         <button
//           key={btn.name}
//           className="btn btn-dark"
//           onClick={() => updateFilterHandler(btn.name)}
//           type="button"
//         >
//           {btn.label}
//         </button>
//       ))}

//       {/* <button className="btn btn-outline-dark" type="button">
//         Mashhur kinolar
//       </button>
//       <button className="btn btn-outline-dark" type="button">
//         Eng ko'p ko'rilgan kinolar
//       </button> */}
//     </div>
//   );
// };

// export default AppFilter;
import "./app-filter.css";

const btnsArr = [
  { name: "all", label: "Barcha kinolar" },
  { name: "popular", label: "Mashhur kinolar" },
  { name: "mostViews", label: "Eng ko‘p ko‘rilgan kinolar" },
];

const AppFilter = ({ updateFilterHandler, filter }) => {
  return (
    <div className="btn-group"> 
      {btnsArr.map((btn) => (
        <button
          key={btn.name}
          className={`btn ${
            filter === btn.name ? "btn-dark" : "btn-outline-dark"
          }`}
          onClick={() => updateFilterHandler(btn.name)}
          type="button"
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
};

export default AppFilter;
