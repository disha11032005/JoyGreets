import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddContactForm.css';

function AddContactForm() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    emailId: '',
    mobileNo: '',
    birthDate: '',
    categoryID: '',
    designation: '',
    gender: '',
    personTag: '',
    address: ''
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📸 HANDLE IMAGE
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);

    if (file) {
      setPreview(URL.createObjectURL(file)); // preview
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // append text fields
    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });

    formData.append("userId", 13);

    // append image
    if (imageFile) {
      formData.append("file", imageFile);
    }

    await axios.post('http://localhost:8084/api/contacts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    navigate('/contacts');
  };

  return (
    <div className="form-container">
      <div className="form-card">

        <h2>Add Contact</h2>

        <form onSubmit={handleSubmit}>

          {/* 📸 PHOTO */}
          <div className="form-group">
            <label>Photo</label>
            <input type="file" accept="image/*" onChange={handleImageChange} />

            {preview && (
              <img src={preview} alt="preview" className="preview-img" />
            )}
          </div>

          <div className="form-group">
            <label>Name</label>
            <input name="name" onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input name="emailId" type="email" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Mobile</label>
            <input name="mobileNo" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>DOB</label>
            <input type="date" name="birthDate" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input name="categoryID" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Designation</label>
            <input name="designation" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select name="gender" onChange={handleChange}>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tags</label>
            <input name="personTag" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea name="address" onChange={handleChange}></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">Save</button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/contacts')}>
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddContactForm;


// import { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import './AddContactForm.css';

// function AddContactForm() {

//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     imagePath: '',
//     name: '',
//     emailId: '',
//     mobileNo: '',
//     birthDate: '',
//     categoryID: '',
//     designation: '',
//     gender: '',
//     personTag: '',
//     address: ''
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await axios.post('http://localhost:8084/api/contacts', {
//       ...form,
//       userId: 13
//     });

//     navigate('/contacts');
//   };

//   return (
//     <div className="form-container">
//       <div className="form-card">

//         <h2>Add Contact</h2>

//         <form onSubmit={handleSubmit}>

//           {/* Photo */}
//           <div className="form-group">
//             <label>Photo URL</label>
//             <input
//               type="text"
//               name="imagePath"
//               placeholder="Enter image URL"
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group">
//             <label>Name</label>
//             <input name="name" onChange={handleChange} required />
//           </div>

//           <div className="form-group">
//             <label>Email</label>
//             <input name="emailId" type="email" onChange={handleChange} />
//           </div>

//           <div className="form-group">
//             <label>Mobile No</label>
//             <input name="mobileNo" onChange={handleChange} />
//           </div>

//           <div className="form-group">
//             <label>Date of Birth</label>
//             <input type="date" name="birthDate" onChange={handleChange} />
//           </div>

//           <div className="form-group">
//             <label>Category</label>
//             <input name="categoryID" onChange={handleChange} />
//           </div>

//           <div className="form-group">
//             <label>Designation</label>
//             <input name="designation" onChange={handleChange} />
//           </div>

//           <div className="form-group">
//             <label>Gender</label>
//             <select name="gender" onChange={handleChange}>
//               <option value="">Select</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Tags</label>
//             <input name="personTag" onChange={handleChange} />
//           </div>

//           <div className="form-group">
//             <label>Address</label>
//             <textarea name="address" onChange={handleChange}></textarea>
//           </div>

//           {/* Buttons */}
//           <div className="form-actions">
//             <button type="submit" className="btn-primary">Save</button>
//             <button
//               type="button"
//               className="btn-secondary"
//               onClick={() => navigate('/contacts')}
//             >
//               Cancel
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }

// export default AddContactForm;



// import { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function AddContactForm() {

//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: '',
//     emailId: '',
//     mobileNo: '',
//     birthDate: '',
//     categoryID: '',
//     designation: '',
//     gender: '',
//     personTag: '',
//     address: ''
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await axios.post('http://localhost:8084/api/contacts', {
//       ...form,
//       userId: 13
//     });

//     navigate('/contacts');  // 🔥 redirect after save
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Add Contact</h2>

//       <form onSubmit={handleSubmit}>
//         <input name="name" placeholder="Name" onChange={handleChange} />
//         <input name="emailId" placeholder="Email" onChange={handleChange} />
//         <input name="mobileNo" placeholder="Mobile" onChange={handleChange} />
//         <input type="date" name="birthDate" onChange={handleChange} />

//         <br /><br />

//         <button type="submit">Save</button>
//         <button type="button" onClick={() => navigate('/contacts')}>
//           Cancel
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AddContactForm;


