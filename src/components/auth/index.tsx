import { useAtomValue } from "jotai";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { user } from "../../store/atoms";
import { Dialog } from "primereact/dialog";
import SignIn from "./chunks/signin";
import SignUp from "./chunks/signup";
import Verify from "./chunks/verify";

interface AuthModalType {
  type: "signin" | "signup" | "verify";
  open: boolean;
}

const Auth = () => {
  //states
  const [searchParams, setSearchParams] = useSearchParams();
  const [authModal, setAuthModal] = useState<AuthModalType>({
    type: "signup",
    open: false,
  });

  //atoms
  const userValue = useAtomValue(user);

  //effects
  useEffect(() => {
    const authType = searchParams.get("authType");
    if (authType) {
      if (userValue) {
        searchParams.delete("authType");
        setSearchParams(searchParams);
      } else {
        if (authType === "signin") {
          setAuthModal({ type: "signin", open: true });
        } else if (authType === "signup") {
          setAuthModal({ type: "signup", open: true });
        } else if (authType === "verify") {
          setAuthModal({ type: "verify", open: true });
        } else {
          searchParams.delete("authType");
          setSearchParams(searchParams);
          setAuthModal((prev) => ({ ...prev, open: false }));
        }
      }
    }
  }, [searchParams]);
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <Dialog
        draggable={false}
        className="size-fit"
        header={authModal.type}
        visible={authModal.open}
        onHide={() => {
          setAuthModal((prev) => ({
            ...prev,
            open: false,
          }));
          searchParams.delete("authType");
          setSearchParams(searchParams);
        }}
      >
        {authModal.type === "signin" && <SignIn />}
        {authModal.type === "signup" && <SignUp />}
        {authModal.type === "verify" && <Verify />}
      </Dialog>
    </div>
  );
};

export default Auth;
