export type ProjectCategory = "Data Engineering" | "Data Science" | "Business Intelligence";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  status: "Em desenvolvimento" | "Publicado";
};

export const projects: Project[] = [
  {
    slug: "data-pipeline",
    title: "Pipeline de Engenharia de Dados",
    category: "Data Engineering",
    description: "Projeto demonstrativo de ingestão, transformação, organização e disponibilização de dados para análise.",
    technologies: ["Python", "SQL", "PySpark", "Cloud"],
    status: "Em desenvolvimento",
  },
  {
    slug: "analise-preditiva",
    title: "Análise Preditiva",
    category: "Data Science",
    description: "Estudo de dados, preparação de variáveis e construção de modelos para apoiar decisões.",
    technologies: ["Python", "Pandas", "Scikit-learn"],
    status: "Em desenvolvimento",
  },
  {
    slug: "industrial-bi",
    title: "Indicadores Industriais e OEE",
    category: "Business Intelligence",
    description: "Estrutura demonstrativa de indicadores de produção, eficiência, disponibilidade e qualidade.",
    technologies: ["SQL", "Power BI", "DAX"],
    status: "Em desenvolvimento",
  },
];
