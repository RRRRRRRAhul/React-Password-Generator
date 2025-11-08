import "../style/savePage.css";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import SavePassContext from "../context/savePassContext.jsx";

const SavePass = () => {
  const [label, setLabel] = useState("");
  const [password, setPassword] = useState("");

  const { savedList, handleSave, handleDelete, loading } = useContext(SavePassContext);

  const onSave = () => {
    handleSave(label, password);
    setLabel("");
    setPassword("");
  };

  return (
    <div className="save-container">
      <div className="save-box">
        <h2 className="save-heading">Save Your Password</h2>

        <input
          className="save-input"
          type="text"
          placeholder="Social Media where password is used"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />

        <input
          className="save-input"
          type="text"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="save-btn"
          onClick={onSave}
          disabled={loading}
        >
          Save Password
          {loading && <span className="loader"></span>}
        </button>

        <div className="list">
          {savedList.map((item, i) => (
            <div key={i} className="list-item">
              <strong>{item.label}:</strong> {item.password}
              <button className="delete-btn" onClick={() => handleDelete(i)}>
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <Link to="/">
        <button className="back-btn">Back</button>
      </Link>
    </div>
  );
};

export default SavePass;
