import { useState } from "react";
import { useNavigate } from "react-router-dom";

const roles = ['Admin', 'Lender', 'Borrower', 'Financial Analyst'];

export default function SignIn({ toggle }) {
  const [form, setForm] = useState({ email: '', password: '', role: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (res.ok) {

        // SAVE USER IN LOCAL STORAGE
        localStorage.setItem("user", JSON.stringify(data.user));

        alert(`Signed in as ${data.user.role}`);

        // ROLE-BASED REDIRECT
        if (data.user.role === "Admin") navigate("/admin");
        else if (data.user.role === "Lender") navigate("/lender");
        else if (data.user.role === "Borrower") navigate("/borrower");
        else navigate("/analyst");

      } else {
        alert(`Sign-in failed: ${data.error}`);
      }
    } catch (err) {
      alert('Error connecting to server');
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

        <label>Role</label>
        <select name="role" value={form.role} onChange={handleChange} required>
          <option value="">Select Role</option>
          {roles.map(r => <option key={r} value={r}>{r}</option>)}
        </select>

        <button type="submit">Sign In</button>
      </form>

      <button className="toggle-btn" onClick={toggle}>Create an account</button>
    </div>
  );
}
