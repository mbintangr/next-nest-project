"use client";

import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { Note } from "@/types";
import Button from "@/components/ui/Button";

interface NoteCardProps {
  note: Note;
  onEdit?: (note: Note) => void;
  onDelete?: (noteId: string) => void;
  showActions?: boolean;
}

export default function NoteCard({ note, onEdit, onDelete, showActions = true }: NoteCardProps) {
  const router = useRouter();

  const handleView = () => {
    router.push(`/notes/${note.id}`);
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(note);
    } else {
      router.push(`/notes/${note.id}/edit`);
    }
  };

  const handleDelete = () => {
    if (onDelete && window.confirm("Are you sure you want to delete this note?")) {
      onDelete(note.id);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "MMM dd, yyyy HH:mm");
    } catch {
      return dateString;
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {note.title}
        </h3>
        {showActions && (
          <div className="flex space-x-2 ml-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
              className="text-blue-600 border-blue-300 hover:bg-blue-50"
            >
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDelete}
              className="text-red-600 border-red-300 hover:bg-red-50"
            >
              Delete
            </Button>
          </div>
        )}
      </div>
      
      <div className="mb-4">
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
          {truncateText(note.content, 200)}
        </p>
      </div>
      
      <div className="flex justify-between items-center text-xs text-gray-500">
        <div>
          <span>Created: {formatDate(note.createdAt)}</span>
        </div>
        {note.updatedAt !== note.createdAt && (
          <div>
            <span>Updated: {formatDate(note.updatedAt)}</span>
          </div>
        )}
      </div>
      
      {!showActions && (
        <div className="mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleView}
            className="w-full"
          >
            View Full Note
          </Button>
        </div>
      )}
    </div>
  );
}