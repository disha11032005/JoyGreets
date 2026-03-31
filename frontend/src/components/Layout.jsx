import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../pages/Dashboard.css";

function Layout({ onLogout }) {

  const location = useLocation();
  const [openMaster, setOpenMaster] = useState(false);

  // ✅ Contact active
  const isContactPage =
    location.pathname.startsWith("/contacts") ||
    location.pathname.startsWith("/add-contact");

  // ✅ Auto open master menu
  useEffect(() => {
    if (
      location.pathname === "/categories" ||
      location.pathname === "/tags"
    ) {
      setOpenMaster(true);
    }
  }, [location.pathname]);

  return (
    <div className="dashboard-layout">

      {/* ================= SIDEBAR ================= */}
      <div className="sidebar">
        <h2 className="logo">Joy Greets</h2>

        <ul className="menu">

          {/* Dashboard */}
          <li>
              <Link
                to="/dashboard"
                className={`menu-link ${
                  location.pathname === "/dashboard" ? "active" : ""
                }`}
              >
                🏠 <span>Dashboard</span>
              </Link>
          </li>

          {/* Contacts */}
          <li>
              <Link
                to="/contacts"
                className={`menu-link ${
                  location.pathname.startsWith("/contacts") ||
                  location.pathname.startsWith("/add-contact")
                    ? "active"
                    : ""
                }`}
              >
                👥 <span>Contact</span>
              </Link>
            </li>

          {/* MASTER */}
          <li className={openMaster ? "active" : ""}>

            {/* Header */}
            <div
              onClick={() => setOpenMaster(!openMaster)}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 20px"
              }}
            >
              📂 <span>Master</span>
              <span style={{ marginLeft: "auto" }}>
                {openMaster ? "▲" : "▼"}
              </span>
            </div>

            {/* Submenu */}
            {openMaster && (
              <ul className="submenu">

                  <li>
                    <Link
                      to="/categories"
                      className={`submenu-link ${
                        location.pathname === "/categories" ? "active" : ""
                      }`}
                    >
                      📁 <span>Category</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/tags"
                      className={`submenu-link ${
                        location.pathname === "/tags" ? "active" : ""
                      }`}
                    >
                      🏷️ <span>Tags</span>
                    </Link>
                  </li>

                </ul>
            )}
          </li>

          {/* Other */}
          <li>
                        <Link
              to="/template"
              className={`menu-link ${
                location.pathname === "/template" ? "active" : ""
              }`}
            >
              📄 <span>Template</span>
            </Link>
          </li>

          
          <li><span>⚙️ Setting</span></li>
          <li><span>📊 Report</span></li>

        </ul>
      </div>

      {/* ================= MAIN ================= */}
      <div className="main">

        {/* Topbar */}
        <div className="topbar">
          <h3>
            {location.pathname === "/dashboard" && "Dashboard"}
            {location.pathname.startsWith("/contacts") && "Contacts"}
            {location.pathname === "/add-contact" && "Add Contact"}
            {location.pathname === "/categories" && "Categories"}
            {location.pathname === "/tags" && "Tags"}
          </h3>

          <div className="top-actions">
            <span>👤 Dishu</span>
            <button onClick={onLogout}>Logout</button>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default Layout;


// import { Link, Outlet, useLocation } from "react-router-dom";
// import { useState, useEffect } from "react";
// import "../pages/Dashboard.css";

// function Layout({ onLogout }) {

//   const location = useLocation();
//   const [openMaster, setOpenMaster] = useState(false);

//   // ✅ Active states
//   const isContactPage =
//     location.pathname.startsWith("/contacts") ||
//     location.pathname.startsWith("/add-contact");

//   const isMasterPage =
//     location.pathname.startsWith("/categories") ||
//     location.pathname.startsWith("/tags");

//   // ✅ Auto open Master when inside it
//   useEffect(() => {
//     if (isMasterPage) {
//       setOpenMaster(true);
//     }
//   }, [location.pathname]);

//   return (
//     <div className="dashboard-layout">

//       {/* ================= SIDEBAR ================= */}
//       <div className="sidebar">
//         <h2 className="logo">Joy Greets</h2>

//         <ul className="menu">

//           {/* Dashboard */}
//           <li className={location.pathname.startsWith("/dashboard") ? "active" : ""}>
//             <Link to="/dashboard">
//               🏠 <span>Dashboard</span>
//             </Link>
//           </li>

