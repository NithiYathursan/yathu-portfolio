export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    "id": 1,
    "slug": "floodimpact-lk",
    "title": "FloodImpact-LK",
    "type": "Flood Impact Decision Support System",
    "role": "Individual capstone",
    "tech": [
      "Python",
      "Machine Learning",
      "SHAP",
      "Pandas",
      "Streamlit"
    ],
    "description": "Forecast flood-affected populations and safety centre demand from Sri Lankan disaster reports.",
    "overview": "A decision-support prototype for exploring potential flood impacts.",
    "architecture": "Disaster reports → preprocessing → forecasting models → SHAP → Streamlit dashboard.",
    "implementation": "Prepared data workflows, trained forecasting models and exposed results through an interactive dashboard.",
    "stats": [],
    "myRole": [
      "Data preparation",
      "Forecasting and explanation",
      "Dashboard development"
    ],
    "images": [],
    "hoverImage": "",
    "github": "https://github.com/NithiYathursan/FloodImpact-LK",
    "liveUrl": "https://youtu.be/qyDB5pfDZrU"
  },
  {
    "id": 2,
    "slug": "tricheck-lk",
    "title": "TriCheck-LK",
    "type": "Trilingual Translation Consistency Screening",
    "role": "Individual academic project",
    "tech": [
      "Python",
      "NLP",
      "Multilingual E5",
      "DTW",
      "Streamlit"
    ],
    "description": "Screen English, Sinhala and Tamil government documents for semantic inconsistencies.",
    "overview": "A multilingual document screening system for identifying potentially inconsistent translations.",
    "architecture": "Documents → multilingual embeddings → sequence alignment → similarity scores.",
    "implementation": "Implemented semantic similarity and DTW alignment with an interactive analysis interface.",
    "stats": [],
    "myRole": [
      "Multilingual embedding workflow",
      "Sequence alignment",
      "Similarity visualization"
    ],
    "images": [],
    "hoverImage": "",
    "github": "https://github.com/NithiYathursan/TriCheck-LK",
    "liveUrl": "https://youtu.be/tKEzLesP7DQ"
  },
  {
    "id": 3,
    "slug": "medirecord-sl",
    "title": "MediRecord-SL",
    "type": "Medical Note Documentation Quality Checker",
    "role": "Independent project",
    "tech": [
      "Python",
      "Machine Learning",
      "Streamlit",
      "SQLite"
    ],
    "description": "Assess medical note completeness and documentation quality.",
    "overview": "A prototype that checks the presence of key medical documentation sections and suggests improvements.",
    "architecture": "Medical note → section checks → quality classification → feedback dashboard.",
    "implementation": "Designed completeness assessment, quality categories and a Streamlit interface.",
    "stats": [],
    "myRole": [
      "Documentation quality assessment",
      "Feedback generation",
      "Dashboard development"
    ],
    "images": [],
    "hoverImage": "",
    "github": "https://github.com/NithiYathursan/MediRecord_SL",
    "liveUrl": ""
  },
  {
    "id": 4,
    "slug": "leptospirosis",
    "title": "Leptospirosis Surveillance Analysis",
    "type": "Sri Lanka public health analytics",
    "role": "Individual academic project",
    "tech": [
      "Power BI",
      "Power Query",
      "Data Cleaning",
      "Data Visualization"
    ],
    "description": "Explore Sri Lankan leptospirosis surveillance data from 2021 to 2025.",
    "overview": "An interactive dashboard to examine annual and regional disease patterns.",
    "architecture": "Surveillance data → cleaning and transformation → Power BI visualizations.",
    "implementation": "Built regional comparisons and annual trend views to support surveillance exploration.",
    "stats": [],
    "myRole": [
      "Data cleaning",
      "Dashboard design",
      "Regional analysis"
    ],
    "images": [],
    "hoverImage": "",
    "github": "https://github.com/NithiYathursan/Leptospirosis-Surveillance-Analysis-Sri-Lanka",
    "liveUrl": ""
  },
  {
    "id": 5,
    "slug": "loan-eligibility",
    "title": "Loan Eligibility Prediction System",
    "type": "Explainable machine learning application",
    "role": "Individual capstone",
    "tech": [
      "Python",
      "FastAPI",
      "Random Forest",
      "SHAP",
      "MySQL"
    ],
    "description": "Predict loan eligibility, recommend options and explain model predictions.",
    "overview": "An ML-based web application with user and admin modules.",
    "architecture": "Applicant inputs → Random Forest → SHAP explanation → FastAPI and MySQL.",
    "implementation": "Implemented eligibility prediction, EMI calculation, recommendations and data export.",
    "stats": [],
    "myRole": [
      "Model development",
      "API and database integration",
      "Explainable predictions"
    ],
    "images": [],
    "hoverImage": "",
    "github": "https://github.com/NithiYathursan/Loan-eligibility-prediction-system",
    "liveUrl": ""
  },
  {
  "id": 6,
  "slug": "aws-customer-churn",
  "title": "AWS Customer Churn Prediction",
  "type": "Cloud-Based Data Analytics",
  "role": "Group Academic Project",
  "tech": [
    "Python",
    "SQL",
    "AWS S3",
    "AWS Lambda",
    "Amazon Athena",
    "CloudWatch",
    "Scikit-learn"
  ],
  "description": "Predict customer churn using machine learning and AWS cloud-based data analytics.",
  "overview": "A cloud-based analytics solution designed to identify customers at risk of churn and uncover key factors influencing customer retention.",
  "architecture": "Customer data → AWS S3 → Lambda validation → Amazon Athena → Data preprocessing → Machine learning → Model evaluation.",
  "implementation": "Developed a cloud-based data analytics workflow and compared Logistic Regression and Random Forest models to identify customer churn patterns and support data-driven retention strategies.",
  "stats": [
    {
      "value": "78.57%",
      "label": "Random Forest Accuracy"
    },
    {
      "value": "0.8415",
      "label": "Logistic Regression ROC-AUC"
    },
    {
      "value": "26.54%",
      "label": "Customer Churn Rate"
    }
  ],
  "myRole": [
    "Data preprocessing and exploratory data analysis",
    "AWS cloud-based data processing",
    "Machine learning model development and evaluation",
    "Customer churn analysis"
  ],
  "images": [],
  "hoverImage": "",
  "github": "https://github.com/Ashrif-aham/Customer_Churn_Prediction",
  "liveUrl": ""
}
];
export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
