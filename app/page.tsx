
export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090f] text-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-xl">
        <header className="flex items-center justify-center gap-3 mb-12">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center text-2xl font-black">
            R
          </div>
          <span className="text-3xl font-bold tracking-tight">
            Reklam<span className="text-pink-500">AI</span>
          </span>
        </header>

        <section className="rounded-3xl border border-white/10 bg-[#14141e] p-7 sm:p-10 shadow-2xl">
          <div className="flex justify-center mb-7">
            <div className="w-20 h-20 rounded-3xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-11 h-11 fill-green-500"
                aria-hidden="true"
              >
                <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.5 0 .1 5.4.1 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6a12 12 0 0 0 5.9 1.5h.1c6.6 0 12-5.4 12-12 0-3.2-1.3-6.2-3.7-8.4ZM12.1 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12.1 21.8Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z" />
              </svg>
            </div>
          </div>

          <div className="text-center">
            <span className="inline-flex rounded-full border border-pink-500/20 bg-pink-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-pink-400">
              WHATSAPP INTEGRATION
            </span>

            <h1 className="mt-5 text-3xl sm:text-4xl font-bold">
              WhatsApp hesabını qoş
            </h1>

            <p className="mt-4 text-gray-400 leading-7">
              Biznesinin WhatsApp hesabını ReklamAI-yə qoş və
              müştərilərinin mesajlarına süni intellektlə avtomatik
              cavab ver.
            </p>
          </div>

          <div className="mt-9 space-y-4">
            {[
              ["01", "WhatsApp Business hesabını seç"],
              ["02", "Telefon nömrəni təsdiqlə"],
              ["03", "ReklamAI avtomatik cavab versin"],
            ].map(([number, title]) => (
              <div
                key={number}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-sm font-bold text-pink-400">
                  {number}
                </div>
                <p className="text-sm font-medium text-gray-200">{title}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-center">
            <p className="text-sm font-semibold text-amber-400">
              Qoşulma sistemi hazırlanır
            </p>
            <p className="mt-1 text-xs leading-5 text-gray-400">
              Meta WhatsApp Embedded Signup inteqrasiyası növbəti mərhələdə aktivləşdiriləcək.
            </p>
          </div>

          <p className="mt-7 text-center text-xs text-gray-500">
            Təhlükəsiz bağlantı · ReklamAI
          </p>
        </section>

        <p className="mt-7 text-center text-xs text-gray-600">
          © 2026 ReklamAI. Bütün hüquqlar qorunur.
        </p>
      </div>
    </main>
  );
}
