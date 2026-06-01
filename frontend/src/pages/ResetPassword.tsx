import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function ResetPassword() {
  const [step, setStep] = useState(1);
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const storedCode = localStorage.getItem("resetCode");
  const email = localStorage.getItem("resetEmail");

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === storedCode) {
      setStep(2);
    } else {
      alert("Code incorrect");
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    const users: any[] = JSON.parse(localStorage.getItem("users") || "[]");
    const updated = users.map((u) =>
      u.email === email ? { ...u, password: newPassword } : u
    );
    localStorage.setItem("users", JSON.stringify(updated));
    localStorage.removeItem("resetCode");
    localStorage.removeItem("resetEmail");
    alert("Mot de passe mis à jour !");
    navigate("/");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-box forgot">
        <div className="auth-right" style={{ width: "100%" }}>
          <h3>Réinitialiser le mot de passe</h3>

          {step === 1 && (
            <form onSubmit={handleVerifyCode}>
              <input
                placeholder="Saisir le code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <button type="submit">Vérifier</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleResetPassword}>
              <input
                type="password"
                placeholder="Nouveau mot de passe"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button type="submit">Enregistrer</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
