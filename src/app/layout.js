import Navbar from "./components/navbar/Navbar";

import "./globals.css";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#F7E8FD] min-h-screen w-full ">
      <Navbar />
        {children}

      </body>
    </html>
  );
}
