"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session) router.push("/login");
  }, [isPending, session, router]);

  if (isPending || !session) return <p className="p-6">Loading...</p>;

  return <ProfileForm user={session.user} />;
}

// A separate component, so the inputs can start with the saved values.
function ProfileForm({ user }: { user: { name: string; image?: string | null } }) {
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image || "");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name cannot be blank.");
      return;
    }

    setSaving(true);
    const { error } = await authClient.updateUser({
      name: name.trim(),
      image: image || null,
    });
    setSaving(false);

    if (error) {
      toast.error(error.message || "Could not update your profile.");
      return;
    }
    toast.success("Profile updated.");
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-3xl font-bold">Your profile</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          required
          className="input w-full"
        />
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Photo URL (optional)"
          className="input w-full"
        />
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? "Saving..." : "Save profile"}
        </button>
      </form>
    </main>
  );
}
