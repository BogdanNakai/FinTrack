import "@/css/header.scss";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import type { IMenu } from "./Layouts.type";

const Menu = ({ active }: IMenu) => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.toggleAttribute("data-fls-menu-open", isOpen);

    return () => document.documentElement.removeAttribute("data-fls-menu-open");
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", url: "/dashboard" },
    { id: "transactions", label: "Transactions", url: "/transactions" },
    { id: "budget", label: "Budget", url: "/budget" },
    { id: "goals", label: "Goals", url: "/goals" },
    { id: "reports", label: "Reports", url: "/reports" },
  ];

  return (
    <div className="header__menu menu order-3 flex md:order-none">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen((open) => !open)}
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        className="menu__icon icon-menu rounded-lg text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <span></span>
      </button>
      <nav
        id="primary-navigation"
        aria-label="Main"
        className="menu__body"
        key={pathname}
      >
        <ul className="menu__list flex items-center">
          {menuItems.map((item) => (
            <li key={item.id} className="menu__item">
              <Link
                onClick={closeMenu}
                to={item.url}
                aria-current={item.id === active ? "page" : undefined}
                className={`menu__link p-[10px] text-base ${
                  item.id === active ? "menu__link-active" : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Menu;
