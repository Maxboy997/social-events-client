import { Suspense } from "react";
import EditForm from "./edit-form";

async function EditLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditForm eventId={id} />;
}

export default function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Edit event</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <EditLoader params={params} />
      </Suspense>
    </main>
  );
}