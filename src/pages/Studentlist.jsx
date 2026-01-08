import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Arrcontext } from "../Studentcontext"
import "../index.css"


function Studentlist(){
     
        const {Arrstudentlist, Favstudentlist, setFavstudentlist } = useContext(Arrcontext)
      

          const navigate = useNavigate();

        function Addtofav(student){
        
            setFavstudentlist([...Favstudentlist, student])
            navigate("/favorites")

        }
    return(
        <div className="container">
      <h1>Student List</h1>
      <ul className="list">
        {Arrstudentlist.map((item) => (
          <li key={item.Rollno} className="list-item">
            <span>{item.Rollno} - {item.name}</span>
            <button onClick={() => Addtofav(item)} className="btn add-btn">
              Add to Favorite
            </button>
          </li>
        ))}
      </ul>
    </div>
    )
}
export default Studentlist