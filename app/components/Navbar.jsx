
import Link from "next/link";

function Navbar() {
    return (
        <nav className="bg-slate-950 text-white px-6 py-5">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-5">

                <Link href="/" className="text-2xl font-bold">
                    MY<span className="text-cyan-400">PORTFOLIO</span>
                </Link>

                <div className="flex gap-6">
                    <Link href="/" className="hover:text-cyan-400">
                        Home
                    </Link>

                    <Link href="/about" className="hover:text-cyan-400">
                        About
                    </Link>

                    <Link href="/projects" className="hover:text-cyan-400">
                        Projects
                    </Link>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
