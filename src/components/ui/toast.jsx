export const Toast = ({ title, description, variant = "default" }) => {
  return (
    <div
      className={`rounded-md shadow-md p-4 ${
        variant === "error"
          ? "bg-red-500 text-white"
          : variant === "success"
          ? "bg-green-500 text-white"
          : "bg-card text-foreground"
      }`}
    >
      <h4 className="font-semibold">
        {typeof title === "string" ? title : JSON.stringify(title)}
      </h4>
      {description && (
        <p className="text-sm opacity-80">
          {typeof description === "string"
            ? description
            : JSON.stringify(description)}
        </p>
      )}
    </div>
  )
}

