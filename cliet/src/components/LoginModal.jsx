import {useGoogleLogin} from '@react-oauth/google'
import {useNavigate} from 'react-router-dom';
import {googleAuth} from '../assets/api'


const LoginModal = ({ openModal, setOpenModal }) => {
	const navigate = useNavigate();

  const handleGoogle = useGoogleLogin({
    onSuccess: async (authResult) => {
     try {
			if (authResult["code"]) {
				const result = await googleAuth(authResult.code);
				const {email, name, picture,isPremium} = result.data.user;
				const token = result.data.token;
				const obj = {email,name, token, picture,isPremium};
				localStorage.setItem('user-info',JSON.stringify(obj));
				navigate('/ai');
			} else {
				console.log(authResult);
				throw new Error(authResult);
			}
		} catch (e) {
			console.log('Error while Google Login...', e);
		}
    },
    onError: (err) => {
      console.error("Google login error:", err);
    },
    flow: "auth-code",
  });

  if (!openModal) return null
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white w-96 rounded-xl shadow-xl p-6 text-center relative">
        {/* Title */}
        <h2 className="text-lg font-semibold">Sign in to MultiMind Ai</h2>
        <p className="text-gray-500 text-sm mt-1">
          Welcome back! Please sign in to continue
        </p>

        {/* Google Button */}
        <button className="cursor-pointer mt-4 w-full flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-100 transition"
          onClick={handleGoogle}>
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <hr className="flex-1 border-gray-300" />
          <span className="text-gray-400 text-sm">or</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Login with Email Available soon..."
          disabled
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Continue Button */}
        <button className="cursor-pointer mt-3 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
          Continue →
        </button>

        {/* Footer Links */}
        <p className="text-gray-500 text-sm mt-3">
          Don’t have an account?{" "}
          <span className="text-green-600 cursor-pointer hover:underline">
            Sign up
          </span>
        </p>

        <p className="text-xs text-gray-400 mt-4">
          Secured by Clerk <br /> Development mode
        </p>

        {/* Close Button */}
        <button
          onClick={() => setOpenModal(false)}
          className="cursor-pointer absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default LoginModal