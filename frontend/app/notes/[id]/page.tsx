"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Note } from "@/types";
import NoteForm from "@/components/notes/NoteForm";
import { getNote, updateNote, deleteNote } from "@/lib/api";
import { logout } from "@/lib/auth";
import Button from "@/components/ui/Button";

export default function NoteDetailPage() {
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();
  const params = useParams();
  const noteId = params.id as string;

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

  const handleUpdateNote = async (data: { title: string; content: string }) => {
    try {
      setLoading(true);
      await updateNote(noteId, data);
      await fetchNote(); // Refresh the note data
      setIsEditing(false);
    } catch (err: unknown) {
      console.error("Error updating note:", err);
      setError("Failed to update note. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNote = async () => {
    if (!note) return;

    if (window.confirm("Are you sure you want to delete this note? This action cannot be undone.")) {
      try {
        setLoading(true);
        await deleteNote(noteId);
        router.push("/notes");
      } catch (err: unknown) {
        console.error("Error deleting note:", err);
        setError("Failed to delete note. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    if (note) {
      // Reset form to original note data
      fetchNote();
    }
  };

  useEffect(() => {
    if (noteId) {
      fetchNote();
    }
  }, [noteId]);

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
        <div className="flex justify-between items-center">
          <div>
            <Button
              variant="outline"
              onClick={() => router.push("/notes")}
              className="mb-4"
            >
              ← Back to Notes
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">
              {isEditing ? "Edit Note" : note.title}
            </h1>
          </div>
          {!isEditing && (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
              <Button
                variant="outline"
                onClick={handleDeleteNote}
                className="text-red-600 border-red-300 hover:bg-red-50"
              >
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>

      {isEditing ? (
        <NoteForm
          note={note}
          onSubmit={handleUpdateNote}
          onCancel={handleCancelEdit}
          isLoading={loading}
        />
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {note.content}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-500">
              <div>
                <span className="font-medium">Created:</span>{" "}
                {new Date(note.createdAt).toLocaleString()}
              </div>
              {note.updatedAt !== note.createdAt && (
                <div>
                  <span className="font-medium">Updated:</span>{" "}
                  {new Date(note.updatedAt).toLocaleString()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}