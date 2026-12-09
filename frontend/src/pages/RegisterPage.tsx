import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth-service";
import { getErrorMessage, getStatus } from "../api/client";
import FormField from "../components/forms/FormField";
import { useAuth } from "../context/use-auth";
import { validateRegister, type RegisterErrors } from "../utils/validators";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    // 1. Önce alan kontrolleri
    const found = validateRegister(name, email, password, password2);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // 2. Kayıt, sonra aynı bilgilerle giriş
    setSubmitting(true);
    setSubmitError("");
    try {
      await register(name.trim(), email.trim(), password);
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      setSubmitError(getStatus(err) === 409 ? "Bu e-posta zaten kayıtlı." : getErrorMessage(err));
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
        <FormField id="name" label="Ad Soyad" error={errors.name}>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={errors.name ? true : undefined} />
        </FormField>
        <FormField id="email" label="E-posta" error={errors.email}>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={errors.email ? true : undefined} />
        </FormField>
        <FormField id="password" label="Şifre" error={errors.password}>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={errors.password ? true : undefined} />
        </FormField>
        <FormField id="password2" label="Şifre (tekrar)" error={errors.password2}>
          <input id="password2" type="password" value={password2} onChange={(e) => setPassword2(e.target.value)} aria-invalid={errors.password2 ? true : undefined} />
        </FormField>
        <p className="form-butonlar">
          <button type="submit" className="buton" disabled={submitting}>
            {submitting ? "Kaydediliyor…" : "Kayıt ol"}
          </button>
        </p>
      </form>
      <p className="form-baglantilar">
        <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
      </p>
    </>
  );
}
