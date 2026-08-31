"use client";

import { useState } from "react";

export default function Home() {
  const [ingredients, setIngredients] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const findFood = () => {
    setLoading(true);
    setResult("");

    setTimeout(() => {
      const text = ingredients.toLowerCase();

      if (
        text.includes("өндөг") &&
        (text.includes("гурил") || text.includes("мах"))
      ) {
        setResult(
          "🍳 Өндөгтэй хуурга\n\nОрц: өндөг, гурил эсвэл мах, сонгино, давс, тос.\n\nХийх арга: Орцуудаа жижиглээд тосонд хуурна. Өндгөө нэмж хутгаад давсаар амтална."
        );
      } else if (
        text.includes("мах") &&
        (text.includes("төмс") || text.includes("лууван"))
      ) {
        setResult(
          "🥘 Махтай ногооны хуурга\n\nОрц: мах, төмс, лууван, сонгино, давс, тос.\n\nХийх арга: Махаа эхэлж хуураад сонгино, лууван, төмсөө нэмнэ. Бага зэрэг ус хийж зөөлөн болтол нь болгоно."
        );
      } else if (text.includes("будаа")) {
        setResult(
          "🍚 Будаатай хуурга\n\nОрц: будаа, өндөг эсвэл мах, сонгино, лууван.\n\nХийх арга: Будаагаа болгож бэлдэнэ. Мах, ногоогоо хуураад будаагаа нэмнэ. Амтлаад сайтар хутгана."
        );
      } else {
        setResult(
          "🍽️ Таны орцуудаар хэд хэдэн төрлийн хоол хийж болно.\n\nОрцоо арай дэлгэрэнгүй бичвэл илүү олон санаа гаргаж өгнө.\n\nЖишээ: мах, төмс, лууван, сонгино, өндөг"
        );
      }

      setLoading(false);
    }, 800);
  };

  return (
    <main className="min-h-screen bg-orange-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 text-center">
          <div className="mb-3 text-6xl">🍲</div>

          <h1 className="text-4xl font-bold text-orange-600">
            Hool.mn
          </h1>

          <p className="mt-3 text-lg text-gray-600">
            Гэрт байгаа орцоороо ямар хоол хийхээ олоорой
          </p>
        </header>

        <section className="rounded-3xl bg-white p-6 shadow-xl">
          <h2 className="mb-2 text-2xl font-bold text-gray-800">
            🥕 Орцуудаа оруулна уу
          </h2>

          <p className="mb-4 text-gray-500">
            Жишээ: мах, төмс, лууван, сонгино, өндөг
          </p>

          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Гэрт байгаа орцуудаа энд бичээрэй..."
            className="h-36 w-full resize-none rounded-2xl border-2 border-orange-100 p-4 text-lg outline-none focus:border-orange-400"
          />

          <button
            onClick={findFood}
            disabled={!ingredients.trim() || loading}
            className="mt-4 w-full rounded-2xl bg-orange-500 py-4 text-lg font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {loading ? "🔎 Хоол хайж байна..." : "🍳 Хоол санал болгох"}
          </button>
        </section>

        {result && (
          <section className="mt-6 whitespace-pre-line rounded-3xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-2xl font-bold text-orange-600">
              👨‍🍳 Танд санал болгох хоол
            </h2>

            <div className="rounded-2xl bg-orange-50 p-5 text-lg leading-8 text-gray-700">
              {result}
            </div>
          </section>
        )}

        <footer className="mt-10 text-center text-sm text-gray-400">
          © 2026 Hool.mn — Гэрийн хоолны санаа
        </footer>
      </div>
    </main>
  );
}
