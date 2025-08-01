import { Button } from "primereact/button";
import { InputOtp } from "primereact/inputotp";

const Verify = () => {
  return (
    <div>
      <p>Enter Otp</p>
      <div className="h-2"></div>
      <InputOtp />
      <div className="h-2"></div>
      <Button label="Verify" />
    </div>
  );
};

export default Verify;
