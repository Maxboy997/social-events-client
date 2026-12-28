"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type EventItem = {
  _id: string;
  title: string;
  eventType: string;
  location: string;
  thumbnail: string;
  eventDate: string;
  description: string;
};

export default function ManageEventsPage() {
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

    loadEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending, session]);

  async function getToken() {
    const res = await fetch("/api/token");
    if (!res.ok) return null;
    const { token } = await res.json();
    return token as string;
  }

  async function loadEvents() {
    setLoading(true);
    const token = await getToken();
    if (!token) {
      setMessage("Please log in again.");
      setLoading(false);
      return;
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/my-events`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      setEvents(await res.json());
    } else {
      setMessage("Could not load your events.");
    }
    setLoading(false);
  }

  function handleDelete(id: string) {
    // Ask first: the event is deleted only when the toast button is clicked.
    toast("Delete this event? This cannot be undone.", {
      id: "delete-event",
      action: { label: "Delete", onClick: () => deleteEvent(id) },
    });
  }

  async function deleteEvent(id: string) {
    try {
      const token = await getToken();
      if (!token) {
        toast.error("Please log in again.");
        return;
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/events/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Could not delete event.");
        return;
      }

      setEvents((prev) => prev.filter((event) => event._id !== id));
      toast.success("Event deleted.");
    } catch {
      toast.error("Could not reach the server.");
    }
  }

  if (isPending || loading) {
    return <p className="p-6">Loading your events...</p>;
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Manage my events</h1>

      {message && <p className="mb-4 text-sm">{message}</p>}

      {events.length === 0 && (
        <p>
          You haven&apos;t created any events yet.{" "}
          <Link href="/events/create" className="link">Create one</Link>
        </p>
      )}

      <div className="flex flex-col gap-4">
        {events.map((event) => (
          <div key={event._id} className="card card-side bg-base-100 shadow">
            <img src={event.thumbnail} alt={event.title} className="h-32 w-40 object-cover" />
            <div className="card-body">
              <h2 className="card-title">{event.title}</h2>
              <p>{event.location}</p>
              <p>{new Date(event.eventDate).toLocaleDateString()}</p>
              <div className="card-actions">
                <Link href={`/manage-events/${event._id}`} className="btn btn-sm">
                  Edit
                </Link>
                <button onClick={() => handleDelete(event._id)} className="btn btn-sm btn-error">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}