import { useEffect, useState } from 'react';
import axios from 'axios';
import './Categories.css'; // reuse same CSS

function Tags() {

  const [tags, setTags] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    tagName: ''
  });

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const res = await axios.get('/api/tags');
      setTags(res.data);
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, tagName: e.target.value });
  };

  const handleSave = async () => {
    try {
      await axios.post('/api/tags', form);
      setShowModal(false);
      setForm({ tagName: '' });
      fetchTags();
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  return (
    <div className="category-container">

      {/* HEADER */}
      <div className="category-header">
        <h2 className="category-title">Tags List</h2>

        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Tag
        </button>
      </div>

      {/* TABLE */}
      <table className="category-table">
        <thead>
          <tr>
            <th>Tag Name</th>
          </tr>
        </thead>

        <tbody>
          {tags.length === 0 ? (
            <tr>
              <td className="no-data">No tags found</td>
            </tr>
          ) : (
            tags.map((t) => (
              <tr key={t.id}>
                <td>{t.tagName}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* MODAL */}
      {showModal && (
  <div className="modal-overlay">

    <div className="modal-box">

      {/* Header */}
      <div className="modal-header">
        <h3>Add Tag</h3>
        <button className="close-icon" onClick={() => setShowModal(false)}>✖</button>
      </div>

      {/* Body */}
      <div className="modal-body">

        <div className="form-group">
          <label>Tag Name *</label>
          <input
            type="text"
            name="tagName"
            placeholder="Enter tag name"
            value={form.tagName}
            onChange={handleChange}
          />
        </div>

      </div>

      {/* Footer */}
      <div className="modal-footer">
        <button className="btn cancel" onClick={() => setShowModal(false)}>
          Close
        </button>

        <button className="btn save" onClick={handleSave}>
          Save
        </button>
      </div>

    </div>

  </div>
)}

    </div>
  );
}

export default Tags;