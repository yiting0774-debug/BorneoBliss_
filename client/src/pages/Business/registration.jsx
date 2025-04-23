import React, {useState} from 'react'
import axios from 'axios';
import { FaChartColumn } from 'react-icons/fa6';

export default function BusinessRegister() {
    const [formData, setFormData] = useState ({
        company_name: '',
        business_reg_number:'',
        phone:'',
        email:'',
        business_type:'',
        description:'',
        account_manager: '',
        password:''
    });

    const [message,setMessage] = useState({ type:'',content:''});

    const handleChange = (e) => {
        const {name,value}=e.target;
        setFormData(prev => ({ ...prev, [name]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const res = await axios.post('http://localhost:5174/register_business', formData);
 
            if (res.data.success) {
                setMessage({ type:'success',content:res.data.success});
            } else if(res.data.error) {
                setMessage({ type:'error',content:res.data.error});
            } else {
                setMessage({ type:'error',content:'Unexpected response'});
            } 
        } catch (error) {
                console.log(error); 
                setMessage({
                type:'error',
                content: error.response?.data?.message || 'Registration failed.',
            });
        }
    };

return (

    <div>
    <h2>Register as Business Account</h2>

    {message.content && (
            <p style={{color: message.type === 'success' ? 'green' : 'red' }}>
                {message.content}
            </p>
    )}

    <form onSubmit={handleSubmit}>
        <label>Company Name:</label><br/>
        <input 
            type="text" 
            name="company_name" 
            value={formData.company_name}
            onChange={handleChange}
            required
        />
        <br/><br/>

        <label>Business Registration Number:</label><br/>
        <input 
            type="text" 
            name="business_reg_number" 
            value={formData.business_reg_number}
            onChange={handleChange}
            required
        />
        <br/><br/>

        <label>Phone:</label><br/>
        <input 
            type="text" 
            name="phone" 
            value={formData.phone}
            onChange={handleChange}
            required
        />
        <br/><br/>

        <label>Email:</label><br/>
        <input 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            required
        />
        <br/><br/>

        <label>Business Type:</label><br/>
        <select 
            name="business_type" 
            value={formData.business_type}
            onChange={handleChange}
            required
        >
            <option value="Retail">Retail</option>
            <option value="Services">Services</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Other">Other</option>
        </select><br/><br/>

        <label>Description of Services:</label><br/>
        <textarea 
            name="description" 
            value={formData.description}
            onChange={handleChange}
            required
            ></textarea>
        <br/><br/>

        <label>Account Manager:</label><br/>
        <input 
            type="text" 
            name="account_manager" 
            value={formData.account_manager}
            onChange={handleChange}
            required
        />
        <br/><br/>

        <label>Password:</label><br/>
        <input 
            type="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            required
        />
        <br/><br/>

        <button type="submit">Register</button>
     </form>

     <p>Already have an account?<a href="/login">LOGIN</a></p>
    </div>
   );
}
