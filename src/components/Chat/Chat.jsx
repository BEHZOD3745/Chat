import { useState } from "react"
import ChatWindow from "./ChatWindow"
import Sidebar from "./Sidebar"


const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(null)



  return (
    <div className="chat">
        <Sidebar setSelectedUser = {setSelectedUser} />
        <ChatWindow selectedUser = {selectedUser} />
    </div>
  )
}

export default Chat