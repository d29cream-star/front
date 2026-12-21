import { useNavigate } from "react-router";
import "./header.css";

export default function Header() {
  const navi = useNavigate();
  return (
    <header>
      <nav>
        <ul>
          <li>
            <a onClick={() => navi("/")}>HOME</a>
          </li>
          <li>
            <a onClick={() => navi("trips")}>전체조회</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
