
"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    fbAsyncInit?: () => void;

    FB?: {
      init: (options: {
        appId: string;
        autoLogAppEvents: boolean;
        xfbml: boolean;
        version: string;
      }) => void;

      login: (
        callback: (response: {
          authResponse?: {
            code?: string;
          };
          status?: string;
        }) => void,
        options: {
          config_id: string;
          response_type: string;
          override_default_response_type: boolean;
          extras: {
            setup: Record<string, never>;
          };
        }
      ) => void;
    };
  }
}

export default function Home() {
  const [sdkReady, setSdkReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const initFacebook = () => {
      if (!window.FB) return;

      window.FB.init({
        appId: "2185122535767031",
        autoLogAppEvents: true,
        xfbml: false,
        version: "v26.0",
      });

      setSdkReady(true);
    };

    if (window.FB) {
      initFacebook();
      return;
    }

    window.fbAsyncInit = initFacebook;

    const existingScript = document.getElementById("facebook-jssdk");

    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "facebook-jssdk";
      script.src = "https://connect.facebook.net/en_US/sdk.js";
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      document.body.appendChild(script);
    }

    return () => {
      window.fbAsyncInit = undefined;
    };
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.origin.endsWith("facebook.com")) return;

      if (typeof event.data !== "string") return;

      try {
        const data = JSON.parse(event.data);

        if (data.type !== "WA_EMBEDDED_SIGNUP") return;

        if (data.event === "FINISH") {
          setMessage(
            "WhatsApp hesabı seçildi. Növbəti mərhələyə keçirik."
          );

          console.log("WhatsApp signup completed:", data.data);
        }

        if (data.event === "CANCEL") {
          setMessage("Qoşulma prosesi ləğv edildi.");
        }

        if (data.event === "ERROR") {
          setMessage(
            "Meta xətası: " +
              (data.data?.error_message || "Naməlum xəta")
          );
        }
      } catch {
        // Digər Facebook mesajları nəzərə alınmır.
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  const connectWhatsApp = () => {
    if (!window.FB || !sdkReady) {
      setMessage("Meta sistemi hələ yüklənir. Bir az gözlə.");
      return;
    }

    setLoading(true);
    setMessage("");

    window.FB.login(
      (response) => {
        setLoading(false);

        if (response.authResponse?.code) {
          console.log(
            "Embedded Signup authorization code received."
          );

          setMessage(
            "Meta giriş kodu alındı. Növbəti mərhələdə hesab təhlükəsiz şəkildə ReklamAI-yə bağlanacaq."
          );

          return;
        }

        setMessage("Giriş tamamlanmadı və ya ləğv edildi.");
      },
      {
        config_id: "2146422886017009",
        response_type: "code",
        override_default_response_type: true,
        extras: {
          setup: {},
        },
      }
    );
  };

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

                <p className="text-sm font-medium text-gray-200">
                  {title}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={connectWhatsApp}
            disabled={!sdkReady || loading}
            className="mt-8 w-full rounded-2xl bg-gradient-to-r from-pink-600 to-purple-700 px-6 py-4 font-bold text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {loading
              ? "Gözləyin..."
              : sdkReady
                ? "WhatsApp hesabını qoş"
                : "Meta sistemi yüklənir..."}
          </button>

          {message && (
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-sm text-gray-200">
              {message}
            </div>
          )}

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
