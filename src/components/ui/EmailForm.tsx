"use client";

import { useState, type FormEvent } from "react";

export default function EmailForm({
  buttonText = "Descargar Gratis",
  dark = false,
}: {
  buttonText?: string;
  dark?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Por favor ingresa un email valido.");
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className={`rounded-lg border px-6 py-4 text-center text-sm font-medium ${
          dark
            ? "border-white/20 text-white"
            : "border-primary-100 bg-primary-50 text-primary-500"
        }`}
      >
        ¡Listo! Revisa tu bandeja de entrada para descargar la guia.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <div className="flex-1">
        <input
          type="email"
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition-colors ${
            dark
              ? "border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:border-white/40"
              : "border-warm-200 bg-white text-warm-800 placeholder:text-warm-400 focus:border-primary-500"
          }`}
        />
        {error && (
          <p className={`mt-1 text-xs ${dark ? "text-red-300" : "text-red-500"}`}>
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        className={`cursor-pointer whitespace-nowrap rounded-lg px-6 py-3 text-sm font-medium transition-colors ${
          dark
            ? "bg-white text-primary-600 hover:bg-warm-50"
            : "bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700"
        }`}
      >
        {buttonText}
      </button>
    </form>
  );
}
