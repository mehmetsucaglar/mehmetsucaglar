import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage, getStatus } from "../api/client";
import FormField from "../components/forms/FormField";
import { useAuth } from "../context/use-auth";
import { validateLogin, type LoginErrors } from "../utils/validators";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    // 1. Önce alan kontrolleri
    const found = validateLogin(email, password);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // 2. Geçtiyse API'ye git
    setSubmitting(true);
    setSubmitError("");
    try {
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      // Hangisinin yanlış olduğu söylenmez
      setSubmitError(getStatus(err) === 401 ? "E-posta ya da şifre hatalı." : getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <>
      <form className="form" noValidate onSubmit={handleSubmit}>
        {submitError && (
          <p className="mesaj mesaj-hata" role="alert">
            {submitError}
          </p>
        )}
        <FormField id="email" label="E-posta" error={errors.email}>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={errors.email ? true : undefined} />
        </FormField>
        <FormField id="password" label="Şifre" error={errors.password}>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={errors.password ? true : undefined} />
        </FormField>
        <p className="form-butonlar">
          <button type="submit" className="buton" disabled={submitting}>
            {submitting ? "Giriş yapılıyor…" : "Giriş yap"}
          </button>
        </p>
      </form>
      <p className="form-baglantilar">
        <Link to="/forgot-password">Şifremi unuttum</Link>
        <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
      </p>
    </>
  );
}
