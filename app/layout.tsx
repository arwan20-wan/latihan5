import Navbar from "./components/navbar";
import Card from "./components/card";
import Empty from "./components/empty";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>
          <Card />
          {children}
        </main>
        <Empty />
      </body>
    </html>
  );
}
