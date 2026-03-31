import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css'; // 👈 reuse same CSS

function Register() {

  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    password: '',
    userPhone: '',
    address: '',
    userRole: 'USER',
    profession: '',
    businessId: null
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://localhost:8083/api/users', {
        ...formData,
        userRole: 2,
        businessId: null
      });

      if (response.status === 200 || response.status === 201) {
        navigate('/login');
      }

    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-container">
      <div className="login-card"> {/* reuse login-card */}

        <h2>Create Account ✨</h2>
        <p className="subtitle">Join JoyGreets today</p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <input
              type="text"
              name="userName"
              placeholder="Full Name"
              value={formData.userName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              name="userEmail"
              placeholder="Email address"
              value={formData.userEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="tel"
              name="userPhone"
              placeholder="Phone number"
              value={formData.userPhone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <textarea
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="custom-textarea"
              required
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="profession"
              placeholder="Profession"
              value={formData.profession}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit">Register</button>

        </form>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;


// import { useState } from 'react';
// import axios from 'axios';
// //import { useNavigate } from 'react-router-dom';
// import { useNavigate, Link } from 'react-router-dom';

// function Register() {
//   const [formData, setFormData] = useState({
//     userName: '',
//     userEmail: '',
//     password: '',
//     userPhone: '',
//     address: '',
//     userRole: 'USER',
//     profession: '',
//     businessId: null
//   });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
    
//     try {
//       const submitData = {
//         ...formData,
//         userRole: 2, // USER role
//         profession: 0,
//         businessId: null
//       };
//       const response = await axios.post('/api/users', submitData);
//       if (response.status === 200 || response.status === 201) {
//         navigate('/login');
//       }
//     } catch (err) {
//       console.error('Register error:', err);
//       setError(err.response?.data?.message || err.message || 'Registration failed. Please try again.');
//     }
//   };

//   return (
//     <div className="register-container">
//       <div className="register-card">
//         <h2>JoyGreets Register</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>Name</label>
//             <input
//               type="text"
//               name="userName"
//               value={formData.userName}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Email</label>
//             <input
//               type="email"
//               name="userEmail"
//               value={formData.userEmail}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Phone</label>
//             <input
//               type="tel"
//               name="userPhone"
//               value={formData.userPhone}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Address</label>
//             <textarea
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Profession</label>
//             <input
//               type="text"
//               name="profession"
//               value={formData.profession}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           {error && <p className="error">{error}</p>}
//           <button type="submit">Register</button>
//         </form>
//       <p className="login-text">
//         Don’t have an account? <Link to="/login">Login</Link>
//       </p>
//       </div>
//     </div>
//   );
// }

// export default Register;
