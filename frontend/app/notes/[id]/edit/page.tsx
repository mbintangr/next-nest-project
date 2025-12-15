"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Note } from "@/types";
import NoteForm from "@/components/notes/NoteForm";
import { getNote, updateNote } from "@/lib/api";
import { logout } from "@/lib/auth";
import Button from "@/components/ui/Button";

export default function EditNotePage() {
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const noteId = params.id as string;

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        setError(null);
        const noteData = await getNote(noteId);
        setNote(noteData);
      } catch (err: unknown) {
        console.error("Error fetching note:", err);
        if (err && typeof err === 'object' && 'response' in err && (err as { response?: { status?: number } }).response?.status === 401) {
          logout();
          return;
        }
        setError("Failed to load note. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (noteId) {
      fetchNote();
    }
  }, [noteId]);

  const handleUpdateNote = async (data: { title: string; content: string }) => {
    try {
      setError(null);
      await updateNote(noteId, data);
      router.push(`/notes/${noteId}`);
    } catch (err: unknown) {
      console.error("Error updating note:", err);
      setError("Failed to update note. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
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
        </div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Note not found</h1>
          <Button onClick={() => router.push("/notes")}>
            Back to Notes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => router.push(`/notes/${noteId}`)}
          className="mb-4"
        >
          ← Back to Note
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">Edit Note</h1>
      </div>

      <NoteForm
        note={note}
        onSubmit={handleUpdateNote}
        onCancel={() => router.push(`/notes/${noteId}`)}
      />
    </div>
  );
}