//           {/* Contacts */}
//           <li className={isContactPage ? "active" : ""}>
//             <Link to="/contacts">
//               👥 <span>Contact</span>
//             </Link>
//           </li>

//           {/* 🔥 MASTER MENU */}
//           <li className={isMasterPage ? "active" : ""}>

//             {/* Clickable header */}
//             <div
//               onClick={() => setOpenMaster(!openMaster)}
//               style={{
//                 cursor: "pointer",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "10px",
//                 padding: "10px 20px"
//               }}
//             >
//               📂 <span>Master</span>
//               <span style={{ marginLeft: "auto" }}>
//                 {openMaster ? "▲" : "▼"}
//               </span>
//             </div>

//             {/* Submenu */}
//             {openMaster && (
//               <ul className="submenu">

//                 <li className={location.pathname === "/categories" ? "active" : ""}>
//                   <Link to="/categories">📁 <span>Category</span></Link>
//                 </li>

//                 <li className={location.pathname === "/tags" ? "active" : ""}>
//                   <Link to="/tags">🏷️ <span>Tags</span></Link>
//                 </li>

//                 {/* /* <li className={location.pathname.startsWith("/categories") ? "active" : ""}>
//                   <Link to="/categories">🗂️ <span>Category</span></Link>
//                 </li>

//                 <li className={location.pathname.startsWith("/tags") ? "active" : ""}>
//                   <Link to="/tags">🏷️ <span>Tags</span></Link>
//                 </li> */ }

//               </ul>
//             )}
//           </li>

//           <li><span>📄 Template</span></li>
//           <li><span>⚙️ Setting</span></li>
//           <li><span>📊 Report</span></li>

//         </ul>
//       </div>

//       {/* ================= MAIN ================= */}
//       <div className="main">

//         {/* Topbar */}
//         <div className="topbar">
//           <h3>
//             {location.pathname.startsWith("/dashboard") && "Dashboard"}
//             {location.pathname.startsWith("/contacts") && "Contacts"}
//             {location.pathname.startsWith("/add-contact") && "Add Contact"}
//             {location.pathname.startsWith("/categories") && "Categories"}
//             {location.pathname.startsWith("/tags") && "Tags"}
//           </h3>

//           <div className="top-actions">
//             <span>👤 Dishu</span>
//             <button onClick={onLogout}>Logout</button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="content">
//           <Outlet />
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Layout;




// import { Link, Outlet, useLocation } from "react-router-dom";
// import "../pages/Dashboard.css";

// function Layout({ onLogout }) {

//   const location = useLocation();
//   const [openMaster, setOpenMaster] = useState(false);

//   const isContactPage =
//     location.pathname.startsWith("/contacts") ||
//     location.pathname.startsWith("/add-contact");

//   const isMasterPage =
//     location.pathname.startsWith("/categories") ||
//     location.pathname.startsWith("/tags");

//   return (
//     <div className="dashboard-layout">

//       {/* SIDEBAR */}
//       <div className="sidebar">
//         <h2 className="logo">Joy Greets</h2>

//         <ul className="menu">

//           <li className={location.pathname.startsWith("/dashboard") ? "active" : ""}>
//             <Link to="/dashboard">
//               🏠 <span>Dashboard</span>
//             </Link>
//           </li>

//           <li className={
//   location.pathname.startsWith("/contacts") ||
//   location.pathname.startsWith("/add-contact")
//     ? "active"
//     : ""
// }>
//             <Link to="/contacts">
//               👥 <span>Contact</span>
//             </Link>
//           </li>

//           {/* 🔥 MASTER MENU */}
//           <li className={isMasterPage ? "active" : ""}>
//             <div onClick={() => setOpenMaster(!openMaster)} style={{ cursor: "pointer" }}>
//               📂 <span>Master</span> {openMaster ? "▲" : "▼"}
//             </div>

//             {openMaster && (
//               <ul className="submenu">
//                 <li className={location.pathname.startsWith("/categories") ? "active" : ""}>
//                   <Link to="/categories">Category</Link>
//                 </li>

//                 <li className={location.pathname.startsWith("/tags") ? "active" : ""}>
//                   <Link to="/tags">Tags</Link>
//                 </li>
//               </ul>
//             )}
//           </li>
//           <li><span>📄 Template</span></li>
//           <li><span>⚙️ Setting</span></li>
//           <li><span>📊 Report</span></li>

