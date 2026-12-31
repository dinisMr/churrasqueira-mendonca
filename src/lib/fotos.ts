import type { ImageMetadata } from 'astro';
import type { Lingua } from '../i18n/textos';
import descricoes from '../data/fotos.json';

type Modulos = Record<string, { default: ImageMetadata }>;

// Todas as imagens em src/assets/fotos/ são apanhadas automaticamente.
const modulos: Modulos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/fotos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

// Fotografias dos menus: ligadas a cada produto pelo campo "foto" do catálogo.
const modulosMenus: Modulos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/fotos/menus/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

export interface Foto {
  ficheiro: string;
  imagem: ImageMetadata;
  alt: Record<Lingua, string>;
}

const alts = descricoes as Record<string, Record<Lingua, string>>;
const altGenerico: Record<Lingua, string> = {
  pt: 'Fotografia da Churrasqueira Mendonça',
  en: 'Photo of Churrasqueira Mendonça',
};

const nomeFicheiro = (caminho: string) => caminho.split('/').pop() as string;

const todas: Foto[] = Object.entries(modulos)
  .map(([caminho, m]) => {
    const ficheiro = nomeFicheiro(caminho);
    return { ficheiro, imagem: m.default, alt: alts[ficheiro] ?? altGenerico };
  })
  .sort((a, b) => a.ficheiro.localeCompare(b.ficheiro, 'pt'));

const eCapa = (f: Foto) => /^capa\./i.test(f.ficheiro);
const eDestaque = (f: Foto) => /^destaque\./i.test(f.ficheiro);

/** Fotografia de fundo da página inicial (ficheiro "capa.*"), se existir. */
export const capa: Foto | undefined = todas.find(eCapa);

/** Fotografia mostrada inteira ao lado do título da capa (ficheiro "destaque.*"). */
export const destaque: Foto | undefined = todas.find(eDestaque);

/** Restantes fotografias, mostradas na galeria. */
export const galeria: Foto[] = todas.filter((f) => !eCapa(f) && !eDestaque(f));

const menus = new Map(Object.entries(modulosMenus).map(([c, m]) => [nomeFicheiro(c), m.default]));

/** Fotografia de um menu; dá erro ao compilar se o ficheiro indicado não existir. */
export function fotoMenu(ficheiro: string | undefined): ImageMetadata | undefined {
  if (!ficheiro) return undefined;
  const imagem = menus.get(ficheiro);
  if (!imagem) throw new Error(`Fotografia não encontrada: src/assets/fotos/menus/${ficheiro}`);
  return imagem;
}
