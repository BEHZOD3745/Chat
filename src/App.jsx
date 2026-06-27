import { useState } from "react"
import FirstUser from "./components/FirstUser"
import Seconduser from "./components/SecondUser"




const App = () => {

  const [usersMessages, setusersMessages] = useState([])


  const addUserMessage = (um) => {
    setusersMessages([...usersMessages, um])
    console.log(usersMessages);
    
  }



  return (
    <div className="users">
      <FirstUser addUserMessage={addUserMessage} userMessage = {usersMessages}/>
      <Seconduser addUserMessage={addUserMessage} userMessage = {usersMessages}/>
    </div>
  )
}

export default App