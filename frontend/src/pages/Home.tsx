import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="w-full min-h-screen bg-white text-black">
      <nav className="w-full flex justify-between items-center px-10 py-6">
        <div className="text-2xl font-bold leading-tight">
          <img src="/river.png" className="w-17 h-8" alt="" />
        </div>

        <ul className="hidden md:flex gap-10 text-sm font-medium">
          <li className="cursor-pointer hover:opacity-60 transition">Sobre</li>
          <li className="cursor-pointer hover:opacity-60 transition">Equipe</li>
          <li className="cursor-pointer hover:opacity-60 transition">
            Contato
          </li>
        </ul>

        <button className="border border-black rounded-full px-4 py-1 text-sm font-medium hover:bg-black hover:text-white transition">
          <Link to="/login"> Logar</Link>
        </button>
      </nav>

      <section className="w-full flex flex-col items-center text-center mt-20 px-4">
        <h1 className="text-6xl font-bold leading-tight">Comece agora!</h1>
        <p className="mt-4 text-sm font-light">
          Solicite uma conta para a utilização dos nossos serviços
        </p>
      </section>
    </div>
  );
}
