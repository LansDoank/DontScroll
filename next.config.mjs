/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // hasil build berupa file HTML/CSS/JS biasa di folder out
  trailingSlash: true, // /selesai jadi selesai/index.html, supaya tidak 404
};

export default nextConfig;
