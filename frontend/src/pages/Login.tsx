import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { KeyRound, LogIn, ShieldCheck } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { clearAuthError, login } from "../store/slices/authSlice";
import {
  clearRememberedEmail,
  readRememberedEmail,
  writeRememberedEmail,
} from "../utils/authSession";

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAppSelector((state) => state.auth);
  const [form, setForm] = useState({
    email: readRememberedEmail(),
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(() => readRememberedEmail().length > 0);

  const from = (location.state as { from?: string } | null)?.from || "/";

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = await dispatch(
      login({
        email: form.email.trim(),
        password: form.password,
      }),
    );

    if (login.fulfilled.match(result)) {
      if (rememberMe) {
        writeRememberedEmail(form.email.trim());
      } else {
        clearRememberedEmail();
      }
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-card">
        <div className="auth-copy">
          <div className="auth-badge">
            <ShieldCheck className="h-4 w-4" />
            Desktop access
          </div>
          <p className="auth-eyebrow">Machine Control</p>
          <h1 className="auth-title">Sign in to your desktop workspace</h1>
          <p className="auth-description">
            Kết nối với backend C# để mở phiên làm việc an toàn cho máy, người vận hành và dữ
            liệu sản xuất.
          </p>

          <div className="auth-info-list">
            <div className="auth-info-item">
              <strong>Session only</strong>
              <span>Token được giữ trong session của app, không lưu ở localStorage.</span>
            </div>
            <div className="auth-info-item">
              <strong>Fake DB demo</strong>
              <span>
                `operator@factory.local / 123456` va `admin@factory.local / admin123` co san de
                test nhanh.
              </span>
            </div>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-head">
            <div className="auth-form-icon">
              <LogIn className="h-5 w-5" />
            </div>
            <div>
              <h2 className="auth-form-title">Login</h2>
              <p className="auth-form-copy">Dùng tài khoản vận hành của bạn để tiếp tục.</p>
            </div>
          </div>

          <label className="auth-field">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="operator@factory.local"
              autoComplete="email"
              required
            />
          </label>

          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </label>

          <label className="auth-check">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Remember email on this device</span>
          </label>

          {auth.error ? <div className="auth-error">{auth.error}</div> : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full rounded-2xl"
            disabled={auth.status === "loading"}
          >
            <KeyRound className="h-4 w-4" />
            {auth.status === "loading" ? "Signing in..." : "Sign in"}
          </Button>

          <p className="auth-switch">
            Chưa có tài khoản?
            <Link to="/register">Create account</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
