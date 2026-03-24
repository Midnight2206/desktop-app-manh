import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BadgePlus, ShieldEllipsis, UserPlus } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { clearAuthError, register } from "../store/slices/authSlice";

export default function Register() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLocalError(null);

    if (form.password !== form.confirmPassword) {
      setLocalError("Confirm password does not match.");
      return;
    }

    const result = await dispatch(
      register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
      }),
    );

    if (register.fulfilled.match(result)) {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-card">
        <div className="auth-copy">
          <div className="auth-badge">
            <ShieldEllipsis className="h-4 w-4" />
            Operator onboarding
          </div>
          <p className="auth-eyebrow">Desktop Enrollment</p>
          <h1 className="auth-title">Create a new machine operator account</h1>
          <p className="auth-description">
            Form này phù hợp cho desktop app nội bộ, sẵn sàng gọi BE C# để tạo tài khoản và mở
            phiên đăng nhập ngay sau khi đăng ký.
          </p>

          <div className="auth-info-list">
            <div className="auth-info-item">
              <strong>Simple payload</strong>
              <span>Frontend gửi `fullName`, `email`, `password` để backend xử lý DTO.</span>
            </div>
            <div className="auth-info-item">
              <strong>Safe logout flow</strong>
              <span>Khi đăng xuất, frontend luôn xóa session kể cả lúc API không phản hồi.</span>
            </div>
            <div className="auth-info-item">
              <strong>Default role</strong>
              <span>Tài khoản đăng ký mới sẽ được tạo với quyền `operator`.</span>
            </div>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-head">
            <div className="auth-form-icon">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="auth-form-title">Register</h2>
              <p className="auth-form-copy">Tạo tài khoản mới để truy cập dashboard máy.</p>
            </div>
          </div>

          <label className="auth-field">
            <span>Full name</span>
            <input
              type="text"
              value={form.fullName}
              onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))}
              placeholder="Nguyen Van A"
              autoComplete="name"
              required
            />
          </label>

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

          <div className="auth-field-grid">
            <label className="auth-field">
              <span>Password</span>
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                placeholder="Create password"
                autoComplete="new-password"
                required
              />
            </label>

            <label className="auth-field">
              <span>Confirm password</span>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, confirmPassword: event.target.value }))
                }
                placeholder="Repeat password"
                autoComplete="new-password"
                required
              />
            </label>
          </div>

          {localError || auth.error ? <div className="auth-error">{localError || auth.error}</div> : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full rounded-2xl"
            disabled={auth.status === "loading"}
          >
            <BadgePlus className="h-4 w-4" />
            {auth.status === "loading" ? "Creating account..." : "Create account"}
          </Button>

          <p className="auth-switch">
            Đã có tài khoản?
            <Link to="/login">Back to login</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
