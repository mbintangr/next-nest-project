"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import NoteForm from "@/components/notes/NoteForm";
import { createNote } from "@/lib/api";
import Button from "@/components/ui/Button";

export default function CreateNotePage() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleCreateNote = async (data: { title: string; content: string }) => {
    try {
      setError(null);
      await createNote(data);
      router.push("/notes");
    } catch (err: unknown) {
      console.error("Error creating note:", err);
      setError("Failed to create note. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => router.push("/notes")}
          className="mb-4"
        >
          ← Back to Notes
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">Create New Note</h1>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <div className="flex">
            <div className="shrink-0">
              <svg
                className="h-5 w-5 text-red-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      <NoteForm onSubmit={handleCreateNote} onCancel={() => router.push("/notes")} />
    </div>
  );
}
