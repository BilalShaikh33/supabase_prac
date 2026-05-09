// import { useState } from "react"

// const Signup=()=>{
//     const [email,setemail]= useState("")
//     const [password,setPassword]= useState("")
    
//     const Signupfunc = async ()=> {
//         const passwordRegex = `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/`\
//         const Checkpassword =passwordRegex.test(password()) 
//         if (!Checkpassword) {
//             setPasswordError("Enter Strong password")
//             return
//         }
//         else(setPasswordError(""))
//         const {data,error} = await supabase.auth.signUp{
//             email: email,
//             password: password
//     } 
 
//     return(
//         <div style={{width:"400px"}}>

//         <input type="text" placeholder="Enter Email" value={email} onChange={(e)=>setemail(e.target.value)}/>
//         <br />
//         <input type="password" placeholder="Enter Password"  value={password} onChange={(e)=> setPassword(e.target.value) } />
//         <b>Enter Strong password </b>
        
//     <button onClick={()=>{Signupfunc()}}>Sign up</button>
//         </div>
//     )

// }
// export default Signup



import { useState } from "react";
import { supabase } from "../config/supabase-config";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState();

  const SignUpfunc =async () => {

    const PasswordRegex = `/^(?=.*[a-z])(?=.*[A-Z])(?=.*d)[a-zA-Zd]{8,}$/`;
    const checkPassword = PasswordRegex.test(password);
    if (!checkPassword) {
      setPasswordError("Enter Strong Passoword");
      return
    } else {
      setPasswordError("");
    }
    const  {data,error} = await supabase.auth.signUp({
        email,password
    })
    if(error){
        alert(error.message)
        return
    }
    alert("Signup User ")

  };

  return (
    <div style={{ width: "500px", margin: "auto" }}>
      <br />

      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      {passwordError != "" ? (
        <b style={{ color: "red" }}>{passwordError}</b>
      ) : null}

      <br />
      <button onClick={() => SignUpfunc()}> SignUpfunc</button>
    </div>
  );
};

export default Signup;