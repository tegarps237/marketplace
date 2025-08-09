"use client";
export default function Page() {
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl p-8 section-card">
      <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
      <input className="w-full p-3 mb-3 border rounded" placeholder="Email" />
      <input
        className="w-full p-3 mb-3 border rounded"
        placeholder="Password"
        type="password"
      />
      <button className="w-full py-3 bg-accent text-white rounded">
        Sign in
      </button>
    </div>
  );
}
