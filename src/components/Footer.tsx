export const Footer = () => {
  return (
    <>
      <footer className="footer">
        <p>© {new Date().getFullYear()} — Naomy Blog Manager</p>
      </footer>

      <style>
        {`
          .footer {
            width: 100%;
            background: #cb4d5a;
            color: white;
            padding: 1.5rem 0;
            text-align: center;
            margin-top: auto;
            box-shadow: 0 -2px 6px rgba(0,0,0,0.1);
          }
        `}
      </style>
    </>
  )
}
