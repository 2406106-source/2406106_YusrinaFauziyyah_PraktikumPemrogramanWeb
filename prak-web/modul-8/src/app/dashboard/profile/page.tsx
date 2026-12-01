
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("praktikum_session");

  if (!session) {
    redirect("/login");
  }

  let user;

  try {
    user = JSON.parse(session.value);
  } catch {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-6 text-2xl font-bold">
          Profil Mahasiswa
        </h1>

        <div className="space-y-4">
          <p>
            <strong>Nama Lengkap:</strong> {user.name}
          </p>
          <p>
            <strong>NIM:</strong> {user.nim || "-"}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Hak Akses:</strong> {user.role}
          </p>
        </div>

        <a
          href="/dashboard"
          className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 text-white"
        >
          Kembali ke Dashboard
        </a>
      </div>
    </main>
  );
}
