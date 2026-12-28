"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const eventTypes = ["Cleanup", "Plantation", "Donation", "Winter Relief", "Food Drive", "Health Camp", "Education"];

export default function EditForm({ eventId }: { eventId: string }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const email = session?.user.email;

  const [form, setForm] = useState({
    title: "", description: "", eventType: "Cleanup",
    thumbnail: "", location: "", eventDate: "",
  });
  const [today, setToday] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"loading" | "ready" | "blocked">("loading");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!email) {
      router.push("/login");
      return;
    }

    async function loadEvent() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/events/${eventId}`);
        const event = await res.json();

        if (!res.ok || event.createdBy !== email) {
          setError("You can only edit your own events.");
          setStatus("blocked");
          return;
        }

        setForm({
          title: event.title,
          description: event.description,
          eventType: event.eventType,
          thumbnail: event.thumbnail,
          location: event.location,
          eventDate: event.eventDate.slice(0, 10),
        });
        setToday(new Date().toLocaleDateString("en-CA"));
        setStatus("ready");
      } catch {
        setError("Could not load the event.");
        setStatus("blocked");
      }
    }

    loadEvent();
  }, [isPending, email, eventId, router]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.title.trim() || !form.location.trim() || !form.description.trim()) {
      toast.error("Title, location and description cannot be blank.");
      return;
    }

    setSaving(true);
    try {
      const tokenRes = await fetch("/api/token");
      if (!tokenRes.ok) {
        toast.error("Please log in again.");
        return;
      }
      const { token } = await tokenRes.json();

      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/events/${eventId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Could not update event.");
        return;
      }

      toast.success("Changes saved.");
      router.push("/manage-events");
    } catch {
      toast.error("Could not update the event. Is the server running?");
    } finally {
      setSaving(false);
    }
  }

  if (status === "loading") return <p>Loading...</p>;
  if (status === "blocked") return <p className="text-error">{error}</p>;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input name="title" placeholder="Event title" value={form.title} onChange={handleChange} required className="input w-full" />
      <select name="eventType" value={form.eventType} onChange={handleChange} className="select w-full">
        {eventTypes.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>
      <input name="thumbnail" type="url" placeholder="Thumbnail image URL" value={form.thumbnail} onChange={handleChange} required className="input w-full" />
      <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required className="input w-full" />
      <input name="eventDate" type="date" min={today} value={form.eventDate} onChange={handleChange} required className="input w-full" />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required rows={5} className="textarea w-full" />

      <button type="submit" disabled={saving} className="btn btn-primary">
        {saving ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}