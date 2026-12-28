import { Suspense } from "react";
import Link from "next/link";
import CardSkeletons from "@/components/card-skeletons";
import NewsletterForm from "./newsletter-form";

type EventItem = {
  _id: string;
  title: string;
  eventType: string;
  location: string;
  thumbnail: string;
  eventDate: string;
};

async function getHomeEvents(): Promise<EventItem[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/events?limit=6`, {
    cache: "no-store",
  });

  if (!res.ok) return [];

  return res.json();
}

async function HomeEvents() {
  const events = await getHomeEvents();

  if (events.length === 0) {
    return <p>No upcoming events yet.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <div key={event._id} className="card bg-base-100 shadow">
          <figure>
            <img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" />
          </figure>
          <div className="card-body">
            <span className="badge badge-outline">{event.eventType}</span>
            <h3 className="card-title">{event.title}</h3>
            <p>{event.location}</p>
            <p>{new Date(event.eventDate).toLocaleDateString()}</p>
            <div className="card-actions justify-end">
              <Link href={`/events/${event._id}`} className="btn btn-primary btn-sm">
                View event
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const features = [
  {
    title: "Post a drive in minutes",
    text: "Add the cause, the place, and the date. Your listing goes live right away.",
  },
  {
    title: "Find work near you",
    text: "Browse upcoming events by type and location, and join the ones you can attend.",
  },
  {
    title: "Keep track of your commitments",
    text: "Every event you join appears in one list, sorted by date.",
  },
];

const gallery = ["1.jpg", "2.jpg", "3.jpg", "4.jpg"];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden">
  <img src="/gallery/5.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
  <div className="absolute inset-0 bg-linear-to-r from-neutral via-neutral/85 to-neutral/30" />
  <div className="relative mx-auto max-w-6xl px-4 py-24 text-neutral-content">
    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
      Volunteer where you live
    </p>
    <h1 className="max-w-2xl text-5xl font-extrabold leading-tight sm:text-6xl">
      Give a few hours to the people next door
    </h1>
    <p className="mt-6 max-w-xl text-lg opacity-90">
      ForHumanity connects volunteers with clean-ups, food drives, and relief
      work in their own neighbourhood.
    </p>
    <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/events" className="btn btn-primary">Browse events</Link>
      <Link href="/events/create" className="btn btn-outline text-neutral-content">Organize one</Link>
    </div>
  </div>
</section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold">How it works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => (
            <div key={item.title} className="rounded-box border border-base-300 p-6">
              <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="opacity-80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold">Upcoming events</h2>
          <Link href="/events" className="link">
            See all
          </Link>
        </div>
        <Suspense fallback={<CardSkeletons />}>
          <HomeEvents />
        </Suspense>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="mb-6 text-2xl font-bold">From the field</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((file) => (
            <img
              key={file}
              src={`/gallery/${file}`}
              alt="Volunteers at a community event"
              className="h-40 w-full rounded-box object-cover"
            />
          ))}
        </div>
      </section>

      <section className="bg-neutral py-12 text-neutral-content">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 text-center">
          <h2 className="text-2xl font-bold">Get one email a week</h2>
          <p>New drives in your area, nothing else.</p>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}