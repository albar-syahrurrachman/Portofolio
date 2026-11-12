import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import {
  SiFlutter,
  SiKotlin,
  SiLaravel,
  SiMysql,
  SiPhp,
} from "react-icons/si";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  const hasLive = live && live !== "#" && live.trim() !== "";
  const hasRepo = repo && repo !== "#" && repo.trim() !== "";

  if (!hasLive && !hasRepo) {
    return null;
  }

  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {hasLive && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Kunjungi Aplikasi
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
      {hasRepo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"}>
            Lihat Kode Sumber
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  laravel: {
    title: "Laravel",
    bg: "#ff2d20",
    fg: "white",
    icon: <SiLaravel />,
  },
  flutter: {
    title: "Flutter",
    bg: "#02569b",
    fg: "white",
    icon: <SiFlutter />,
  },
  kotlin: {
    title: "Kotlin",
    bg: "#7f52ff",
    fg: "white",
    icon: <SiKotlin />,
  },
  php: {
    title: "PHP",
    bg: "#777bb4",
    fg: "white",
    icon: <SiPhp />,
  },
  mysql: {
    title: "MySQL",
    bg: "#4479a1",
    fg: "white",
    icon: <SiMysql />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    id: "trolia",
    category: "Marketplace & Delivery",
    title: "Trolia",
    src: "/logo/monogram-dark.png",
    screenshots: ["monogram-dark.png"],
    skills: {
      frontend: [PROJECT_SKILLS.flutter],
      backend: [PROJECT_SKILLS.laravel, PROJECT_SKILLS.mysql],
    },
    content: (
      <div>
        <TypographyH3 className="my-3 text-2xl font-bold">Trolia</TypographyH3>
        <TypographyP className="my-3 text-muted-foreground">
          Marketplace pengantaran gas dan air minum berbasis aplikasi mobile dan backend web.
        </TypographyP>

        <div className="space-y-4 my-6">
          <div className="p-4 rounded-lg border bg-card">
            <h4 className="font-semibold text-primary mb-1">Fokus Aplikasi</h4>
            <p className="text-sm text-muted-foreground">
              Menyediakan platform pemesanan dan pengantaran kebutuhan logistik harian (gas dan air) yang terhubung langsung dengan sistem agen/pangkalan.
            </p>
          </div>

          <div className="p-4 rounded-lg border bg-card">
            <h4 className="font-semibold text-primary mb-1">Teknologi & Solusi</h4>
            <p className="text-sm text-muted-foreground">
              Backend dibangun menggunakan Laravel untuk menangani RESTful API dan manajemen data pesanan di MySQL, dipadukan dengan Flutter untuk aplikasi mobile pengguna.
            </p>
          </div>
        </div>

        <ProjectsLinks />
      </div>
    ),
  },
  {
    id: "koperasi-gas",
    category: "Sistem Informasi & Fintech",
    title: "Koperasi GAS",
    src: "/logo/monogram-dark.png",
    screenshots: ["monogram-dark.png"],
    skills: {
      frontend: [PROJECT_SKILLS.flutter],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    content: (
      <div>
        <TypographyH3 className="my-3 text-2xl font-bold">Koperasi GAS</TypographyH3>
        <TypographyP className="my-3 text-muted-foreground">
          Aplikasi dan sistem informasi simpan pinjam untuk pengelolaan transaksi dan data anggota koperasi.
        </TypographyP>

        <div className="space-y-4 my-6">
          <div className="p-4 rounded-lg border bg-card">
            <h4 className="font-semibold text-primary mb-1">Fokus Aplikasi</h4>
            <p className="text-sm text-muted-foreground">
              Digitalisasi pencatatan simpanan, pengajuan pinjaman, dan rekonsiliasi data keuangan anggota koperasi.
            </p>
          </div>

          <div className="p-4 rounded-lg border bg-card">
            <h4 className="font-semibold text-primary mb-1">Teknologi & Solusi</h4>
            <p className="text-sm text-muted-foreground">
              Pengembangan backend menggunakan PHP native dengan basis data MySQL untuk pengolahan transaksi, serta antarmuka mobile berbasis Flutter untuk kemudahan akses anggota.
            </p>
          </div>
        </div>

        <ProjectsLinks />
      </div>
    ),
  },
  {
    id: "woosh",
    category: "Mobile Application",
    title: "Woosh",
    src: "/logo/monogram-dark.png",
    screenshots: ["monogram-dark.png"],
    skills: {
      frontend: [PROJECT_SKILLS.kotlin],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    content: (
      <div>
        <TypographyH3 className="my-3 text-2xl font-bold">Woosh</TypographyH3>
        <TypographyP className="my-3 text-muted-foreground">
          Aplikasi pemesanan tiket kereta api untuk kebutuhan ujian sekolah.
        </TypographyP>

        <div className="space-y-4 my-6">
          <div className="p-4 rounded-lg border bg-card">
            <h4 className="font-semibold text-primary mb-1">Fokus Aplikasi</h4>
            <p className="text-sm text-muted-foreground">
              Simulasi alur reservasi tiket kereta modern, mulai dari pemilihan jadwal perjalanan hingga penerbitan tiket digital.
            </p>
          </div>

          <div className="p-4 rounded-lg border bg-card">
            <h4 className="font-semibold text-primary mb-1">Teknologi & Solusi</h4>
            <p className="text-sm text-muted-foreground">
              Dibangun secara native di platform Android menggunakan Kotlin dan Jetpack Compose untuk antarmuka deklaratif yang mulus, didukung backend layanan data berbasis PHP.
            </p>
          </div>
        </div>

        <ProjectsLinks />
      </div>
    ),
  },
];

export default projects;
