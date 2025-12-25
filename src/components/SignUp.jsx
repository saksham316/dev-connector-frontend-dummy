import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };
  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="card w-96 bg-base-300 shadow-sm">
        <div className="card-body">
          <h2>Sign Up</h2>
          <label className="input">
            <input type="text" className="grow" placeholder="First Name" />
          </label>
          <label className="input">
            <input type="text" className="grow" placeholder="Last Name" />
          </label>
          <label className="input">
            <input type="text" className="grow" placeholder="Email" />
          </label>
          <label className="input">
            <input type="password" className="grow" placeholder="Password" />
          </label>

          <div className="mt-6">
            <button className="btn btn-primary btn-block">Sign Up</button>
            <button
              className="btn btn-primary btn-block mt-5"
              onClick={handleLogin}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
