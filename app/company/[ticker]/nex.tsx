export default async function CompanyPage({
  params,
}: {
  params: Promise<{ ticker: string }>;
}) {
  const { ticker } = await params;

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, rgba(124,58,237,0.12), transparent 30%), radial-gradient(circle at top right, rgba(59,130,246,0.10), transparent 28%), linear-gradient(180deg, #0b0b0f 0%, #0f172a 100%)",
        color: "#e5e7eb",
        padding: "40px 24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <section
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "24px",
            padding: "28px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.20)",
          }}
        >
          <p
            style={{
              color: "#a1a1aa",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontSize: "12px",
              marginBottom: "10px",
            }}
          >
            Empresa listada
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "42px",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                {ticker} <span style={{ color: "#71717a" }}>(NEXAR)</span>
              </h1>

              <p
                style={{
                  color: "#a1a1aa",
                  fontSize: "18px",
                  marginTop: "14px",
                  maxWidth: "760px",
                  lineHeight: 1.6,
                }}
              >
                Aqui ficará a visão completa da empresa: score, histórico,
                documentos, liderança e leitura inteligente em um único lugar.
              </p>
            </div>

            <button
              type="button"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.10)",
                color: "#e4e4e7",
                padding: "12px 18px",
                borderRadius: "999px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Favoritar
            </button>
          </div>
        </section>

        <section
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "24px",
            padding: "28px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.20)",
          }}
        >
          <p
            style={{
              color: "#a1a1aa",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontSize: "12px",
              marginBottom: "10px",
            }}
          >
            Score inteligente
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "30px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: "110px",
                height: "110px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.10)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "38px",
                fontWeight: 700,
                background: "rgba(255,255,255,0.05)",
              }}
            >
              78
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span>🔥 Crescimento: Forte</span>
              <span>🧊 Estabilidade: Média</span>
              <span>☠️ Risco: Controlado</span>
            </div>
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
          }}
        >
          <MetricCard title="Receita — 5 anos" value="📈 Tendência positiva" />
          <MetricCard title="Lucro — 5 anos" value="📈 Evolução consistente" />
          <MetricCard title="Dívida — 5 anos" value="📉 Controle moderado" />
        </section>

        <section
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "24px",
            padding: "28px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.20)",
          }}
        >
          <p
            style={{
              color: "#a1a1aa",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontSize: "12px",
              marginBottom: "10px",
            }}
          >
            Visão geral
          </p>

          <h2 style={{ fontSize: "28px", marginTop: 0 }}>Leitura rápida da empresa</h2>

          <p
            style={{
              color: "#c4c4cc",
              margin: 0,
              maxWidth: "860px",
              lineHeight: 1.7,
              fontSize: "17px",
            }}
          >
            O NEXAR vai transformar dados financeiros, eventos de gestão e
            documentos relevantes em leitura clara. Nesta área, o usuário vai
            entender rapidamente se a empresa cresce, se mantém estabilidade e
            quais pontos merecem atenção.
          </p>
        </section>

        <section
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "24px",
            padding: "28px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.20)",
          }}
        >
          <p
            style={{
              color: "#a1a1aa",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontSize: "12px",
              marginBottom: "10px",
            }}
          >
            Atualizações
          </p>

          <h2 style={{ fontSize: "28px", marginTop: 0 }}>
            O que aconteceu recentemente
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <UpdateCard
              tag="Resultado anual"
              title="Receita avançou, mas o lucro mostrou desaceleração"
              summary="A empresa segue com crescimento operacional, porém o resultado final ficou abaixo do pico recente, indicando pressão em eficiência e margens."
            />

            <UpdateCard
              tag="Mudança de liderança"
              title="Nova gestão sugere foco maior em disciplina operacional"
              summary="A troca de liderança pode representar uma mudança na prioridade estratégica, com foco em eficiência, capital e execução."
            />
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "16px",
          }}
        >
          <LeadershipCard
            name="CEO"
            person="João Silva"
            text="Executivo com histórico em reestruturação e disciplina operacional. A leitura inicial sugere foco em eficiência e estabilidade."
          />

          <LeadershipCard
            name="CFO"
            person="Maria Souza"
            text="Perfil financeiro mais conservador, com atenção à alocação de capital e previsibilidade de resultado."
          />
        </section>
      </div>
    </main>
  );
}

function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.04)",
        borderRadius: "20px",
        padding: "22px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.16)",
      }}
    >
      <p style={{ color: "#a1a1aa", fontSize: "14px", marginBottom: "10px" }}>
        {title}
      </p>
      <p style={{ fontSize: "20px", margin: 0 }}>{value}</p>
    </div>
  );
}

function UpdateCard({
  tag,
  title,
  summary,
}: {
  tag: string;
  title: string;
  summary: string;
}) {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.03)",
        borderRadius: "18px",
        padding: "20px",
      }}
    >
      <p
        style={{
          color: "#a1a1aa",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          marginTop: 0,
          marginBottom: "10px",
        }}
      >
        {tag}
      </p>

      <h3 style={{ marginTop: 0, marginBottom: "10px", fontSize: "20px" }}>
        {title}
      </h3>

      <p style={{ color: "#c4c4cc", margin: 0, lineHeight: 1.6 }}>{summary}</p>
    </div>
  );
}

function LeadershipCard({
  name,
  person,
  text,
}: {
  name: string;
  person: string;
  text: string;
}) {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.04)",
        borderRadius: "20px",
        padding: "22px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.16)",
      }}
    >
      <p
        style={{
          color: "#a1a1aa",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          marginBottom: "10px",
        }}
      >
        {name}
      </p>

      <h3 style={{ marginTop: 0, marginBottom: "10px", fontSize: "22px" }}>
        {person}
      </h3>

      <p style={{ color: "#c4c4cc", margin: 0, lineHeight: 1.6 }}>{text}</p>
    </div>
  );
}