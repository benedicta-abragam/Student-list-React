import { createContext, useState } from "react"


const Arrcontext = createContext()

function Studentcontext({children}) {

    const [Arrstudentlist, setarrstudentlist] = useState([
        { Rollno: "01", name: "Atchaya" },
        { Rollno: "02", name: "Abara" },
        { Rollno: "03", name: "Arshiya" },
        { Rollno: "04", name: "Beni" },
        { Rollno: "05", name: "Darthi"},
        { Rollno: "06", name: "Pavithra"},
        { Rollno: "07", name: "Prithi" },
        { Rollno: "08", name: "Ragavi" },
        { Rollno: "09", name: "Sharli" },
        { Rollno: "10", name: "Varsha"}
    ])

     const [Favstudentlist, setFavstudentlist] = useState("");
    return (
        <Arrcontext.Provider value={{Arrstudentlist,setarrstudentlist,Favstudentlist, setFavstudentlist }}>
           {children}
        </Arrcontext.Provider>
    )
}

export default Studentcontext
export {Arrcontext}