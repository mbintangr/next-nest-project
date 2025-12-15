"use client";

import { useState } from "react";
import { Note } from "@/types";
import NoteCard from "./NoteCard";
import Button from "@/components/ui/Button";

interface NotesListProps {
  notes: Note[];
  loading?: boolean;
  onEdit?: (note: Note) => void;
  onDelete?: (noteId: string) => void;
  onCreateNote?: () => void;
  emptyMessage?: string;
}

export default function NotesList({
  notes,
  loading = false,
  onEdit,
  onDelete,
  onCreateNote,
  emptyMessage = "No notes found. Create your first note to get started!",
}: NotesListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (noteId: string) => {
    setDeletingId(noteId);
    try {
      await onDelete?.(noteId);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
            <div className="space-y-2">
              <div className="h-3 bg-gray-200 rounded"></div>
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              <div className="h-3 bg-gray-200 rounded w-4/6"></div>
            </div>
            <div className="flex justify-between items-center mt-4">
              <div className="h-3 bg-gray-200 rounded w-32"></div>
              <div className="h-3 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg
            className="mx-auto h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No notes yet</h3>
        <p className="text-gray-500 mb-6">{emptyMessage}</p>
        {onCreateNote && (
          <Button onClick={onCreateNote} className="inline-flex">
            Create Your First Note
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {onCreateNote && (
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Your Notes</h2>
          <Button onClick={onCreateNote}>
            Create New Note
          </Button>
        </div>
      )}
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={handleDelete}
            showActions={!!onEdit && !!onDelete}
          />
        ))}
      </div>
    </div>
  );
}