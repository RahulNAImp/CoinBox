'use client';   // to make it a client component
import { cn } from "@/lib/utils";
import { Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
    const pathname = usePathname();
  return (
    <header>
      <div className="main-container inner">
        <Link href="/">
          <img
            src="/logo.svg"
            alt="logo"
            width={142}
            height={42}
            />
        </Link>

        <nav>
            <Link href="/" className={cn('nav-link', {
                'is-active': pathname === '/',
                'is-Home': true
            })}>Home</Link>
            <p>Search Model</p>
            <Link href="/coins" className={cn('nav-link', {
                'is-active': pathname === '/coins'
            })}>All Coins</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
