// import axios from "axios";
// import React, { useState } from "react";

// const LoginPage = ({onLogin}) => {
//   const [form, setform] = useState({
//     username:"",
//     password:""
//   });

//   const [message,setMessage] = useState('')


//   const handleChange = (e) => {
//     setform({...form,[e.target.name]: e.target.value})
//   }

// const handleSubmit = async(e) => {
//     e.preventDefault()
//     try {
//         const res = await axios.post("http://localhost:8000/api/login/",form)
//         setMessage("login Successfull")
//         if (onLogin){
//             onLogin(res.data.token, res.data.user_id)
//         }
//     } catch (error) {
//         setMessage("login Faild")
        
//     }
// }
//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <div>
//                 <label htmlFor="">Username</label>
//                 <input type="text" name="username" value={form.username} onChange={handleChange} /> <br/>
//                 <label htmlFor=""> password</label>
//                 <input type="password" name="password" value={form.password}onChange={handleChange} /> <br/>
//                 <button type="submit"> Login </button>
//                 {message && <p>{message}</p>}
//             </div>
//         </form>
//     </div>
//   )
// };

// export default LoginPage;

import axios from "axios";
import React, { useState } from "react";
import "./LoginPage.css"; // ✅ Import CSS file
import { useNavigate } from "react-router-dom";

const LoginPage = ({ onLogin }) => {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/login/", form);
      setMessage("Login Successful ✅");
      if (onLogin){
           onLogin(res.data.token, res.data.user_id)
        }
      navigate('/buslist')
    } catch (error) {
      setMessage("Login Failed ❌");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back 👋</h2>
        <p className="login-subtext">Please log in to continue</p>

        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>

        {message && (
          <p
            className={`login-message ${
              message.includes("Success") ? "success" : "error"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPage;
