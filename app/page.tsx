"use client";

import { useState } from "react";

export default function Home() {
  const [ingredients, setIngredients] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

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
          "🍳 ӨНДӨГТЭЙ ХУУРГА\n\n🥕 Орц:\n• Өндөг\n• Мах эсвэл гурил\n• Сонгино\n• Давс\n• Тос\n\n👨‍🍳 Хийх арга:\n1. Сонгиноо жижиглэж тосонд хуурна.\n2. Мах байгаа бол нэмээд болтол нь хуурна.\n3. Өндгөө хагалж нэмээд хутгана.\n4. Давсаар амталж бэлэн болгоно.\n\n⏱️ Хугацаа: 15 минут"
        );
      } else if (
        text.includes("мах") &&
        (text.includes("төмс") || text.includes("лууван"))
      ) {
        setResult(
          "🥘 МАХТАЙ НОГООНЫ ХУУРГА\n\n🥕 Орц:\n• Мах\n• Төмс\n• Лууван\n• Сонгино\n• Давс\n• Тос\n\n👨‍🍳 Хийх арга:\n1. Махаа жижиглэж тосонд хуурна.\n2. Сонгино, луувангаа нэмнэ.\n3. Төмсөө нэмээд сайтар хуурна.\n4. Бага зэрэг ус хийж таглаад болгоно.\n5. Давсаар амтална.\n\n⏱️ Хугацаа: 30 минут"
        );
      } else if (text.includes("будаа")) {
        setResult(
          "🍚 БУДААТАЙ ХУУРГА\n\n🥕 Орц:\n• Будаа\n• Өндөг эсвэл мах\n• Сонгино\n• Лууван\n• Давс\n\n👨‍🍳 Хийх арга:\n1. Будаагаа урьдчилан болгож бэлдэнэ.\n2. Мах, сонгино, луувангаа хуурна.\n3. Будаагаа нэмнэ.\n4. Сайтар хутгаж амтална.\n\n⏱️ Хугацаа: 20 минут"
        );
      } else {
        setResult(
          "🍽️ ТАНД САНАЛ БОЛГОХ ХООЛ\n\nОруулсан орцуудаар хоолны санаа гаргаж болно.\n\nОрцоо илүү дэлгэрэнгүй бичээрэй.\n\nЖишээ:\nмах, төмс, лууван, сонгино, өндөг"
        );
      }

      setLoading(false);
    }, 800);
  };

  return (
    <main className="min-h-screen bg-orange-50 px-4 py-8">
      <div className="mx-auto max-w-3xl">

        <header className="mb-8 text-center">
          <div className="text-6xl">🍲</div>

          <h1 className="mt-2 text-5xl font-bold text-orange-600">
            Hool.mn
          </h1>

          <p className="mt-3 text-lg text-gray-600">
            Гэрт байгаа орцоороо ямар хоол хийхээ олоорой
          </p>
        </header>

        <section className="rounded-3xl bg-white p-6 shadow-xl">

          <h2 className="text-2xl font-bold text-gray-800">
            📸 Орцныхоо зургийг оруулах
          </h2>

          <p className="mt-2 text-gray-500">
            Хөргөгч эсвэл гэрт байгаа хүнснийхээ зургийг оруулаарай.
          </p>

          <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-orange-300 bg-orange-50 p-8 text-center transition hover:bg-orange-100">

            <div className="text-5xl">📷</div>

            <div className="mt-3 font-bold text-orange-600">
              Зураг сонгох
            </div>

            <div className="mt-1 text-sm text-gray-500">
              JPG, PNG зураг оруулж болно
            </div>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="hidden"
            />
          </label>

          {image && (
            <div className="mt-5">
              <p className="mb-2 font-bold text-gray-700">
                Таны оруулсан зураг:
              </p>

              <img
                src={image}
                alt="Оруулсан орц"
                className="max-h-80 w-full rounded-2xl object-cover"
              />
            </div>
          )}

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-gray-400">эсвэл</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <h2 className="text-2xl font-bold text-gray-800">
            🥕 Орцоо гараар оруулах
          </h2>

          <p className="mb-3 mt-2 text-gray-500">
            Жишээ: мах, төмс, лууван, сонгино, өндөг
          </p>

          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Гэрт байгаа орцуудаа энд бичээрэй..."
            className="h-32 w-full resize-none rounded-2xl border-2 border-orange-100 p-4 text-lg outline-none focus:border-orange-400"
          />

          <button
            onClick={findFood}
            disabled={!ingredients.trim() || loading}
            className="mt-4 w-full rounded-2xl bg-orange-500 py-4 text-lg font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {loading
              ? "🔎 Хоол хайж байна..."
              : "🍳 Хоол санал болгох"}
          </button>

        </section>

        {result && (
          <section className="mt-6 rounded-3xl bg-white p-6 shadow-xl">

            <h2 className="mb-4 text-2xl font-bold text-orange-600">
              👨‍🍳 Таны хоол
            </h2>

            <div className="whitespace-pre-line rounded-2xl bg-orange-50 p-5 text-lg leading-8 text-gray-700">
              {result}
            </div>

          </section>
        )}

        <footer className="mt-10 pb-8 text-center text-sm text-gray-400">
          © 2026 Hool.mn
          <br />
          Гэрийн хоолны санаа
        </footer>

      </div>
    </main>
  );
}
