import logo from "../../images/logo.png";

const Header = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-50 flex-column text-center">
      <img src={logo} alt="Logo" className="img-fluid rounded" />
      <br />
      <h1 className="my-2 text-uppercase title">Football Legends</h1>
    </div>
  );
};

export default Header;
