'use client';

import Link from 'next/link';
import { Brain, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export default function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <Brain className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">DysDiag</span>
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link href="/disleksi" className="hover:text-primary transition">
            Disleksi Testi
          </Link>
          <Link href="/disgrafi" className="hover:text-primary transition">
            Disgrafi Testi
          </Link>
          <Link href="/egzersizler" className="hover:text-primary transition">
            Egzersizler
          </Link>
          <Link href="/ilerleme" className="hover:text-primary transition">
            İlerleme
          </Link>
          <Link href="/bilgi" className="hover:text-primary transition">
            Bilgi
          </Link>
          <Link href="/sonuclar" className="hover:text-primary transition">
            Sonuçlar
          </Link>
          
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
        </nav>
      </div>
    </header>
  );
}
