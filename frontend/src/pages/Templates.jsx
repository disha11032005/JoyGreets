import { useEffect, useState } from 'react';
import axios from 'axios';

function Templates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/templates');
      setTemplates(response.data);
    } catch (error) {
      console.error('Error fetching templates:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="templates-page">
      <h2>Templates Management</h2>
      <button className="add-btn">Add Template</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Template Name</th>
            <th>Template Content</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {templates.map(template => (
            <tr key={template.templateId}>
              <td>{template.templateId}</td>
              <td>{template.templateName}</td>
              <td>{template.templateContent}</td>
              <td>{template.category?.categoryName}</td>
              <td>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Templates;
