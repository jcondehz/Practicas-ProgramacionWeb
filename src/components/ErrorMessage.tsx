import React from "react";

export default function ErrorMessage({ message }: { message?: string }) {
  return (
    <div style={{ padding: 12, color: "#d70000" }}>
      <strong>Error:</strong> {message ?? "Ha ocurrido un error."}
    </div>
  );
}
