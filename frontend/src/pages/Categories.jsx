import { useEffect, useState } from 'react';
import axios from 'axios';
import './Categories.css';

function Categories() {

  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    categoryName: '',
    displayOrder: ''
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/api/categories');
      setCategories(res.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await axios.post('/api/categories', form);
      setShowModal(false);
      setForm({ categoryName: '', displayOrder: '' });
      fetchCategories();
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  return (
    <div className="category-container">

      {/* HEADER */}
      <div className="category-header">
        <h2 className="category-title">Category List</h2>
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Category
        </button>
      </div>

      {/* TABLE */}
      <table className="category-table">
        <thead>
          <tr>
            <th>Category Name</th>
          </tr>
        </thead>

        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td className="no-data">No categories found</td>
            </tr>
          ) : (
            categories.map((c) => (
              <tr key={c.id}>
                <td>{c.categoryName}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">

          <div className="modal">

            {/* Header */}
            <div className="modal-header">
              <h3>Add Category</h3>
              <span onClick={() => setShowModal(false)}>✖</span>
            </div>

            {/* Body */}
            <div className="modal-body">

              <label>Enter Category Name *</label>
              <input
                type="text"
                name="categoryName"
                placeholder="Enter category name"
                value={form.categoryName}
                onChange={handleChange}
              />

              <label>Enter Display Order *</label>
              <input
                type="number"
                name="displayOrder"
                placeholder="Enter display order"
                value={form.displayOrder}
                onChange={handleChange}
              />

            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button className="close-btn" onClick={() => setShowModal(false)}>
                Close
              </button>

              <button className="save-btn" onClick={handleSave}>
                Save
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Categories;





// import { useEffect, useState } from 'react';
// import axios from 'axios';

// function Categories() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const response = await axios.get('http://localhost:8081/api/categories');
//       setCategories(response.data);
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="categories-page">
//       <h2>Categories Management</h2>
//       <button className="add-btn">Add Category</button>
//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Category Name</th>
//             <th>Description</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {categories.map(category => (
//             <tr key={category.categoryId}>
//               <td>{category.categoryId}</td>
//               <td>{category.categoryName}</td>
//               <td>{category.categoryDescription}</td>
//               <td>
//                 <button>Edit</button>
//                 <button>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default Categories;
