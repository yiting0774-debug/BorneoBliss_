import React, {useState} from 'react'
import axios from 'axios';
import { FaChartColumn } from 'react-icons/fa6';

export default function PersonalRegister() {
    const [formData, setFormData] = useState ({
        name: '',
        phone:'',
        email:'',
        country:'',
        travel_interest:'',
        password:'',
        profile_picture: null
    });

    const [message,setMessage] = useState({ type:'',content:''});
    const [showGuide, setShowGuide] = useState(false);   //Guidance

    const handleChange = (e) => {
        const {name,value,files}=e.target;
        if(name === 'profile_picture'){
            setFormData({...formData,profile_picture:files[0] });
        } else {
            setFormData({...formData,[name]:value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const data= new FormData();
            data.append('personal_registration','1');
            data.append('name',formData.name);
            data.append('phone',formData.phone);
            data.append('email',formData.email);
            data.append('country',formData.country);
            data.append('travel_interest',formData.travel_interest);
            data.append('password',formData.password);
            if (formData.profile_picture) {
                data.append('profile_picture',formData.profile_picture);
            }

            const response = await axios.post('http://localhost:5174/register_personal',data,
                {
                    headers:{
                        'Content-Type':'multipart/form-data',
                    },
                }
            );

            setMessage({ type:'success',content:response.data.message});
            setShowGuide(true);
        } catch (error) {
            setMessage({
                type:'error',
                content: error.response?.data?.message || 'Registration failed.',
            });
            setShowGuide(false);
        }
    };

return (

    <div>
    <h2>Register as an Account</h2>

    {message.content && (
            <p style={{color: message.type === 'success' ? 'green' : 'red' }}>
                {message.content}
            </p>
    )}

    {showGuide && (
            <p>
                ✅ Registration successful! <a href="/login">Click here to login now</a>.
            </p>        
    )}

    {!showGuide && (
    <>
    <h3>Personal Account Registration</h3>
    <form method="POST" enctype="multipart/form-data" onSubmit={handleSubmit}>

        <label>Name:</label><br/>
        <input 
            type="text" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.inputtext}
        />
        <br/><br/>

        <label>Phone:</label><br/>
        <input 
            type="text" 
            name="phone" 
            value={formData.phone}
            onChange={handleChange}
            style={styles.inputtext}
            required
        />
        <br/><br/>

        <label>Email:</label><br/>
        <input 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            style={styles.inputtext}
            required
        />
        <br/><br/>

        <label>Country:</label><br/>
        <input type="text" 
            name="country" 
            value={formData.country}
            onChange={handleChange}
            style={styles.inputtext}
            required
        />
        <br/><br/>

        <label>Profile Picture:</label><br/>
        <input 
            type="file" 
            name="profile_picture" 
            accept="image/*"
            onChange={handleChange}
            style={styles.select}
        />
        <br/><br/>

        <label>Travel Interest:</label><br/>
        <select 
            name="travel_interest"
            value={formData.travel_interest}
            onChange={handleChange}
            style={styles.select}
            required>
            <option value="">-- Select an option --</option>
            <option value="Adventure">Adventure</option>
            <option value="Culture">Culture</option>
            <option value="Nature">Nature</option>
        </select>
        <br/><br/>

        <label>Password:</label><br/>
        <input 
            type="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            style={styles.inputtext}
            required
        />
        <br/><br/>

        <button type="submit">Register</button>
    </form>
    </>
)}

    <p>Already have an account?<a href="/login">LOGIN</a></p>

    </div>
  );
};


const styles = {

      select: {
        marginTop: '5px',
        borderRadius: '5px',
        border: '1px solid black',
        backgroundColor: '#fff',
        boxSizing: 'border-box',
      },

      inputtext: {                          
        borderRadius: '5px',         
        border: '1px solid black',   
        backgroundColor: '#fff',    
        boxSizing: 'border-box',     
      },
      
  };
  