import { useContext } from "react";
import { PasswordContext } from "../context/context";

const GeneratePasswordOutput = () => {
  const { password } = useContext(PasswordContext);
  return (
    <div className="genpassoutput-conatiner">
      <input
        type="text"
        className="genpassoutput"
        placeholder="Your password will appear here"
        value={ password || "" }
        readOnly
      />
    </div>
  );
};

export default GeneratePasswordOutput;
