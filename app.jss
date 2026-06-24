import './App.css'
import { useState } from 'react'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function submit(e) {
    e.preventDefault()
    console.log("Hii")
  
  }

  function onchangeFn(e) {
    if (e.target.name === 'email') {
      setEmail(e.target.value)
    } else {
      setPassword(e.target.value)
    }
    console.log(email.password)
  }

  return (
    <>
    <div>
      <form onSubmit={submit}>
        <h1>Hii</h1>

        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" onChange={onchangeFn}/>

        <br />

        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" onChange={onchangeFn}/>

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
    </>
  )
}

export default App
 
