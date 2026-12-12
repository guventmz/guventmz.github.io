import type { APIRoute } from "astro";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0f0e0c"/>
  <circle cx="96" cy="104" r="8" fill="#f2643a"/>
  <text x="88" y="240" fill="#ece7df" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="40" font-weight="600">Güven Temiz</text>
  <text font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="60" font-weight="600" fill="#ece7df" letter-spacing="-1.5">
    <tspan x="88" y="350">I build AI tools people use every day,</tspan>
    <tspan x="88" y="426">and the data systems underneath them.</tspan>
  </text>
  <text x="88" y="540" fill="#ece7df" fill-opacity="0.5" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="28">Software and data engineer · Istanbul</text>
</svg>`;

export const GET: APIRoute = async () => {
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
