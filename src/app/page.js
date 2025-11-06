import Image from "next/image";

export default function Home() {
  return (
    <main className="p-4">
      {/* Example of different font usage */}
      <h1 className="font-gabarito text-3xl mb-4">
        This uses Gabarito font
      </h1>
      
      <h2 className="font-josefin text-2xl mb-4">
        This uses Josefin Sans font
      </h2>
      
      <p className="mb-4">
        This text uses the default system font
      </p>
      
      <div className="space-y-4">
        <p className="font-gabarito">Gabarito paragraph</p>
        <p className="font-josefin">Josefin Sans paragraph</p>
      </div>
    </main>
  );
}
