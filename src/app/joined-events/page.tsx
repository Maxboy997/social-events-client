"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CardSkeletons from "@/components/card-skeletons";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

type EventItem = {
  _id: string;
  title: string;
  eventType: string;
  location: string;
  thumbnail: string;
  eventDate: string;
};

export default function JoinedEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push("/login");
      return;
    }

    async function loadEvents() {
  try {
    const tokenRes = await fetch("/api/token");
    if (!tokenRes.ok) {
      setMessage("Please log in again.");
      return;
    }
    const { token } = await tokenRes.json();

    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/joined-events`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      setMessage("Could not load your joined events.");
      return;
    }

    setEvents(await res.json());
  } catch {
    setMessage("Could not reach the server. Check that it is running.");
  } finally {
    setLoading(false);
  }
}

    loadEvents();
  }, [isPending, session, router]);

  if (isPending || loading) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <CardSkeletons />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Joined events</h1>

      {message && <p className="mb-4 text-sm">{message}</p>}

      {events.length === 0 && !message && (
        <p>
          You haven&apos;t joined any events yet.{" "}
          <Link href="/events" className="link">Browse upcoming events</Link>
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <div key={event._id} className="card bg-base-100 shadow">
            <figure>
              <img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" />
            </figure>
            <div className="card-body">
              <span className="badge badge-outline">{event.eventType}</span>
              <h2 className="card-title">{event.title}</h2>
              <p>{event.location}</p>
              <p>{new Date(event.eventDate).toLocaleDateString()}</p>
              <div className="card-actions justify-end">
                <Link href={`/events/${event._id}`} className="btn btn-primary">
                  View event
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}