//         </ul>
//       </div>

//       {/* MAIN */}
//       <div className="main">

//         {/* TOPBAR */}
//         <div className="topbar">
//           <h3>
//             {location.pathname.startsWith("/dashboard") && "Dashboard"}
//             {location.pathname.startsWith("/contacts") && "Contacts"}
//           </h3>

//           <div className="top-actions">
//             <span>👤 Dishu</span>
//             <button onClick={onLogout}>Logout</button>
//           </div>
//         </div>

//         {/* CONTENT */}
//         <div className="content">
//           <Outlet />
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Layout;







// import { Link, Outlet } from "react-router-dom";
// import "../pages/Dashboard.css";

// function Layout({ onLogout }) {
//   return (
//     <div className="dashboard-layout">

//       {/* SIDEBAR */}
//       <div className="sidebar">
//         <h2 className="logo">Greet.ly</h2>

//         {/* <ul>
//           <li><Link to="/dashboard">🏠 Dashboard</Link></li>
//           <li><Link to="/contacts">👥 Contact</Link></li>
//           <li><span>📂 Master</span></li>
//           <li><span>📄 Template</span></li>
//           <li><span>⚙️ Setting</span></li>
//           <li><span>📊 Report</span></li>
//         </ul> */}

//          <ul className="menu">

//                 <li className={location.pathname === "/dashboard" ? "active" : ""}>
//                     <Link to="/dashboard">
//                     🏠 <span>Dashboard</span>
//                     </Link>
//                 </li>

//                 <li className={location.pathname === "/contacts" ? "active" : ""}>
//                     <Link to="/contacts">
//                     👥 <span>Contact</span>
//                     </Link>
//                 </li>

//                 <li>
//                     <span>📂 Master</span>
//                 </li>

//                 <li>
//                     <span>📄 Template</span>
//                 </li>

//                 <li>
//                     <span>⚙️ Setting</span>
//                 </li>

//                 <li>
//                     <span>📊 Report</span>
//                 </li>

//             </ul>
//       </div>

//       {/* MAIN */}
//       <div className="main">

//         {/* TOPBAR */}
//         <div className="topbar">
//           <h3>Dashboard</h3>

//           <div className="top-actions">
//             <span>👤 Dishu</span>
//             <button onClick={onLogout}>Logout</button>
//           </div>
//         </div>

//         {/* PAGE CONTENT */}
//         <div className="content">
//           <Outlet /> {/* 🔥 dynamic page */}
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Layout;





// import { Link, Outlet, useLocation } from "react-router-dom";
// import "../pages/Dashboard.css";

// function Layout({ onLogout }) {

//   const location = useLocation(); // for active menu

//   return (
//     <div className="dashboard-layout">

//       {/* ================= SIDEBAR ================= */}
//       <div className="sidebar">

//         <h2 className="logo">Greet.ly</h2>

//         <ul className="menu">

//           <li>
//             <Link 
//               to="/dashboard" 
//               className={location.pathname === "/dashboard" ? "active" : ""}
//             >
//               🏠 <span>Dashboard</span>
//             </Link>
//           </li>

//           <li>
//             <Link 
//               to="/contacts" 
//               className={location.pathname === "/contacts" ? "active" : ""}
//             >
//               👥 <span>Contact</span>
//             </Link>
//           </li>

//           <li>
//             <span>📂 Master</span>
//           </li>

//           <li>
//             <span>📄 Template</span>
//           </li>

//           <li>
//             <span>⚙️ Setting</span>
//           </li>

//           <li>
//             <span>📊 Report</span>
//           </li>

//         </ul>
//       </div>

//       {/* ================= MAIN ================= */}
//       <div className="main">

//         {/* TOPBAR */}
//         <div className="topbar">

//           <h3>
//             {location.pathname === "/dashboard" && "Dashboard"}
//             {location.pathname === "/contacts" && "Contacts"}
//           </h3>

//           <div className="top-actions">
//             <span>👤 Dishu</span>
//             <button onClick={onLogout}>Logout</button>
//           </div>

//         </div>

//         {/* PAGE CONTENT */}
//         <div className="content">
//           <Outlet />
//         </div>

//       </div>

//     </div>
//   );
// }

// export default Layout;