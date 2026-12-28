"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FaEye, FaLocationDot, FaPenToSquare, FaTrashCan } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import CardSkeletons from "@/components/card-skeletons";
import EditEventModal, { type EventItem } from "./edit-event-modal";

async function getToken(): Promise<string | null> {
  const res = await fetch("/api/token");
  if (!res.ok) return null;
  const { token } = await res.json();
  return token;
}

export default function ManageEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EventItem | null>(null);

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.push("/login");
      return;
    }

    async function loadEvents() {
      try {
        const token = await getToken();
        if (!token) return;

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/my-events`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Load failed");
        setEvents(await res.json());
      } catch {
        toast.error("Could not load your events.");
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, [isPending, session, router]);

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

  function confirmDelete(id: string) {
    toast("Delete this event? This cannot be undone.", {
      action: { label: "Delete", onClick: () => deleteEvent(id) },
    });
  }

  if (isPending || loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <CardSkeletons />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">Manage my events</h1>
          <p className="mt-2 opacity-70">Edit or remove the drives you have published.</p>
        </div>
        <Link href="/events/create" className="btn btn-primary">Create event</Link>
      </div>

      {events.length === 0 ? (
        <p>You haven&apos;t created any events yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article key={event._id} className="card overflow-hidden border border-base-300 bg-base-100 shadow-sm">
              <figure className="relative">
                <img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" />
                <span className="badge badge-primary absolute left-3 top-3">{event.eventType}</span>
                <span className="badge absolute bottom-3 left-3 bg-base-100 text-base-content">
                  {new Date(event.eventDate).toLocaleDateString()}
                </span>
              </figure>

              <div className="card-body gap-2 p-5">
                <h2 className="card-title text-xl">{event.title}</h2>
                <p className="flex items-center gap-2 text-sm opacity-80">
                  <FaLocationDot /> {event.location}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Link href={`/events/${event._id}`} className="btn btn-outline btn-sm">
                    <FaEye /> View
                  </Link>
                  <button onClick={() => setEditing(event)} className="btn btn-ghost btn-sm text-primary">
                    <FaPenToSquare /> Edit
                  </button>
                  <button onClick={() => confirmDelete(event._id)} className="btn btn-ghost btn-sm text-error">
                    <FaTrashCan /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing && (
        <EditEventModal
          event={editing}
          onClose={() => setEditing(null)}
          onSaved={(updated) => {
            setEvents((prev) => prev.map((e) => (e._id === updated._id ? updated : e)));
            setEditing(null);
          }}
        />
      )}
    </main>
  );
}