export default async function ExperiencePage({ params }: { params: { id: string } }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/experiences/${params.id}`);
  const exp = await res.json();

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">{exp.title}</h1>
      <p className="text-gray-700 mt-4">{exp.description}</p>

      <form id="booking-form" className="mt-6" action={`${process.env.NEXT_PUBLIC_API_URL}/api/bookings`} method="post">
        <input type="hidden" name="experienceId" value={exp._id} />
        <div className="mt-2">
          <label className="block text-sm">Name</label>
          <input name="name" required className="border p-2 w-full" />
        </div>
        <div className="mt-2">
          <label className="block text-sm">Email</label>
          <input name="email" type="email" required className="border p-2 w-full" />
        </div>
        <div className="mt-2">
          <label className="block text-sm">Date</label>
          <input name="date" type="date" required className="border p-2 w-full" />
        </div>
        <button type="submit" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Book Now</button>
      </form>
    </main>
  );
}

