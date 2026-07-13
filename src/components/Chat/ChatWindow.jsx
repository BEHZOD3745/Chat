import { useEffect, useState } from "react"
import { db } from "../firebase/firebase"
import { addDoc, collection, serverTimestamp, query, onSnapshot } from "firebase/firestore"
import { auth } from "../firebase/firebase"



const ChatWindow = ({ selectedUser }) => {
    const [messages, setMessages] = useState([])
    const [message, setMessage] = useState("")


    useEffect(() => {
        if(!selectedUser) return;

        const q = query(collection(db, "messages"));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const allMessages = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }))

            const chatMessages = allMessages.filter((msg) => 
                ( msg.senderId === auth.currentUser.uid && msg.receiverId === selectedUser.uid) || (msg.senderId === selectedUser.uid && msg.receiverId === auth.currentUser.uid));

            chatMessages.sort((a, b) => {
                if (!a.createdAt || !b.createdAt) return 0

                return a.createdAt.seconds - b.createdAt.seconds
            })

            setMessages(chatMessages)
        })

        return () => unsubscribe()
    }, [selectedUser]);


    const sendMessage = async () => {
        if (!message.trim()) return;

        await addDoc(collection(db, "messages"), {
            senderId: auth.currentUser.uid,
            receiverId: selectedUser.uid,
            text: message,
            createdAt: serverTimestamp()
        })

        setMessage("")
    }

    if (!selectedUser) {
        return (
            <div className="chat-window">Choose user</div>
        )
    }

    return (
        <div className="chat-window">
            <h2> {selectedUser.username} </h2>

            <div className="chat-window__messages">
                {messages.map((msg) => {
                    const isMine = msg.senderId === auth.currentUser.uid 

                    return (
                        <div className={isMine ? "my-message" : "other-message"}> {msg.text} </div>
                    )
                })}
            </div>

            <label className="users__first-user-form">
                <textarea
                    // ref={textareaRef}
                    onChange={(e) => setMessage(e.target.value)}
                    // onKeyDown={handleKeyDown}
                    value={message}
                    placeholder="Написать сообщение..."
                />
                <button onClick={sendMessage}>
                    <img src="/send.svg" alt="" />
                </button>
            </label>
        </div>
    )
}

export default ChatWindow