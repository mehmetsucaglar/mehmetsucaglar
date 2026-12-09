import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/use-auth";

export default function Navigation() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="menu">
      <ul>
        {/* NavLink aktif sayfaya otomatik aria-current="page" ekler */}
        <li>
          <NavLink to="/" end>Ana Sayfa</NavLink>
        </li>
        <li>
          <NavLink to="/events">Etkinlikler</NavLink>
        </li>

        {user ? (
          <>
            <li>
              <NavLink to="/admin">Yönetim</NavLink>
            </li>
            <li className="menu-kullanici">{user.name}</li>
            <li>
              <button type="button" className="menu-cikis" onClick={handleLogout}>
                Çıkış
              </button>
            </li>
          </>
        ) : (
          // Token kontrol edilirken Giriş/Kayıt göstermeyip menüde zıplamayı önleriz
          !loading && (
            <>
              <li>
                <NavLink to="/login">Giriş</NavLink>
              </li>
              <li>
                <NavLink to="/register">Kayıt</NavLink>
              </li>
            </>
          )
        )}
      </ul>
    </nav>
  );
}
