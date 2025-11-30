import { useState } from 'react';

const roles = ['Admin', 'Lender', 'Borrower', 'Financial Analyst'];

export default function SignUp({ toggle }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        alert(`Account created for ${form.name}`);
        console.log('User ID:', data.userId);

        // OPTIONAL: Auto-switch to SignIn after success
        toggle();
      } else {
        // Shows: "Email already registered" (from backend)
        alert(`Signup failed: ${data.error}`);
      }

    } catch (err) {
      alert('Error connecting to server');
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <label>Role</label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="">Select Role</option>
          {roles.map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        <button type="submit">Sign Up</button>
      </form>

      <button className="toggle-btn" onClick={toggle}>
        Already have an account? Sign In
      </button>
    </div>
  );
}
