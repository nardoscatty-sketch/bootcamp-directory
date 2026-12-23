// Header: shows the app title and how many students are visible.
// It receives everything it shows through props.
function Header({ title, subtitle, shown, total }) {
  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>
      <p className="header-subtitle">{subtitle}</p>
      <p className="header-count">
        Showing <strong>{shown}</strong> of <strong>{total}</strong> students
      </p>
    </header>
  );
}

export default Header;
