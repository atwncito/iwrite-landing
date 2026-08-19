export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0a0a1a] text-white">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-indigo-900 via-indigo-950 to-transparent opacity-60 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-32 md:py-40">
          <span className="inline-block rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-1.5 text-sm tracking-wide text-indigo-200">
            INNOVACIÓN EN ESCRITURA
          </span>

          <h1 className="mt-6 bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-5xl font-extrabold text-transparent md:text-7xl">
            iWrite Smart Pen
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-300 md:text-xl">
            El primer lápiz inteligente con motor integrado que escribe por
            vos en papel real con fluidez impecable.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href="#comprar"
              className="rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 font-semibold text-slate-900 transition hover:opacity-90"
            >
              Quiero el mío
            </a>

            <a
              href="#funcionamiento"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Cómo funciona
            </a>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-slate-100 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-3xl font-semibold italic text-transparent md:text-4xl">
            &ldquo;La escritura nunca será igual&rdquo;
          </p>

          <p className="mt-4 text-slate-500">William Shakespeare</p>
        </div>
      </section>

      {/* PRINCIPIOS DE FUNCIONAMIENTO */}
      <section id="funcionamiento" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Principios de Funcionamiento
          </h2>

          <div className="mt-2 h-1 w-24 bg-gradient-to-r from-indigo-600 to-violet-500" />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "1. Carga tus archivos",
                desc: "En una SD o dicta en voz alta lo que quieres escribir.",
              },
              {
                title: "2. Navegación simple",
                desc: "Con botones intuitivos, sin curva de aprendizaje.",
              },
              {
                title: "3. Mínimo movimiento",
                desc: "El motor hace el trabajo, vos solo lo guías.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-slate-50 p-8 shadow-sm"
              >
                <div className="mb-4 h-12 w-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600" />

                <h3 className="text-lg font-bold">{item.title}</h3>

                <p className="mt-2 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASOS DE USO */}
      <section className="bg-slate-900 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Casos de Uso Principales
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Asistencia Motriz",
                desc: "Excelente herramienta para personas con dificultades motrices.",
              },
              {
                title: "Estudio y Aprendizaje",
                desc: "Transcribe citas, fórmulas y conceptos clave.",
              },
              {
                title: "Caligrafía Profesional",
                desc: "Produce notas manuscritas con estética artesanal impecable.",
              },
              {
                title: "Productividad Personal",
                desc: "Transfiere tus documentos digitales al formato físico sin imprimir.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 p-6"
              >
                <h3 className="text-xl font-semibold text-cyan-300">
                  {item.title}
                </h3>

                <p className="mt-2 text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECNOLOGÍA */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">
              Tecnología Micro-Motorizada
            </h2>

            <ul className="mt-8 space-y-4">
              {[
                "Movimiento de Alta Precisión",
                "Soporte de Archivos PDF y TXT",
                "Soporte de Voz a Texto",
                "Control Intuitivo de 2 Botones",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />

                  <span className="font-medium text-slate-800">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-emerald-100 p-10 text-center">
            <p className="text-xl font-bold text-emerald-900">
              Presiona en el papel para comenzar
            </p>
          </div>
        </div>
      </section>

      {/* CTA / FOOTER */}
      <section
        id="comprar"
        className="bg-[#0a0a1a] px-6 py-24 text-white"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Escribí distinto. Escribí con iWrite.
          </h2>

          <a
            href="#"
            className="mt-8 inline-block rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 px-8 py-4 font-semibold text-slate-900 transition hover:opacity-90"
          >
            Comprar ahora
          </a>

          <p className="mt-10 text-sm text-slate-500">
            No es consejo financiero. Es consejo caligráfico. 🚀🖊📈
          </p>

          <a
            href="https://canva.link/y4hoiiepcflnlcu"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm text-slate-400 underline underline-offset-4 transition hover:text-white"
          >
            Ver presentación original
          </a>
        </div>
      </section>
    </main>
  );
}