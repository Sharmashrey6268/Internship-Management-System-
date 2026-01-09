// import LoginForm from "../components/auth/LoginForm";

// const LoginPage = ({ onLoginSuccess }) => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <LoginForm onLoginSuccess={onLoginSuccess} />
//     </div>
//   );
// };

// export default LoginPage;




// my-react-app/src/pages/LoginPage.jsx
import LoginForm from "../components/auth/LoginForm";

const LoginPage = ({ onLoginSuccess }) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 bg-gradient-to-br from-blue-50 to-gray-100">
      
      <div className="w-full max-w-sm sm:max-w-md bg-white shadow-lg border border-gray-100 rounded-xl p-6 sm:p-8">
        
        {/* Brand / Heading */}
        <div className="mb-6 text-center">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
            SVVV Internships Portal
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Login to continue
          </p>
        </div>

        {/* Login Form */}
        <LoginForm onLoginSuccess={onLoginSuccess} />

        {/* Footer message */}
        <p className="mt-5 text-center text-[11px] sm:text-xs text-gray-500">
          Powered by SVVV Internship Management System © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
