export default function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50">
        <svg
          className="h-5 w-5 text-teal-400"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M10 7v4M10 13h.01" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="font-display font-medium text-text-primary mb-1">
        {title}
      </h3>
      <p className="text-sm text-text-secondary max-w-xs mb-5">{description}</p>
      {action && (
        <div className="cursor-pointer text-sm font-medium text-teal-600 hover:underline">
          {action}
        </div>
      )}
    </div>
  );
}
