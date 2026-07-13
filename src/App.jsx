import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./components/firebase/firebase"
import LogIn from "./components/Autorization/LogIn"
import Chat from "./components/Chat/Chat"




const App = () => {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
      setUser(currentuser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, []);

  



if (loading) {
  return <h1>loading...</h1>
}

  return (
    <>
    {user ? (
      <Chat/>
    ) : (
      <LogIn />
    )}
    
    

    </>
  )
}

export default App