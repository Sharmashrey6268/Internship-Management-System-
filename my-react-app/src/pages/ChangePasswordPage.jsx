import ChangePasswordForm from "../components/auth/ChangePasswordForm";

const ChangePasswordPage = ({ userInfo, onDone }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <ChangePasswordForm userInfo={userInfo} onDone={onDone} />
    </div>
  );
};

export default ChangePasswordPage;
