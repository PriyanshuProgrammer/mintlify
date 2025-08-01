import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useState } from "react";

const SignIn = () => {
  const [email, setEmail] = useState("");

  return (
    <div>
      <div className="h-2"></div>
      <p>Enter your email</p>
      <div className="h-2"></div>
      <InputText
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="block"
      />
      <div className="h-2"></div>
      <Button label="Signin" />
    </div>
  );
};

export default SignIn;
