import "../styles/globals.css";
import "../styles/fonts.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Figma Conversion App",
  description: "Next.js app from Figma design",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
