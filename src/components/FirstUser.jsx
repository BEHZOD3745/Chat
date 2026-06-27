import { useEffect, useRef, useState } from "react"
import { v4 } from "uuid"

const FirstUser = ({ addUserMessage, userMessage }) => {

  const [message, setMessage] = useState('')
  const add = () => {
    if (!message.trim()) return

    const m = {
      id: v4(),
      message: message,
      picture: '',
      user: 1,
      date: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    }
    addUserMessage(m)
    setMessage("")

    textareaRef.current.style.height = "auto"
    textareaRef.current.style.overflowY = "hidden"
  }

  const textareaRef = useRef(null)

  const handleChange = (e) => {
    setMessage(e.target.value)

    e.target.style.height = "auto"

    const maxHeight = 90

    if (e.target.scrollHeight <= maxHeight) {
      e.target.style.height = e.target.scrollHeight + "px"
      e.target.style.overflowY = "hidden"
    } else {
      e.target.style.height = maxHeight + "px"
      e.target.style.overflowY = "auto"
    }
  }

  const chatRef = useRef(null)

  useEffect(() => {
    chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [userMessage])

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      add()
    }
  }


  return (
    <div className="users__first-user">
      <div className="users__first-user-info">
        <img src="/user1.png" alt="" />
        <h1>Александр<span>Онлайн</span></h1>
      </div>
      <div ref={chatRef} className="users__first-user-chat">

        {userMessage.map((item, idx) => (
          item.user === 1 ? <p key={idx} className="users__first-user-chat-first">{item.message} <span>{item.date}</span></p> :

            <p key={idx} className="users__first-user-chat-second">{item.message} <span>{item.date}</span></p>
        ))}

      </div>
      <label className="users__first-user-form">
        <textarea
          ref={textareaRef}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          value={message}
          placeholder="Написать сообщение..."
        />
        <button onClick={add}>
          <img src="/send.svg" alt="" />
        </button>
      </label>
    </div>
  )
}

export default FirstUser