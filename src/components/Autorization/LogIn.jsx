import { useState } from "react"
import { auth } from "../firebase/firebase"
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth"
import { db } from "../firebase/firebase"
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore"

const LogIn = () => {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [code, setCode] = useState("")
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [confirmationResult, setConfirmationResult] = useState(null)

  const sendCode = async () => {
    try {
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          "recaptcha-container", {
          size: 'invisible'
        }
        );
      }

      const result = await
        signInWithPhoneNumber(
          auth,
          phone,
          window.recaptchaVerifier
        );

      setConfirmationResult(result)
      setIsCodeSent(true)
      alert("Code has been sent")
    } catch (error) {
      console.error(error);
      alert(error.message)
    }
  }

  const verifyCode = async () => {
    try {
      const userCredential = await
        confirmationResult.confirm(code)

      const user = userCredential.user

      const useRef = doc(db, "users", user.uid);

      const userSnap = await getDoc(useRef)

      if (!userSnap.exists()) {
        await setDoc(useRef, {
          uid: user.uid,
          username: name,
          phoneNumber: user.phoneNumber,
          createdAt: serverTimestamp()
        })
      }

      alert("Authorized succefuly")

    } catch (error) {
      console.error(error);
      alert("Wrong code")
    }
  }



  return (
    <div className='login'>

      {!isCodeSent ? (
        <>
          <label>Username: </label>
          <input
            type="text"
            className="login__nickname"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label> Phone Number: </label>
          <input
            type="tel"
            className="login__tel" placeholder=""
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder='+998901234567'
          />

          <button
            className="login__done"
            onClick={sendCode}
          >Get code</button>
        </>
      ) : (
        <>
          <label>SMS code: </label>
          <input
            type="text"
            className="login__code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="123456"
          />

          <button
            className="login__done"
            onClick={verifyCode}
          >Confirm</button>
        </>
      )}

      <div id="recaptcha-container"></div>
    </div>
  )
}

export default LogIn