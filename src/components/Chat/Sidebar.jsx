import { useEffect, useState } from "react"
import { collection, onSnapshot } from "firebase/firestore"
import { db } from "../firebase/firebase"
import { auth } from "../firebase/firebase"


const Sidebar = ( {setSelectedUser} ) => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, "users"), (snapshot) => {
            const userList = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }))

            setUsers(userList)
        })

        return () => unsubscribe()
    }, []);


  return (
    <div className="chat__sidebar">
        {
            users.filter((user) => user.uid !== auth.currentUser.uid).map((user) => (
                <div key={user.id} className="chat__sidebar-user" onClick={() => setSelectedUser(user)}> {user.username} </div>
            ))
        }
    </div>
  )
}

export default Sidebar