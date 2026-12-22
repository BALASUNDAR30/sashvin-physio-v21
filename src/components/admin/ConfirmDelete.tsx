"use client";

export function ConfirmDeleteButton({ message }: { message: string }) {
  return (
    <button type="submit" className="admin-delete" onClick={(e) => !confirm(message) && e.preventDefault()}>
      Delete
    </button>
  );
}
