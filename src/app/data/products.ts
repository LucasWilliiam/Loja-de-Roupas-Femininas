export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Vestido Floral Elegante",
    price: 189.90,
    image: "https://images.unsplash.com/photo-1768033976338-03e1b6a5e689?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGluayUyMGZsb3JhbCUyMGRyZXNzJTIwd29tYW58ZW58MXx8fHwxNzc0NzA2Mzg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Vestido elegante com estampa floral delicada, perfeito para ocasiões especiais.",
    category: "Vestidos"
  },
  {
    id: "2",
    name: "Blusa Verão Branca",
    price: 89.90,
    image: "https://images.unsplash.com/photo-1770294758906-c8762abb2c8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHN1bW1lciUyMGJsb3VzZSUyMGZhc2hpb258ZW58MXx8fHwxNzc0NzA2Mzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Blusa leve e confortável, ideal para os dias quentes de verão.",
    category: "Blusas"
  },
  {
    id: "3",
    name: "Saia Midi Romântica",
    price: 129.90,
    image: "https://images.unsplash.com/photo-1532881453498-e88d79c0e020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMHNraXJ0JTIwcGluayUyMG91dGZpdHxlbnwxfHx8fDE3NzQ3MDYzODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Saia midi com corte romântico, versátil para diversas combinações.",
    category: "Saias"
  },
  {
    id: "4",
    name: "Calça Jeans Casual",
    price: 159.90,
    image: "https://images.unsplash.com/photo-1762343291918-a227bf91a652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjB3b21lbiUyMGplYW5zJTIwcGFudHN8ZW58MXx8fHwxNzc0NzA2Mzg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Calça jeans de modelagem perfeita para o dia a dia.",
    category: "Calças"
  },
  {
    id: "5",
    name: "Blazer Executivo",
    price: 249.90,
    image: "https://images.unsplash.com/photo-1715408153725-186c6c77fb45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tZW4lMjBibGF6ZXIlMjBqYWNrZXR8ZW58MXx8fHwxNzc0NzA2Mzg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Blazer elegante e sofisticado para um look profissional.",
    category: "Blazers"
  },
  {
    id: "6",
    name: "Top Floral Delicado",
    price: 79.90,
    image: "https://images.unsplash.com/photo-1650992298372-e75b26e110f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGZsb3JhbCUyMHRvcCUyMHdvbWFufGVufDF8fHx8MTc3NDcwNjM4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Top com estampa floral romântica, perfeito para looks casuais.",
    category: "Blusas"
  },
  {
    id: "7",
    name: "Vestido Longo Floral",
    price: 219.90,
    image: "https://images.unsplash.com/photo-1759992878336-a5dd342ea245?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMG1heGklMjBkcmVzcyUyMGZsb3JhbHxlbnwxfHx8fDE3NzQ3MDYzODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Vestido longo com caimento impecável, ideal para eventos especiais.",
    category: "Vestidos"
  },
  {
    id: "8",
    name: "Cardigan Suave",
    price: 139.90,
    image: "https://images.unsplash.com/photo-1687275166296-7766371fd254?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGNhcmRpZ2FuJTIwc3dlYXRlciUyMHBpbmt8ZW58MXx8fHwxNzc0NzA2Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Cardigan macio e confortável para dias mais frescos.",
    category: "Cardigans"
  }
];
