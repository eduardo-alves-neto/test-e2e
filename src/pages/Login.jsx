import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Mark from "../components/Mark";
import Button from "../components/Button";
import TextInput from "../components/TextInput";
import { useAuth, DEMO_CREDENTIALS } from "../auth/AuthContext";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/inicio";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Preencha e-mail e senha para continuar.");
      return;
    }

    setSubmitting(true);
    // Simula uma pequena latência de rede, sem backend real.
    window.setTimeout(() => {
      const result = login(email, password);
      setSubmitting(false);
      if (result.ok) {
        navigate(from, { replace: true });
      } else {
        setError(result.message);
      }
    }, 350);
  }

  return (
    <main className="login">
      <div className="login__card">
        <Mark size={56} className="login__mark" />
        <h1 className="login__title">Entrar no Woolly</h1>
        <p className="login__subtitle">
          Bem-vindo(a) de volta. Use suas credenciais para continuar.
        </p>

        <form
          className="login__form"
          onSubmit={handleSubmit}
          data-testid="login-form"
          noValidate
        >
          <TextInput
            id="email"
            label="E-mail"
            type="email"
            placeholder="voce@exemplo.com"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-testid="login-email"
          />

          <TextInput
            id="password"
            label="Senha"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            data-testid="login-password"
          />

          {error && (
            <p className="login__error" role="alert" data-testid="login-error">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            className="btn--block"
            disabled={submitting}
            data-testid="login-submit"
          >
            {submitting ? "Entrando…" : "Entrar"}
          </Button>
        </form>

        <div className="login__hint mono" data-testid="login-hint">
          {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
        </div>
      </div>
    </main>
  );
}
