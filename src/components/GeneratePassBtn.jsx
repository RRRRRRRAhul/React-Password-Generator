import { useContext } from "react";
import { PasswordContext } from "../context/context";
import { Link } from "react-router-dom";

const GeneratePassBtn = () => {
  const { generatePassword } = useContext(PasswordContext);
  const handleClick = () => {
    generatePassword();
  };
  return (
    <>
      <div className="genpassbtn-container">
        <button className="genpassbtn" onClick={handleClick}>
          Generate Password
        </button>
      </div>
      <div className="gensavebtn-container">
        <Link className="gensavebtn" onClick={handleClick} to="/save">
          Save Password
        </Link>
      </div>
    </>
  );
};

export default GeneratePassBtn;
