// // src/pages/faculty/FacultyRoot.jsx
// import React from "react";
// import { Outlet } from "react-router-dom";
// import FacultyLayout from "../../components/faculty/FacultyLayout";

// const FacultyRoot = ({ user, onLogout }) => {
//   return (
//     <FacultyLayout user={user} onLogout={onLogout}>
//       <Outlet context={{ user, onLogout }} />
//     </FacultyLayout>
//   );
// };

// export default FacultyRoot;





// src/pages/faculty/FacultyRoot.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import FacultyLayout from "../../components/faculty/FacultyLayout";

const FacultyRoot = ({ user, onLogout }) => {
  return (
    <FacultyLayout user={user} onLogout={onLogout}>
      {/* Outlet me context pass ho raha hai, sare faculty pages yahi se user lenge */}
      <Outlet context={{ user, onLogout }} />
    </FacultyLayout>
  );
};

export default FacultyRoot;
