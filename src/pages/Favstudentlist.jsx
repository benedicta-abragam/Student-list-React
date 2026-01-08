import { useContext } from "react";
import { Arrcontext } from "../Studentcontext";


function Favstudentlist() {
    const { Favstudentlist, setFavstudentlist } = useContext(Arrcontext);

    function Listremove(rollno) {

        const updatedList = Favstudentlist.filter(function (item) {
            return item.Rollno !== rollno
        })

        setFavstudentlist(updatedList)

    }
return (
      <div className="container">
      <h1>Favorite Students</h1>
      {Favstudentlist.length === 0 ? (
        <p className="empty-msg">No favorites yet!</p>
      ) : (
        <ul className="list">
          {Favstudentlist.map((item) => (
            <li key={item.Rollno} className="list-item">
              <span>{item.Rollno} - {item.name}</span>
              <button onClick={() => Listremove(item.Rollno)} className="btn remove-btn">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
)
}
export default Favstudentlist