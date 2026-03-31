// import { Link } from 'react-router-dom';
// import './Dashboard.css';

// function Dashboard({ onLogout }) {
//   return (
//     <div className="dashboard-layout">

//       {/* SIDEBAR */}
//       <div className="sidebar">
//         <h2 className="logo">Greet.ly</h2>

//         {/* <ul>
//           <li><Link to="/dashboard">🏠 Dashboard</Link></li>
//           <li><Link to="/contacts">👥 Contact</Link></li>
//           <li>📂 Master</li>
//           <li>📄 Template</li>
//           <li>⚙️ Setting</li>
//           <li>📊 Report</li>
//         </ul> */}

//         <ul className="menu">
//   <li className="active">
//     <Link to="/dashboard">🏠 <span>Dashboard</span></Link>
//   </li>
//   <li>
//     <Link to="/contacts">👥 <span>Contact</span></Link>
//   </li>
//   <li>
//     <span>📂 Master</span>
//   </li>
//   <li>
//     <span>📄 Template</span>
//   </li>
//   <li>
//     <span>⚙️ Setting</span>
//   </li>
//   <li>
//     <span>📊 Report</span>
//   </li>
// </ul>
//       </div>

//       {/* MAIN AREA */}
//       <div className="main">

//         {/* TOP BAR */}
//         <div className="topbar">
//           <h3>Dashboard</h3>
//           <div className="top-actions">
//             <span>👤 Dishu</span>
//             <button onClick={onLogout}>Logout</button>
//           </div>
//         </div>

//         {/* CONTENT */}
//         <div className="content">
//           <h2>Welcome to Dashboard 🎉</h2>
//           <p>This is your dashboard content.</p>
//         </div>

//       </div>

//     </div>
//   );
// }

// export default Dashboard;


function Dashboard() {
  return (
    <>
      <h2>Welcome to Dashboard 🎉</h2>
      <p>This is your dashboard content.</p>
    </>
  );
}

export default Dashboard;

// import { Link } from 'react-router-dom';

// function Dashboard({ onLogout }) {
//   return (
//     <div>
//       <h1>Welcome to Dashboard 🎉</h1>

//       {/* MENU */}
//       <nav style={{ marginBottom: '20px' }}>
//         <Link to="/dashboard" style={{ marginRight: '10px' }}>Dashboard</Link>
//         <Link to="/contacts" style={{ marginRight: '10px' }}>Contacts</Link>
//         <button onClick={onLogout}>Logout</button>
//       </nav>

//       <p>This is your dashboard content.</p>
//     </div>
//   );
// }

// export default Dashboard;