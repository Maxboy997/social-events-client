import Link from "next/link";
import { FaXTwitter, FaGithub, FaFacebook } from "react-icons/fa6";

// Replace these with your own details.
const CONTACT_EMAIL = "your-email@example.com";
const socials = [
  { name: "X", href: "https://x.com", Icon: FaXTwitter },
  { name: "GitHub", href: "https://github.com/Maxboy997", Icon: FaGithub },
  { name: "Facebook", href: "https://facebook.com", Icon: FaFacebook },
];

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold tracking-tight">ForHumanity</p>
          <p className="mt-2 opacity-80">
            Find and organize community service events near you.
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          <p className="font-semibold">Explore</p>
          <Link href="/events" className="link link-hover">Upcoming Events</Link>
          <Link href="/events/create" className="link link-hover">Create Event</Link>
          <Link href="/joined-events" className="link link-hover">Joined Events</Link>
        </nav>

        <div className="flex flex-col gap-3">
          <p className="font-semibold">Stay in touch</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link link-hover">
            {CONTACT_EMAIL}
          </a>
          <div className="flex gap-4 text-xl">
            {socials.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="border-t border-base-300 py-4 text-center text-sm opacity-70">
        © ForHumanity. All rights reserved.
      </p>
    </footer>
  );
}