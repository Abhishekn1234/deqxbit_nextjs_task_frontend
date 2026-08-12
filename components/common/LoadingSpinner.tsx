"use client";

export default function LoadingSpinner() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex items-center justify-center p-4"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-black" />
    </div>
  );
}