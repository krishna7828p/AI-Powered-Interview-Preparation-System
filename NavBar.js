import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./NavBar.css";

function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="NavvBar">
      <h2 className="logo" onClick={() => navigate("/")}>
        AI Interview Practice
      </h2>

      {/* Profile Menu */}
      <div className="profile-menu" ref={menuRef}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
          alt="profile"
          className="profile-icon"
          onClick={() => setIsOpen(!isOpen)}
        />

        {isOpen && (
          <div className="menu-dropdown">
            <div
              className="dropdown-item"
              onClick={() => {
                navigate("/Profile");
                setIsOpen(false);
              }}
            >
              Profile
            </div>

            <div className="dropdown-item" onClick={handleLogout}>
              Logout
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;