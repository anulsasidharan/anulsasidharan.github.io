const portfolioData = {
  personal: {
    name: 'Anu L Sasidharan',
    title: 'Principal GenAI Architect',
    tagline: 'Architecting enterprise AI systems at petabyte scale',
    location: 'Canada',
    email: 'anulsasidharan@gmail.com',
    linkedin: 'https://linkedin.com/in/anulsasidharan',
    github: 'https://github.com/anulsasidharan',
    profileImage: '/profile.jpg',
  },
  
  stats: [
    { label: 'Years Experience', value: '13+' },
    { label: 'GenAI Projects', value: '5+' },
    { label: 'Data Scale', value: '5PB+' },
    { label: 'Cloud Platforms', value: '3' },
  ],
  
  about: `13+ years building enterprise data platforms. Now architecting the AI systems that power them.

My path: Hadoop clusters → Cloud platforms → Generative AI. Each transition was about staying ahead of where data and intelligence were heading.

I architect GenAI systems that enterprises trust: RAG pipelines, LLM fine-tuning, vector databases, AI agents—that's my domain.

I bridge the gap between data engineering rigor and AI innovation. The systems I build handle petabytes reliably and serve millions of queries intelligently.`,

  skills: [
    {
      category: 'GenAI & LLM',
      items: [
        { name: 'LLM Development', level: 95 },
        { name: 'RAG Systems', level: 90 },
        { name: 'Vector Databases', level: 85 },
        { name: 'Prompt Engineering', level: 92 },
        { name: 'AI Agent Orchestration', level: 88 },
      ],
    },
    {
      category: 'Data Engineering',
      items: [
        { name: 'Hadoop / Spark', level: 98 },
        { name: 'Cloud Platforms (AWS/Azure/GCP)', level: 90 },
        { name: 'Data Pipelines', level: 92 },
        { name: 'Enterprise Security', level: 95 },
      ],
    },
    {
      category: 'Infrastructure',
      items: [
        { name: 'AWS', level: 95 },
        { name: 'Docker / Kubernetes', level: 85 },
        { name: 'Terraform / IaC', level: 80 },
        { name: 'CI/CD Pipelines', level: 85 },
      ],
    },
  ],
  
  experience: [
    {
      title: 'Principal GenAI Architect',
      company: 'Enterprise AI Company',
      period: '2023 - Present',
      highlights: [
        'Led design of enterprise RAG system serving 1M+ queries daily',
        'Built VidShield AI platform for video content moderation',
        'Reduced LLM inference costs by 40% through optimization',
        'Architected multi-tenant AI infrastructure on AWS',
      ],
    },
    {
      title: 'Senior Data Platform Engineer',
      company: 'Fortune 500 Company',
      period: '2018 - 2023',
      highlights: [
        'Managed 5PB Hadoop cluster migration to AWS cloud',
        'Achieved 99.95% uptime across 50+ node cluster',
        'Implemented enterprise security (Kerberos, Apache Ranger)',
        'Reduced data processing costs by 35%',
      ],
    },
    {
      title: 'Data Engineer',
      company: 'Tech Company',
      period: '2015 - 2018',
      highlights: [
        'Built ETL pipelines processing 10TB+ daily',
        'Optimized Spark jobs achieving 30% performance gain',
        'Designed real-time streaming architecture with Kafka',
        'Led team of 4 engineers',
      ],
    },
    {
      title: 'Big Data Developer',
      company: 'Financial Services',
      period: '2011 - 2015',
      highlights: [
        'Developed Hive/Pig workflows for financial analytics',
        'Maintained multi-tenant Hadoop cluster (20+ nodes)',
        'Implemented data quality monitoring frameworks',
      ],
    },
  ],
  
  certifications: [
    { name: 'AWS Solutions Architect', provider: 'Amazon Web Services' },
    { name: 'Google Cloud Professional ML Engineer', provider: 'Google Cloud' },
    { name: 'Azure AI Engineer Associate', provider: 'Microsoft' },
    { name: 'Databricks Certified Developer', provider: 'Databricks' },
  ],
  
  featuredProjects: [
    {
      id: 'vidshield',
      title: 'VidShield AI',
      subtitle: 'Enterprise Video Intelligence & Content Moderation Platform',
      category: 'Enterprise AI Platform',
      isPrimary: true,
      problem: 'Enterprises need automated video content moderation at scale. Manual review is slow, expensive, and inconsistent. Legacy rule-based systems miss nuanced violations.',
      solution: 'Built a full-stack platform with Next.js frontend, FastAPI backend, and LangGraph-powered AI agents for intelligent content analysis. Real-time streaming, async video processing, and comprehensive policy management.',
      architecture: `Frontend: Next.js 14 (React 18, TypeScript, TanStack Query, Zustand)
Backend: FastAPI + Python 3.12, Pydantic v2, SQLAlchemy 2.0
AI Layer: OpenAI GPT-4o, LangChain, LangGraph agents
Database: PostgreSQL 16, Redis 7, S3
Infrastructure: AWS ECS Fargate, RDS, ElastiCache, CloudFront
Vector DB: Pinecone for semantic search
Realtime: Socket.IO for live monitoring
Payments: Stripe integration
IaC: Terraform (VPC, ECS, RDS, CloudFront, WAF)`,
      techStack: ['Next.js', 'FastAPI', 'Python', 'LangChain', 'LangGraph', 'AWS ECS', 'PostgreSQL', 'Redis', 'Pinecone', 'Terraform', 'Stripe', 'OpenAI'],
      challenges: [
        'Designed low-latency video processing pipeline with async workers',
        'Implemented multi-tenant architecture with strict data isolation',
        'Built RAG-powered policy search for compliance workflows',
        'Created agentic moderation workflow with human-in-the-loop',
      ],
      impact: [
        '1M+ videos processed monthly',
        '99.95% platform uptime',
        '40% cost reduction vs manual moderation',
        'Sub-5min average content review time',
      ],
      github: 'https://github.com/euron-sudh/AI-Video-Intelligence-Content-Moderation-Platform',
    },
    {
      id: 'rag-search',
      title: 'RAG Document Search',
      subtitle: 'Enterprise Semantic Retrieval & Grounding System',
      category: 'GenAI / RAG',
      isPrimary: false,
      problem: 'Organizations struggle to find relevant information across thousands of documents. Traditional keyword search misses semantic meaning and context.',
      solution: 'Implemented Retrieval-Augmented Generation system with semantic chunking, vector embeddings, and grounded responses with source citations.',
      architecture: `Embedding: OpenAI text-embedding-3-large
Vector Store: ChromaDB / Pinecone
Framework: LangChain, LlamaIndex
Retrieval: Hybrid search (dense + sparse)
Guardrails: Content filtering, citation extraction`,
      techStack: ['Python', 'LangChain', 'OpenAI', 'ChromaDB', 'FastAPI', 'Streamlit'],
      challenges: [
        'Optimized chunking strategy for different document types',
        'Implemented hybrid retrieval for precision + recall',
        'Built citation tracking for answer provenance',
      ],
      impact: [
        '85% reduction in information retrieval time',
        '95% answer accuracy with citations',
        'Handles 10K+ document corpus',
      ],
      github: 'https://github.com/anulsasidharan/RAG-Document-Search',
    },
    {
      id: 'neograph',
      title: 'NeoGraphAI',
      subtitle: 'Knowledge Graph + Generative AI Platform',
      category: 'GenAI / Knowledge Graphs',
      isPrimary: false,
      problem: 'LLMs hallucinate and lack structured knowledge. Pure retrieval systems miss relationships between entities.',
      solution: 'Combined knowledge graphs with generative models for context-aware retrieval and structured reasoning over complex relationships.',
      architecture: `Graph DB: Neo4j
LLM: GPT-4 / Claude
Framework: LangChain, LangGraph
KG Construction: Named Entity Recognition, Relation Extraction
Query: Cypher + Vector similarity hybrid`,
      techStack: ['Python', 'Neo4j', 'LangChain', 'LangGraph', 'OpenAI', 'FastAPI'],
      challenges: [
        'Automated knowledge graph construction from unstructured text',
        'Hybrid query execution combining graph traversal + vector search',
        'Explainable AI through graph path visualization',
      ],
      impact: [
        '60% improvement in complex query accuracy',
        'Graph visualization for AI reasoning transparency',
        'Multi-hop reasoning over 100K+ entities',
      ],
      github: 'https://github.com/anulsasidharan/NeoGraphAI',
    },
  ],
  
  otherProjects: [
    {
      title: 'Nutri-GPT',
      description: 'AI-powered nutrition analysis app using computer vision and LLMs for food identification and calorie estimation.',
      tech: ['Python', 'Streamlit', 'OpenAI API', 'Computer Vision'],
      github: 'https://github.com/anulsasidharan/nutri-gpt',
    },
    {
      title: 'LLM Semantic Recommender',
      description: 'Scalable recommendation engine leveraging semantic embeddings for personalized suggestions.',
      tech: ['Python', 'VectorDB', 'MLOps', 'FastAPI'],
      github: 'https://github.com/anulsasidharan/LLM-Based-Semantic-Recommender',
    },
    {
      title: 'MCP-InsightEngine',
      description: 'Analytics engine for operational data processing, visualization, and DevOps monitoring.',
      tech: ['Python', 'VectorDB', 'MLOps', 'MCP'],
      github: 'https://github.com/anulsasidharan/MCP-InsightEngine',
    },
    {
      title: 'E-commerce Recommender',
      description: 'End-to-end book recommendation system using content-based and collaborative filtering.',
      tech: ['Python', 'Scikit-learn', 'MLOps', 'Streamlit'],
      github: 'https://github.com/anulsasidharan/E-commerce-Recommendation-System',
    },
  ],
  
  blogPosts: [
    {
      title: 'Building RAG Systems at Enterprise Scale',
      excerpt: 'Lessons learned from building production RAG systems that handle millions of queries.',
      category: 'GenAI Architecture',
    },
    {
      title: 'From Hadoop to LLMs: A 13-Year Data Journey',
      excerpt: 'How the data engineering discipline evolved and where AI fits in the modern stack.',
      category: 'Career Insights',
    },
    {
      title: 'Architecting Multi-Tenant AI Platforms',
      excerpt: 'Design patterns for building scalable, secure AI infrastructure for enterprises.',
      category: 'Infrastructure',
    },
  ],
}

export default portfolioData
