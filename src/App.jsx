import React, { useState } from 'react'

export const App = () => {

  const[name,setname]=useState("")
  const[email,setemail]=useState("")
  const[password,setpassword]=useState("")
  const[todo,settodo]=useState([])
  const[msg,setmsg]=useState("")

function add(){

  if(name.length==0){
    setmsg("please enter name")
  }
  else if(email.length==0){
    setmsg("please enter email")
  }
  else if(password.length==0){
    setmsg("please enter password")
  }
  else{
  const a = [...todo,{name,email,password}]
  settodo(a)
  console.log(a)
  setmsg("submitted")
  }
  // alert("submitted")
}

  return (
    <>
    <div className="main">
      <div className="a"><br /><br />
        <div className="icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-mortarboard" viewBox="0 0 16 16">
          <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917zM8 8.46 1.758 5.965 8 3.052l6.242 2.913z"/>
          <path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466zm-.068 1.873.22-.748 3.496 1.311a.5.5 0 0 0 .352 0l3.496-1.311.22.748L8 12.46z"/>
          </svg>
        </div><br /><br />
        <h1>EduManage Pro</h1><br />
        <p>Sign in to your account</p>
      </div><br /><br /><br />


      <div className="b">
        <blockquote>
          <h1>Login</h1>
          <p>Enter your credentials to access the system</p><br /><br />

          <h4>Name</h4>
          <input type="text" placeholder='Enter your name' onChange={(e)=>setname(e.target.value)} required/><br /><br />

          <h4>Email</h4><br />
          <input type="email" placeholder='Enter your email' onChange={(e)=>setemail(e.target.value)} required/><br /><br />

          <h4>Password</h4><br />
          <input type="password" placeholder='Enter your password' maxLength={8} onChange={(e)=>setpassword(e.target.value)} required/>
        </blockquote>
        <center><br /><br />
          <button onClick={add}>Sign in</button>
        </center>
        <p>{msg}</p>
      </div>
    </div>
    </>
  )
}
export default App