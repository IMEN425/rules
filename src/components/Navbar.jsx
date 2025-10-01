import { useParams } from "react-router-dom";

export default function Navbar() {
  const { lng } = useParams();

  const goTo = (page) => {
    window.location.href = `/${lng}/${page}`;
  };

  return (
    <nav className="navbar">
      <ul>
        <li>
          <button onClick={() => goTo("new-products")}>New Products</button>
        </li>
        <li>
          <button onClick={() => goTo("used-products")}>Used Products</button>
        </li>
        <li>
          <button onClick={() => goTo("services")}>Services</button>
        </li>
        <li>
          <button onClick={() => goTo("influencers")}>Influencers</button>
        </li>
      </ul>
    </nav>
  );
}
