import { Button } from "primereact/button";
import { useSearchParams } from "react-router-dom";

const Navbar = () => {
  // states
  const [searchParams, setSearchParams] = useSearchParams();

  // actions
  const onSignUp = () => {
    searchParams.set("authType", "signup");
    setSearchParams(searchParams);
  };
  const onSignIn = () => {
    searchParams.set("authType", "signin");
    setSearchParams(searchParams);
  };

  return (
    <div className="flex justify-center items-center">
      <div className="w-[80%] border-2 border-gray-300 bg-white shadow-md rounded-lg mt-4 p-4 flex justify-between items-center">
        <div>Mintlify</div>
        <div className="flex gap-4">
          <Button onClick={onSignUp} label="SignUp" />
          <Button onClick={onSignIn} label="SignIn" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
