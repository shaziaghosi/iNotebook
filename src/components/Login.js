import React ,{useState} from 'react';
import {useNavigate} from 'react-router-dom';


const Login = (props)=>{
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState ({email:"",password:""})
     

    const handleSubmit = async (e)=>{
       e.preventDefault();
       const response = await fetch("http://localhost:5000/api/auth/login",{
        method :'POST',
        headers: {
            'Content-Type': 'application/json',
     },
        body:JSON.stringify({email: credentials.email, password: credentials.password})
       });
       const json = await response.json()
       console.log(json);
       if (json.success) {
        //  save the auth and redirect
        localStorage.setItem('token', json.authToken);
        props.showAlert("logged in Successfully", "success");
        navigate("/");
      

       }
       else{
        props.showAlert("Invalid credentials", "danger");
       }
    }

    const onChange = (e)=>{
        setCredentials({...credentials,[e.target.name]:e.target.value})
    }
return(
    <div>
        <h2> Login to Continue  to iNotebook</h2>
           <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label htmlFor="Email" className="form-label">Email address</label>
    <input type="email" className="form-control" id="Email" name="email" value={credentials.email}  onChange={onChange} aria-describedby="emailHelp"/>
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label htmlFor="Password" className="form-label">Password</label>
    <input type="password" className="form-control"   value={credentials.password}  onChange={onChange} name="password" id="Password"/>
  </div>
  
  <button type="submit" className="btn btn-primary" >Submit</button>
</form>
    </div>
)
}

export default Login;


