import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useState } from "react";

const SignUp = () => {
  // states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <p>Enter your name</p>
      <div className="h-2"></div>
      <InputText value={name} onChange={(e) => setName(e.target.value)} />
      <div className="h-2"></div>
      <p>Enter your email</p>
      <div className="h-2"></div>
      <InputText
        className="block"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div className="h-2"></div>
      <Button label="Signup" />
    </div>
  );
};

export default SignUp;
