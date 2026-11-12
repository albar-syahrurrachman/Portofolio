import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404 - Halaman Tidak Ditemukan | Albar Syahrurrachman",
  description: "Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.",
};

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center z-10 relative">
      <span className="font-mono text-sm tracking-widest uppercase text-muted-foreground mb-3">
        Error 404
      </span>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-muted-foreground max-w-md mb-8 text-base">
        Tautan yang Anda tuju mungkin sudah dipindahkan atau URL yang dimasukkan salah.
      </p>
      <Link href="/">
        <Button size="lg" className="px-6">
          Kembali ke Beranda
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
