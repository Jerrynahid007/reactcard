
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null); // For modal
  const [showModal, setShowModal] = useState(false); // Control modal visibility

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  // Function to handle Celebrate button click
  const handleCelebrate = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  // Function to close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div className="App">
      <h1>User Directory </h1>
      <div className="cards-container">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="card-header">
              <div className="user-id">User #{user.id}</div>
              <h2>{user.name}</h2>
              <div className="username">@{user.username}</div>
            </div>
            
            <div className="card-body">
              <div className="info-item">
                <div className="info-label">Email</div>
                <div className="info-value">{user.email}</div>
              </div>
              
              <div className="info-item">
                <div className="info-label">Phone</div>
                <div className="info-value">{user.phone}</div>
              </div>
              
              <div className="info-item">
                <div className="info-label">Website</div>
                <div className="info-value">{user.website}</div>
              </div>
              
              <div className="company-section">
                <h3>🏢 Company</h3>
                <div className="company-name">{user.company.name}</div>
                <div className="company-catchphrase">"{user.company.catchPhrase}"</div>
              </div>
              
              <button 
                className="card-btn"
                onClick={() => handleCelebrate(user)}
              >
                Celebrate 🎉
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;