export const Footer = () => {
  return (
    <footer
      style={{
        marginTop: '2rem',
        padding: '1rem',
        background: '#eee',
        textAlign: 'center'
      }}
    >
      <p>© {new Date().getFullYear()} Naomy Blog Manager – Code2Work</p>
    </footer>
  )
}
