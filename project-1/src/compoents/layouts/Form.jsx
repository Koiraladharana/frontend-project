import { useState } from "react";
import './form.css'

export default function Form(){
    const [formValue, setValue] =useState({
        email: "",
        phone: "",
        address: "",
        description: ""
    });
    const [formError, setError] = useState({
        emailError: "",
        phoneError: "",
        addressError: "",
        descError: "",
    });

    function onSubmit(){
       console.log(formValue);
       if(!formValue.email){
        setError({...formError, emailError:"Please enter your Email"});
       }
    //    if(!formValue.email.endsWith(".com")){
    //     setError({...formError,emailError:"Email should end with .com"})
    //    }
       if(!formValue.phone){
        setError({...formError, phoneError:"Please enter your phone number"})
       }
    }
   return (<div className="fullFormPage">
    <div className="formDiv">
    <div>
    <label htmlFor="email">Email: <input name="email" value={formValue.email} 
    onChange={(e) =>
    {setValue({...formValue, email:e.target.value})}}/>
    </label><br /><br />
    </div>
     {""} {formError.emailError && <>{formError.emailError}</>}
    <div>
    <label htmlFor="phone-num">Phone Number: <input name="phone-num" value={formValue.phone}
     onChange={(e) =>
     {setValue({...formValue, phone:e.target.value})}
     }/>
     </label><br /><br />
     </div>
    {""} {formError.phoneError && <>{formError.phoneError}</>}
     <div>
    <label htmlFor="address">Address: <input name="address" value={formValue.address}
    onChange={(e) =>{setValue({...formValue,address:e.target.value})}}
    /></label><br /><br />
    </div>

    <div>
    <label htmlFor="desc">Description:  <textarea name="desc" value={formValue.description}
    onChange={(e)=>{setValue({...formValue, description:e.target.value})}} /></label><br /><br />
    </div>

    <button onClick={onSubmit}>Submit</button>
</div>
</div>)
}