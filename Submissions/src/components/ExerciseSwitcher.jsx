import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import styles from "./ExerciseSwitcher.module.css";

function ExerciseSwitcher({ projects }) {
  const [open, setOpen] = useState(false);
  const [folder, setFolder] = useState("");

  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.navbar} ref={menuRef}>
      <button onClick={() => setOpen(!open)}>📁 Select File ▾</button>

      {open && (
        <div className={styles.menu}>
          {["Classwork", "Homework"].map((category) => (
            <div
              key={category}
              className={styles.folder}
              onMouseEnter={() => setFolder(category)}
            >
              <button onClick={() => setFolder(category)}>‹ {category}</button>

              {folder === category && (
                <div className={styles.submenu}>
                  {Object.keys(projects)
                    .filter((path) => path.startsWith(`../${category}/`))
                    .sort((a, b) =>
                      a.localeCompare(b, undefined, { numeric: true }),
                    )
                    .map((path) => (
                      <NavLink
                        key={path}
                        to={path.slice(2)}
                        className={({ isActive }) =>
                          isActive ? styles.active : ""
                        }
                        onClick={() => setOpen(false)}
                      >
                        {path.split("/").pop()}
                      </NavLink>
                    ))}
                </div>
              )}
            </div>
          ))}

          <NavLink to="/" onClick={() => setOpen(false)}>
            Home
          </NavLink>
        </div>
      )}
    </div>
  );
}

export default ExerciseSwitcher;
