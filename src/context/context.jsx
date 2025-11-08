import { createContext, useState } from "react";

export const PasswordContext = createContext();

const PasswordProvider = ({ children }) => {
  const [password, setPassword] = useState("");

  // Secure Strong Password Generator
  const generatePassword = (length = 8) => {
    const lower = "abcdefghijkmnopqrstuvwxyz"; // removed 'l'
    const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // removed 'I', 'O'
    const numbers = "23456789"; // removed '0', '1'
    const symbols = "!@#$%^&()";
    const all = lower + upper + numbers + symbols;

    const secureRandomInt = (max) => {
      const rand = crypto.getRandomValues(new Uint32Array(1))[0] / 0xffffffff;
      return Math.floor(rand * max);
    };

    const pwd = [
      lower[secureRandomInt(lower.length)],
      upper[secureRandomInt(upper.length)],
      numbers[secureRandomInt(numbers.length)],
      symbols[secureRandomInt(symbols.length)],
    ];

    for (let i = pwd.length; i < length; i++) {
      pwd.push(all[secureRandomInt(all.length)]);
    }

    // Shuffle securely
    for (let i = pwd.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [pwd[i], pwd[j]] = [pwd[j], pwd[i]];
    }

    const finalPass = pwd.join("");
    setPassword(finalPass);
  };

  return (
    <PasswordContext.Provider value={{ password, generatePassword }}>
      {children}
    </PasswordContext.Provider>
  );
};

export default PasswordProvider;
