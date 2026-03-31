import { useState } from "react";
import "./Template.css";

function Template() {

  const [showPreview, setShowPreview] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  // ✅ USE YOUR PUBLIC FOLDER IMAGES
  const templates = [
    {
      id: 1,
      name: "Default Birthday Template",
      type: "Birthday Template",
      image: "/template/template1.jpg"
    },
    {
      id: 2,
      name: "Modern Birthday Template",
      type: "Birthday Template",
      image: "/template/template2.jpg"
    }
  ];

  const handlePreview = (template) => {
    setSelectedTemplate(template);
    setShowPreview(true);
  };

  return (
    <div className="template-container">

      {/* HEADER */}
      <div className="template-header">
        <h2>Template Master</h2>
        <button className="create-btn">+ Create Template</button>
      </div>

      {/* SECTION TITLE */}
      <h3 className="section-title">Birthday Template</h3>

      {/* TEMPLATE CARDS */}
      <div className="template-grid">
        {templates.map((t) => (
          <div className="template-card" key={t.id}>

            <div className="card-top">
              <span className="check">✔</span>
              <button onClick={() => handlePreview(t)}>👁</button>
            </div>

            <h4>{t.name}</h4>
            <p>{t.type}</p>

          </div>
        ))}
      </div>

      {/* PREVIEW MODAL */}
      {showPreview && selectedTemplate && (
        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">
              <h3>{selectedTemplate.name} (Preview)</h3>
              <span onClick={() => setShowPreview(false)}>✖</span>
            </div>

            <div className="modal-body">
              <img
                src={selectedTemplate.image}
                alt="template"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x200?text=No+Image";
                }}
              />
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Template;