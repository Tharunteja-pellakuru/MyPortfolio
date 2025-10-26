import React from "react";

export default function Badge({ children }) {
  return (
    <span className="inline-block bg-primary/10 text-primary text-sm px-2 py-1 rounded-full mr-2">
      {children}
    </span>
  );
}
