"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { FaXmark } from "react-icons/fa6";

export type EventItem = {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
};

const eventTypes = ["Cleanup", "Plantation", "Donation", "Winter Relief", "Food Drive", "Health Camp", "Education"];

type Props = {
  event: EventItem;
  onClose: () => void;
  onSaved: (event: EventItem) => void;
};

export default function EditEventModal({ event, onClose, onSaved }: Props) {
  const [form, setForm] = useState({
    title: event.title,
    description: event.description,
    eventType: event.eventType,
    thumbnail: event.thumbnail,
    location: event.location,
    eventDate: event.eventDate.slice(0, 10),
  });
  const [saving, setSaving] = useState(false);
  const today = new Date().toLocaleDateString("en-CA");

  // Close with the Escape key.
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.title.trim() || !form.location.trim() || !form.description.trim()) {
      toast.error("Title, location and description cannot be blank.");
      return;
    }
    if (form.eventDate < today) {
      toast.error("Event date must be today or later.");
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

      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/events/${event._id}`, {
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
      onSaved({ ...event, ...form });
    } catch {
      toast.error("Could not reach the server.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral/40 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card max-h-[90vh] w-full max-w-xl overflow-y-auto bg-base-100 shadow-2xl"
      >
        <form onSubmit={handleSubmit} className="card-body gap-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-extrabold">Update event</h2>
              <p className="text-sm opacity-70">Change the details of your drive.</p>
            </div>
            <button type="button" onClick={onClose} className="btn btn-ghost btn-circle btn-sm" aria-label="Close">
              <FaXmark />
            </button>
          </div>

          <input name="title" value={form.title} onChange={handleChange} placeholder="Event title" required className="input w-full" />

          <div className="grid gap-4 sm:grid-cols-2">
            <select name="eventType" value={form.eventType} onChange={handleChange} className="select w-full">
              {eventTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <input name="eventDate" type="date" min={today} value={form.eventDate} onChange={handleChange} required className="input w-full" />
          </div>

          <input name="location" value={form.location} onChange={handleChange} placeholder="Location" required className="input w-full" />
          <input name="thumbnail" type="url" value={form.thumbnail} onChange={handleChange} placeholder="Thumbnail image URL" required className="input w-full" />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" rows={4} required className="textarea w-full" />

          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}