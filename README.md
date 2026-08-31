# hool.mn

Гэрт байгаа орцын зураг эсвэл бичвэрээс AI ашиглан хоолны санаа, жор гаргадаг Next.js сайт.

## GitHub дээрээс ажиллуулах

1. Node.js 20+ суулгана.
2. `npm install`
3. `.env.example` файлыг `.env.local` болгон хуулна.
4. `.env.local` дотор `OPENAI_API_KEY=...` гэж өөрийн API key-г оруулна.
5. `npm run dev`
6. Browser дээр `http://localhost:3000` нээнэ.

## Production

Hosting дээр `OPENAI_API_KEY`-г Environment Variable болгон нэмээд:
`npm run build`
`npm start`

API key-г хэзээ ч GitHub repository-д commit хийж болохгүй.
