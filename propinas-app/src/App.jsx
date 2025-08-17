import React, { useMemo, useState } from "react";

function DismissibleAlert({ type = "danger", message = "", onClose }) {
  if (!message) return null;
  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {message}
      <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
    </div>
  );
}

export default function App() {
  const [amount, setAmount] = useState("");
  const [tipPercent, setTipPercent] = useState(null); // Porcentaje de 10, 15, 20
  const [results, setResults] = useState(null); // {tip, total }
  const [alert, setAlert] = useState({ type: "danger", message: "" });

  const currency = "HNL";
  const nf = useMemo(
    () =>
      new Intl.NumberFormat("es-HN", {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
      }),
    []
  );

  const resetAlert = () => setAlert({ ...alert, message: "" });

  const validate = () => {
    const val = Number.parseFloat(amount);
    if (Number.isNaN(val)) {
      return "Ingresa un número válido en el monto.";
    }
    if (val < 0) {
      return "El monto no puede ser negativo.";
    }
    if (!tipPercent && tipPercent !== 0) {
      return "Selecciona un porcentaje de propina.";
    }
    return "";
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    resetAlert();

    const error = validate();
    if (error) {
      setResults(null);
      setAlert({ type: "warning", message: error });
      return;
    }

    const base = Number.parseFloat(amount);
    const tip = (base * tipPercent) / 100;
    const total = base + tip;

    setResults({ tip, total });
    setAlert({
      type: "success",
      message: `Cálculo realizado con ${tipPercent}% de propina.`,
    });
  };

  const clearForm = () => {
    setAmount("");
    setTipPercent(null);
    setResults(null);
    resetAlert();
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="h4 mb-3 text-center">Calculadora de Propina</h1>

              <DismissibleAlert
                type={alert.type}
                message={alert.message}
                onClose={resetAlert}
              />

              <form onSubmit={handleCalculate} noValidate>
                {/* Monto de la factura */}
                <div className="mb-3">
                  <label htmlFor="amount" className="form-label">
                    Total de la cuenta
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">{currency}</span>
                    <input
                      id="amount"
                      type="number"
                      step="0.01"
                      min="0"
                      inputMode="decimal"
                      className="form-control"
                      placeholder="Ej. 450.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      onFocus={resetAlert}
                      required
                    />
                  </div>
                  <div className="form-text">
                    Ingresa el subtotal de la factura sin propina.
                  </div>
                </div>

                {/* Porcentaje de propina */}
                <div className="mb-3">
                  <label className="form-label d-block">Propina</label>
                  <div className="btn-group w-100" role="group" aria-label="Tip options">
                    {[10, 15, 20].map((p) => (
                      <input
                        key={p}
                        type="radio"
                        className="btn-check"
                        name="tip"
                        id={`tip-${p}`}
                        autoComplete="off"
                        checked={tipPercent === p}
                        onChange={() => setTipPercent(p)}
                      />
                    ))}
                    {[10, 15, 20].map((p) => (
                      <label key={p} className="btn btn-outline-primary" htmlFor={`tip-${p}`}>
                        {p}%
                      </label>
                    ))}
                  </div>
                  <div className="form-text">Selecciona 10%, 15% o 20%.</div>
                </div>

                {/* Acciones */}
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary flex-grow-1">
                    Calcular
                  </button>
                  <button type="button" className="btn btn-outline-secondary" onClick={clearForm}>
                    Limpiar
                  </button>
                </div>
              </form>

              {/* Resultados */}
              {results && (
                <div className="mt-4">
                  <div className="card border-success">
                    <div className="card-body">
                      <h2 className="h6 text-success mb-3">Resultados</h2>
                      <ul className="list-group">
                        <li className="list-group-item d-flex justify-content-between">
                          <span>Propina ({tipPercent}%)</span>
                          <strong>{nf.format(results.tip)}</strong>
                        </li>
                        <li className="list-group-item d-flex justify-content-between">
                          <span>Total a pagar</span>
                          <strong>{nf.format(results.total)}</strong>
                        </li>
                      </ul>
                      <div className="form-text mt-2">
                        Formato de moneda: {currency} (Honduras)
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Ayuda breve */}
              <div className="mt-4 text-muted small">
                Consejo: si un cliente pregunta “¿cuánto es el 15% de {currency} 500?” → propina {nf.format(75)} y total {nf.format(575)}.
              </div>
            </div>
          </div>

          <p className="text-center mt-3 text-secondary small mb-0">
            Hecho con React + Bootstrap 5
          </p>
        </div>
      </div>
    </div>
  );
}

