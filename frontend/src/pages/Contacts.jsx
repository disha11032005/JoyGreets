import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Contacts() {

  const [contacts, setContacts] = useState([]);
  const navigate = useNavigate();

  const userId = 13; // later replace with logged-in user

  // Fetch contacts
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await axios.get(`http://localhost:8084/api/contacts?userId=${userId}`);
      setContacts(res.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  return (
    <div>

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>Contact List</h2>

        <button 
          onClick={() => navigate('/add-contact')}
          style={{
            padding: '8px 15px',
            background: '#1677ff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          + Add Contact
        </button>
      </div>

      {/* TABLE */}
      <table style={{ width: '100%', background: 'white', borderCollapse: 'collapse' }} border="1">

        <thead style={{ background: '#f0f2f5' }}>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Category</th>
            <th>Tag</th>
            <th>Email</th>
            <th>Gender</th>
            <th>DOB</th>
          </tr>
        </thead>

        <tbody>
          {contacts.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
                No contacts found
              </td>
            </tr>
          ) : (
            contacts.map((c) => (
              <tr key={c.id}>
                <td>
                  {c.imagePath ? (
                  <img 
                  src={`http://localhost:8084/api/contacts/image/${c.imagePath.split('/').pop()}`} 
                  width="50" 
                />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>{c.name}</td>
                <td>{c.categoryID}</td>
                <td>{c.personTag}</td>
                <td>{c.emailId}</td>
                <td>{c.gender}</td>
                <td>{c.birthDate?.split('T')[0]}</td>
              </tr>
            ))
          )}
        </tbody>

      </table>

    </div>
  );
}

export default Contacts;

// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import AddContactForm from './AddContactForm';

// function Contacts() {

//   const [contacts, setContacts] = useState([]);
//   const [showForm, setShowForm] = useState(false);

//   const userId = 13; // replace with logged user later

//   useEffect(() => {
//     fetchContacts();
//   }, []);

//   const fetchContacts = async () => {
//     // const res = await axios.get(`/api/contacts?userId=${userId}`);
//     const res = await axios.get(`http://localhost:8084/api/contacts?userId=13`);
//     setContacts(res.data);
//   };

//   return (
//     <div>
//       <h2>Contacts</h2>

//       <button onClick={() => setShowForm(true)}>Add Contact</button>

//       {/* TABLE */}
//       <table border="1">
//         <thead>
//           <tr>
//             <th>Photo</th>
//             <th>Name</th>
//             <th>Category</th>
//             <th>Tag</th>
//             <th>Email</th>
//             <th>Gender</th>
//             <th>DOB</th>
//           </tr>
//         </thead>
//         <tbody>
//           {contacts.map(c => (
//             <tr key={c.id}>
//               <td>
//                 <img src={c.imagePath} width="50" />
//               </td>
//               <td>{c.name}</td>
//               <td>{c.categoryID}</td>
//               <td>{c.personTag}</td>
//               <td>{c.emailId}</td>
//               <td>{c.gender}</td>
//               <td>{c.birthDate?.split('T')[0]}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {showForm && <AddContactForm onClose={() => {
//         setShowForm(false);
//         fetchContacts();
//       }} />}
//     </div>
//   );
// }

// export default Contacts;




// import { useEffect, useState } from 'react';
// import axios from 'axios';


// function Contacts() {
//   const [contacts, setContacts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [editingContact, setEditingContact] = useState(null);
//   const [formData, setFormData] = useState({});

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//     }
//   }, []);

//   const refreshContacts = () => {
//     fetchContacts();
//   };

//   useEffect(() => {
//     fetchContacts();
//   }, []);

//   const fetchContacts = async () => {
//     try {
//       const response = await axios.get('http://localhost:8081/api/contacts');
//       setContacts(response.data);
//     } catch (error) {
//       console.error('Error fetching contacts:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const API_BASE = 'http://localhost:8083/api/contacts';

//   const openAddModal = () => {
//     setEditingContact(null);
//     setFormData({});
//     setShowModal(true);
//   };

//   const openEditModal = async (id) => {
//     try {
//       const response = await axios.get(`${API_BASE}/${id}`);
//       setFormData(response.data);
//       setEditingContact(response.data);
//       setShowModal(true);
//     } catch (error) {
//       console.error('Error fetching contact:', error);
//     }
//   };

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingContact) {
//         await axios.put(`${API_BASE}/${editingContact.id}`, formData);
//       } else {
//         await axios.post(API_BASE, formData);
//       }
//       refreshContacts();
//       closeModal();
//     } catch (error) {
//       console.error('Error saving contact:', error);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this contact?')) {
//       try {
//         await axios.delete(`${API_BASE}/${id}`);
//         refreshContacts();
//       } catch (error) {
//         console.error('Error deleting contact:', error);
//       }
//     }
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setEditingContact(null);
//     setFormData({});
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="contacts-page">
//       <h2>Contacts Management</h2>
//       <button className="add-btn" onClick={openAddModal}>Add Contact</button>
//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Date of Birth</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {contacts.map(contact => (
//             <tr key={contact.contactId}>
//               <td>{contact.contactId}</td>
//               <td>{contact.contactName}</td>
//               <td>{contact.contactEmail}</td>
//               <td>{contact.contactPhone}</td>
//               <td>{contact.dob}</td>
//               <td>
//                 <button onClick={() => openEditModal(contact.id || contact.contactId)}>Edit</button>
//                 <button onClick={() => handleDelete(contact.id || contact.contactId)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {showModal && (
//         <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} onClick={closeModal}>
//           <div className="modal-content" style={{ background: 'white', padding: '20px', borderRadius: '8px', maxWidth: '500px', width: '90%' }} onClick={(e) => e.stopPropagation()}>
//             <h3>{editingContact ? 'Edit Contact' : 'Add Contact'}</h3>
//             <form onSubmit={handleSubmit}>
//               <div>
//                 <label>Name:</label>
//                 <input 
//                   type="text" 
//                   name="name" 
//                   value={formData.name || ''} 
//                   onChange={handleInputChange} 
//                   required 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//                 />
//               </div>
//               <div>
//                 <label>Email:</label>
//                 <input 
//                   type="email" 
//                   name="emailId" 
//                   value={formData.emailId || ''} 
//                   onChange={handleInputChange} 
//                   required 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//                 />
//               </div>
//               <div>
//                 <label>Phone:</label>
//                 <input 
//                   type="tel" 
//                   name="mobileNo" 
//                   value={formData.mobileNo || ''} 
//                   onChange={handleInputChange} 
//                   required 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//                 />
//               </div>
//               <div>
//                 <label>Address:</label>
//                 <textarea 
//                   name="address" 
//                   value={formData.address || ''} 
//                   onChange={handleInputChange} 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px', height: '80px' }}
//                 />
//               </div>
//               <div>
//                 <label>Birth Date:</label>
//                 <input 
//                   type="date" 
//                   name="birthDate" 
//                   value={formData.birthDate ? formData.birthDate.split('T')[0] : ''} 
//                   onChange={handleInputChange} 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//                 />
//               </div>
//               <div>
//                 <label>Profession:</label>
//                 <input 
//                   type="text" 
//                   name="profession" 
//                   value={formData.profession || ''} 
//                   onChange={handleInputChange} 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//                 />
//               </div>
//               <div>
//                 <label>Company:</label>
//                 <input 
//                   type="text" 
//                   name="companyName" 
//                   value={formData.companyName || ''} 
//                   onChange={handleInputChange} 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//                 />
//               </div>
//               <div>
//                 <label>Gender:</label>
//                 <select 
//                   name="gender" 
//                   value={formData.gender || ''} 
//                   onChange={handleInputChange} 
//                   style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>
//               <button type="submit" style={{ marginRight: '10px' }}>Save</button>
//               <button type="button" onClick={closeModal}>Cancel</button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Contacts;
