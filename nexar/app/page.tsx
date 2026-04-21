"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    if (!query.trim()) return;

    router.push(`/company/${query.toUpperCase()}`);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background:
          "radial-gradient(circle at top left, rgba(124,58,237,0.15), transparent 30%), radial-gradient(circle at top right, rgba(59,130,246,0.12), transparent 28%), linear-gradient(180deg, #0b0b0f 0%, #0f172a 100%)",
        color: "#e5e7eb",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 32px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(0,0,0,0.18)",
          backdropFilter: "blur(10px)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 800,
              fontSize: "16px",
              boxShadow: "0 8px 30px rgba(124,58,237,0.35)",
            }}
          >
            N
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                lineHeight: 1,
              }}
            >
              NEXAR
            </span>
            <span
              style={{
                fontSize: "11px",
                color: "#71717a",
                letterSpacing: "0.18em",
                marginTop: "4px",
              }}
            >
              INTELLIGENT COMPANY VIEW
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <button
            type="button"
            style={{
              background: "transparent",
              border: "none",
              color: "#a1a1aa",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Buscar
          </button>

          <button
            type="button"
            style={{
              background: "transparent",
              border: "none",
              color: "#a1a1aa",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Comparar
          </button>

          <button
            type="button"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "#e4e4e7",
              padding: "10px 16px",
              borderRadius: "999px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Entrar
          </button>
        </div>
      </header>

      <section
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "24px",
          maxWidth: "1100px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <h1
          style={{
            fontSize: "56px",
            fontWeight: 700,
            marginBottom: "16px",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: "900px",
          }}
        >
          Entenda qualquer empresa em segundos
        </h1>

        <p
          style={{
            maxWidth: "700px",
            color: "#a1a1aa",
            fontSize: "18px",
            marginBottom: "32px",
            lineHeight: 1.6,
          }}
        >
          Busque uma empresa, veja o que importa, entenda contexto, histórico,
          liderança e principais mudanças sem abrir dezenas de abas.
        </p>

        <form
          onSubmit={handleSearch}
          style={{ width: "100%", maxWidth: "700px" }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar empresa... Ex: PETR4"
            style={{
              width: "100%",
              padding: "20px 22px",
              borderRadius: "18px",
              border: "1px solid rgba(255,255,255,0.10)",
              background: "rgba(255,255,255,0.06)",
              color: "#fff",
              fontSize: "18px",
              outline: "none",
              textAlign: "center",
              boxShadow: "0 10px 40px rgba(0,0,0,0.20)",
            }}
          />
        </form>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "24px",
            color: "#a1a1aa",
            fontSize: "14px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            type="button"
            onClick={() => router.push("/company/PETR4")}
            style={{
              background: "none",
              border: "none",
              color: "inherit",
              cursor: "pointer",
            }}
          >
            PETR4
          </button>

          <button
            type="button"
            onClick={() => router.push("/company/VALE3")}
            style={{
              background: "none",
              border: "none",
              color: "inherit",
              cursor: "pointer",
            }}
          >
            VALE3
          </button>

          <button
            type="button"
            onClick={() => router.push("/company/ITUB4")}
            style={{
              background: "none",
              border: "none",
              color: "inherit",
              cursor: "pointer",
            }}
          >
            ITUB4
          </button>
        </div>
      </section>
    </main>
  );
}