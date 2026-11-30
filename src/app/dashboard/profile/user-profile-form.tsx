"use client";

import { useState } from "react";
import { updateProfile } from "./actions";

export type UserProfileFormValues = {
  name: string | null;
  email: string;
  image: string | null;
};

/**
 * Client-side form for editing basic profile details.
 * Submits to the profile server action and surfaces validation
 * errors or success feedback inline.
 */
export default function UserProfileForm({ user }: { user: UserProfileFormValues }) {
  const [name, setName] = useState(user.name ?? "");
  const [message, setMessage] = useState<{ kind: "success" | "error"; text: string } | null>(
    null,
  );
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setSaving(true);

    try {
      const result = await updateProfile({ name });
      if (result?.error) {
        setMessage({ kind: "error", text: result.error });
        return;
      }
      setMessage({ kind: "success", text: "Profile updated." });
    } catch {
      setMessage({ kind: "error", text: "Could not update your profile. Please try again." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="Edit profile">
      <div>
        <label htmlFor="profile-name" className="block text-sm font-medium">
          Name
        </label>
        <input
          id="profile-name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
          maxLength={80}
          required
        />
      </div>

      <div>
        <label htmlFor="profile-email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="profile-email"
          value={user.email}
          disabled
          readOnly
          className="mt-1 w-full rounded border bg-gray-100 px-3 py-2"
        />
        <p className="mt-1 text-xs text-gray-500">
          Email changes are not supported yet. Contact support if you need to change your address.
        </p>
      </div>

      {message ? (
        <p
          role="status"
          className={message.kind === "success" ? "text-sm text-green-600" : "text-sm text-red-600"}
        >
          {message.text}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={saving}
        className="rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
