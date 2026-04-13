export const metadata = {
  title: "RIDA'S HOUSE OF CONSULTING",
  description: "Conseil juridique, comptable, fiscal et formation professionnelle",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
