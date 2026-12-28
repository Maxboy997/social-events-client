"use client";

import ThemeToggle from "./theme-toggle";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const APP_NAME = "ForHumanity";

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  async function handleLogout() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  // Closes the dropdown after a menu link is clicked.
  function closeMenu() {
    (document.activeElement as HTMLElement | null)?.blur();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 p-3 sm:p-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-base-content sm:text-xl">
          {APP_NAME}
        </Link>

        <Link href="/events" className="btn btn-ghost btn-sm">
          Upcoming Events
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? null : !user ? (
            <Link href="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          ) : (
            <>
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="tooltip tooltip-bottom cursor-pointer"
                  data-tip={user.name}
                >
                  {user.image ? (
                    <div className="avatar">
                      <div className="w-10 rounded-full">
                        <img src={user.image} alt={user.name} />
                      </div>
                    </div>
                  ) : (
                    <div className="avatar avatar-placeholder">
                      <div className="w-10 rounded-full bg-primary text-primary-content">
                        <span>{user.name?.charAt(0).toUpperCase() || "?"}</span>
                      </div>
                    </div>
                  )}
                </div>

                <ul
                  tabIndex={-1}
                  className="menu dropdown-content z-50 mt-3 w-56 rounded-box bg-base-100 p-2 shadow"
                >
                  <li>
                    <Link href="/events/create" onClick={closeMenu}>
                      Create Event
                    </Link>
                  </li>
                  <li>
                    <Link href="/manage-events" onClick={closeMenu}>
                      Manage Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/joined-events" onClick={closeMenu}>
                      Joined Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile" onClick={closeMenu}>
                      Profile
                    </Link>
                  </li>
                </ul>
              </div>

              <button onClick={handleLogout} className="btn btn-outline btn-error btn-sm">
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}