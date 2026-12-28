"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function JoinButton({ eventId }: { eventId: string }) {
  const { data: session, isPending } = authClient.useSession();
  const [loading, setLoading] = useState(false);

  async function handleJoin() {
    setLoading(true);

    try {
      const tokenRes = await fetch("/api/token");
      if (!tokenRes.ok) {
        toast.error("Please log in to join.");
        return;
      }
      const { token } = await tokenRes.json();

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/events/${eventId}/join`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Could not join event.");
        return;
      }

      toast.success("You joined this event.");
    } catch {
      toast.error("Could not reach the server.");
    } finally {
      setLoading(false);
    }
  }

  if (isPending) return null;

  if (!session) {
    return <p className="text-sm">Log in to join this event.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      <button onClick={handleJoin} disabled={loading} className="btn btn-primary w-fit">
        {loading ? "Joining..." : "Join event"}
      </button>
    </div>
  );
}