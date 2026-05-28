"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useAppDispatch, useAppSelector } from "@/client/store/reduxHooks";
import { selectAuthUser } from "@/client/store/entities/auth";
import { useContainer } from "@/client/di/ClientContainer";

const links = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "Mentors", href: "/mentors" },
  { name: "Modules", href: "/modules" },
  { name: "Lessons", href: "/lessons" },
  { name: "Categories", href: "/categories" },
  { name: "Messages", href: "/messages" },
];

export function NavLinks() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { Auth } = useContainer().cradle;

  const user = useAppSelector(selectAuthUser);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const toggle = (): void => {
    setIsOpen((prev) => !prev);
  };

  const close = (): void => {
    setIsOpen(false);
  };

  function handleLogout(): void {
    close();
    dispatch((Auth.logout as any).request({}));
    router.push("/");
    return;
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !buttonRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleBurgerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        onClick={toggle}
        onKeyDown={handleBurgerKeyDown}
        className="sm:hidden p-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      <nav
        id="main-menu"
        ref={menuRef}
        className={clsx(
          "absolute mt-3 z-10 left-0 w-full rounded-b-lg overflow-hidden sm:overflow-visible bg-white shadow-lg sm:static sm:mt-0 sm:w-auto sm:bg-transparent sm:shadow-none",
          {
            hidden: !isOpen,
            block: isOpen,
            "sm:flex sm:gap-2": true,
          }
        )}
      >
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={close}
            className={clsx(
              "block px-3 py-1 text-gray-800 sm:text-white sm:rounded hover:bg-indigo-400 hover:text-white sm:text-sm flex sm:items-center sm:justify-center",
              {
                "text-indigo-500 sm:font-black": router.pathname === link.href,
                "": router.pathname !== link.href,
              }
            )}
          >
            {link.name}
          </Link>
        ))}

        {user ? (
          <>
            <h3 className="px-3 py-1 flex gap-1 text-gray-800 sm:text-white items-center sm:text-xl font-medium">
              <span>{user.first_name}</span>
              <span>{user.last_name}</span>
            </h3>
            <button
              onClick={handleLogout}
              className="block border-t border-gray-300 sm:border-none text-gray-800 text-start sm:bg-red-500 sm:text-white w-full sm:rounded-lg px-3 py-1 hover:bg-red-400 hover:text-white sm:inline-block sm:w-auto flex sm:items-center sm:justify-center"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            key={"login"}
            href={"/login"}
            onClick={close}
            className="block border-t border-gray-300 sm:border-none text-gray-800 text-start sm:bg-indigo-500 sm:text-white w-full sm:rounded-lg px-3 py-1 hover:bg-indigo-400 hover:text-white sm:inline-block sm:w-auto flex sm:items-center sm:justify-center"
          >
            Login
          </Link>
        )}
      </nav>
    </div>
  );
}
