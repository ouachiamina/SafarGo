export default function PaymentMethods() {
  return (
    <div className="card profile-card">
      <h3 style={{ marginBottom: 12 }}>Moyens de paiement</h3>
      <p style={{ opacity: 0.7 }}>Aucun moyen de paiement enregistré.</p>
      <button
        className="btn primary"
        style={{ marginTop: 16 }}
        onClick={() => alert("Fonctionnalité bientôt disponible")}
      >
        + Ajouter une carte
      </button>
    </div>
  );
}
