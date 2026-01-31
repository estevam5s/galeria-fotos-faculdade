export interface Photo {
  id: number;
  src: string;
  title: string;
  date: string;
  description: string;
  chapter: "inicio" | "jornada" | "momentos" | "celebracao";
}

export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export const chapters: Chapter[] = [
  {
    id: "inicio",
    title: "O Início",
    subtitle: "Onde Tudo Começou",
    description:
      "Os primeiros passos de uma jornada que mudaria tudo. Novos rostos, novos sonhos, e a promessa de um futuro brilhante.",
  },
  {
    id: "jornada",
    title: "A Jornada",
    subtitle: "Momentos que nos Moldaram",
    description:
      "Cada desafio superado, cada amizade construída, cada lição aprendida nos transformou no que somos hoje.",
  },
  {
    id: "momentos",
    title: "Momentos Marcantes",
    subtitle: "Memórias Inesquecíveis",
    description:
      "Esses são os instantes que guardamos no coração, as risadas compartilhadas e as conquistas celebradas juntos.",
  },
  {
    id: "celebracao",
    title: "A Celebração",
    subtitle: "O Grande Dia",
    description:
      "O momento chegou. Anos de dedicação culminam nesta celebração de vitória, orgulho e gratidão.",
  },
];

export const photos: Photo[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    title: "Primeiro Dia de Aula",
    date: "Março 2020",
    description:
      "O nervosismo misturado com a empolgação de começar uma nova etapa da vida.",
    chapter: "inicio",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    title: "Campus Universitário",
    date: "Abril 2020",
    description:
      "Descobrindo cada canto desse lugar que se tornaria nossa segunda casa.",
    chapter: "inicio",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80",
    title: "Novos Amigos",
    date: "Maio 2020",
    description:
      "As primeiras amizades que se transformariam em laços para a vida toda.",
    chapter: "inicio",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    title: "Trabalhos em Grupo",
    date: "Agosto 2021",
    description: "Noites em claro, café e a magia da colaboração.",
    chapter: "jornada",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    title: "Biblioteca",
    date: "Outubro 2021",
    description:
      "Horas de estudo que nos prepararam para os desafios do futuro.",
    chapter: "jornada",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80",
    title: "Apresentação de Projeto",
    date: "Dezembro 2021",
    description: "O orgulho de ver nosso trabalho reconhecido.",
    chapter: "jornada",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    title: "Confraternização",
    date: "Junho 2022",
    description: "Momentos de descontração que fortaleceram nossas amizades.",
    chapter: "momentos",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80",
    title: "Viagem de Campo",
    date: "Setembro 2022",
    description: "Aprendizado além das paredes da sala de aula.",
    chapter: "momentos",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80",
    title: "Último Semestre",
    date: "Março 2023",
    description: "A reta final de uma jornada incrível.",
    chapter: "momentos",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1627556704302-624286467c65?w=800&q=80",
    title: "Ensaio Fotográfico",
    date: "Outubro 2023",
    description: "Registrando memórias para a eternidade.",
    chapter: "celebracao",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=800&q=80",
    title: "Cerimônia de Formatura",
    date: "Dezembro 2023",
    description: "O momento mais esperado finalmente chegou.",
    chapter: "celebracao",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&q=80",
    title: "Festa de Comemoração",
    date: "Dezembro 2023",
    description:
      "Celebrando com quem esteve ao nosso lado durante toda a jornada.",
    chapter: "celebracao",
  },
];
