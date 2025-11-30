export default function NotAuthorized() {
  return (
    <div style={{
      textAlign: "center",
      padding: "50px",
      fontFamily: "Arial"
    }}>
      <h1 style={{ color: "red" }}>🚫 Access Denied</h1>
      <p>You are not authorized to view this page.</p>

      <a href="/" 
        style={{
          marginTop: "20px",
          display: "inline-block",
          padding: "10px 20px",
          background: "#007bff",
          color: "white",
          borderRadius: "5px",
          textDecoration: "none"
        }}>
        Go Back to Login
      </a>
    </div>
  );
}
