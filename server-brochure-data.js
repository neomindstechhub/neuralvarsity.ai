/**
 * Brochure content per program for email delivery.
 * Used when user requests a brochure via contact form.
 */
export const BROCHURE_PROGRAMS = {
  "data-analytics": {
    title: "Professional Program in Data Analytics with Generative AI",
    duration: "4 Months",
    format: "Fully Live | Cohort-Based | Includes Capstone",
    objective: "To develop structured capabilities in data analysis, visualisation, statistical interpretation, and AI-assisted analytics workflows — enabling learners to translate raw data into actionable business insights.",
    modules: [
      { title: "Module 1: Excel for Analytical Workflows", items: ["Advanced Excel functions", "Power Query", "Data cleaning", "Pivot tables", "Interactive dashboard creation"] },
      { title: "Module 2: SQL for Data Analysis", items: ["Relational databases", "Advanced joins", "Aggregations", "CTEs", "Subqueries", "Window functions"] },
      { title: "Module 3: Data Visualisation & Business Intelligence", items: ["Power BI dashboard design", "DAX fundamentals", "Data modelling", "Report optimisation"] },
      { title: "Module 4: Python for Data Analysis", items: ["NumPy", "Pandas", "Data preprocessing", "Exploratory data analysis (EDA)"] },
      { title: "Module 5: Statistics for Decision-Making", items: ["Descriptive statistics", "Probability distributions", "Hypothesis testing", "Interpretation for business scenarios"] },
      { title: "Module 6: Capstone Project", items: ["End-to-end analytics project integrating SQL, BI tools, Python analysis, and statistical interpretation"] },
    ],
    learningOutcomes: [
      "Clean and structure raw datasets for analysis",
      "Build interactive business dashboards",
      "Perform advanced SQL-based data querying",
      "Conduct exploratory data analysis in Python",
      "Apply statistical reasoning to real-world business problems",
      "Deliver a portfolio-ready analytics capstone",
    ],
    whatYouBuild: [
      "Structured data analysis workflows",
      "Cleaned and transformed business datasets",
      "Interactive business dashboards",
      "Advanced SQL-based data querying",
      "Exploratory data analysis in Python",
      "A portfolio-ready analytics capstone project",
    ],
  },
  "data-science": {
    title: "Professional Program in Data Science with Generative AI",
    duration: "6 Months",
    format: "Fully Live | Cohort-Based | Includes Capstone & Deployment",
    objective: "To build applied competency in machine learning, statistical modelling, natural language processing, and generative AI systems — with an emphasis on end-to-end implementation and deployment.",
    modules: [
      { title: "Module 1: Python & Scientific Computing", items: ["Core Python", "NumPy", "Pandas", "Data manipulation techniques"] },
      { title: "Module 2: Statistics & Probability Foundations", items: ["Inferential statistics", "Probability distributions", "Hypothesis testing", "Statistical modelling"] },
      { title: "Module 3: Machine Learning Systems", items: ["Regression", "Classification", "SVM", "Ensemble methods", "Clustering", "Model evaluation", "Validation techniques"] },
      { title: "Module 4: Natural Language Processing", items: ["Text preprocessing", "Embeddings", "Transformers", "BERT-based implementations"] },
      { title: "Module 5: Generative AI & LLM Applications", items: ["Prompt engineering", "LLM APIs", "RAG", "Vector databases"] },
      { title: "Module 6: Model Deployment", items: ["Streamlit applications", "Git versioning", "Model serving basics", "Cloud hosting"] },
      { title: "Module 7: Capstone Project", items: ["Design, build, and deploy a machine learning or NLP system with full documentation"] },
    ],
    learningOutcomes: [
      "Design and evaluate machine learning models",
      "Implement NLP pipelines using transformer architectures",
      "Build RAG-based generative AI applications",
      "Deploy ML applications to a live environment",
      "Document and version models professionally",
      "Deliver a production-oriented capstone system",
    ],
    whatYouBuild: [
      "Regression and classification models with evaluation",
      "Statistical inference in predictive modelling",
      "NLP pipelines using embeddings and transformers",
      "RAG-based generative AI applications",
      "Deployed ML applications",
      "A production-oriented capstone system",
    ],
  },
  "aiml": {
    title: "Professional Program in Applied AI & Machine Learning (AIML)",
    duration: "6 Months",
    format: "Fully Live | Cohort-Based | Includes Advanced Capstone & Deployment",
    objective: "To develop advanced capability in applied machine learning, generative AI architecture, agent-based systems, and production-ready AI deployment.",
    modules: [
      { title: "Module 1: Foundations in Python & Statistics", items: ["Scientific computing", "Probability", "Statistical modelling"] },
      { title: "Module 2: Advanced Machine Learning", items: ["Supervised and unsupervised learning", "Ensemble techniques", "SVM", "Model tuning", "Interpretability"] },
      { title: "Module 3: Deep Learning & Generative AI", items: ["Transformer architectures", "Hugging Face ecosystem", "Fine-tuning (LoRA, PEFT)", "Instruction tuning"] },
      { title: "Module 4: Retrieval-Augmented Generation Systems", items: ["Vector databases", "Embeddings", "RAG pipelines", "LLM integration"] },
      { title: "Module 5: Agentic AI Systems", items: ["LangChain", "AutoGen", "Multi-agent orchestration", "Workflow design"] },
      { title: "Module 6: Production AI Engineering", items: ["Streamlit deployment", "Git collaboration", "ML system structuring", "Cloud hosting fundamentals"] },
      { title: "Module 7: Enterprise Data & Analytics Integration", items: ["SQL workflows", "BI dashboards", "Structured data engineering support"] },
      { title: "Module 8: Advanced Capstone Project", items: ["Develop and deploy a full AI system integrating ML, LLM, and application layers"] },
    ],
    learningOutcomes: [
      "Build and tune machine learning systems",
      "Implement LLM-powered applications",
      "Design RAG pipelines and agentic workflows",
      "Fine-tune transformer-based models",
      "Deploy scalable AI applications",
      "Deliver a production-ready AI capstone system",
    ],
    whatYouBuild: [
      "Advanced machine learning pipelines",
      "LLM-powered applications",
      "RAG pipelines and agentic workflows",
      "Fine-tuned transformer-based models",
      "Scalable AI applications",
      "A production-ready AI capstone system",
    ],
  },
  "business-analytics": {
    title: "Professional Program in Business Analytics & Decision Systems",
    duration: "4 Months",
    format: "Fully Live | Cohort-Based | Includes Capstone",
    objective: "To develop structured capability in business analytics, forecasting, experimentation, and decision-system design — enabling professionals to convert data into measurable strategic outcomes.",
    modules: [
      { title: "Module 1: Business Problem Framing & KPI Design", items: ["Translating business objectives into measurable analytics questions", "Defining KPIs", "Structuring data-driven decision frameworks"] },
      { title: "Module 2: Data Modelling & Visualisation", items: ["Advanced Excel", "SQL for analysts", "Power BI/Tableau dashboards", "Executive reporting design"] },
      { title: "Module 3: Forecasting & Time-Series Analysis", items: ["Demand forecasting", "Trend decomposition", "ARIMA and exponential smoothing models"] },
      { title: "Module 4: Experimentation & A/B Testing", items: ["Experimental design", "Hypothesis testing", "Performance measurement", "Business interpretation"] },
      { title: "Module 5: Prescriptive Analytics & Optimisation", items: ["Linear programming", "Scenario modelling", "Pricing and inventory optimisation"] },
      { title: "Module 6: Decision System Implementation (Capstone)", items: ["End-to-end analytics and decision-support system integrating forecasting, dashboards, and optimisation"] },
    ],
    learningOutcomes: [
      "Translate business challenges into structured analytics workflows",
      "Build decision-oriented dashboards for stakeholders",
      "Conduct forecasting and scenario analysis",
      "Apply statistical reasoning to experiments",
      "Implement optimisation models for real business constraints",
      "Deliver a portfolio-ready decision system project",
    ],
    whatYouBuild: [
      "Decision-oriented dashboards for stakeholders",
      "Forecasting and scenario analysis",
      "Statistical reasoning for experiments",
      "Optimisation models for real business constraints",
      "A portfolio-ready decision system project",
    ],
  },
  "mlops": {
    title: "Advanced Program in MLOps & Production AI Systems",
    duration: "6 Months",
    format: "Fully Live | Cohort-Based | Includes Production Capstone",
    objective: "To build advanced engineering capability in deploying, monitoring, and maintaining machine learning systems in production environments using industry-standard MLOps practices.",
    modules: [
      { title: "Module 1: Reproducible ML Workflows", items: ["Environment management", "Data versioning", "Experiment tracking", "Structured ML project design"] },
      { title: "Module 2: Model Packaging & Containerization", items: ["Docker fundamentals", "Packaging ML models", "API-based model serving"] },
      { title: "Module 3: CI/CD for Machine Learning", items: ["Automated pipelines for training, testing, deployment", "Git-based workflows"] },
      { title: "Module 4: Orchestration & Workflow Automation", items: ["Airflow/Prefect pipeline scheduling", "Dependency management"] },
      { title: "Module 5: Monitoring & Observability", items: ["Model performance tracking", "Drift detection", "Logging", "Alerting", "System health metrics"] },
      { title: "Module 6: Kubernetes & Scalable Serving", items: ["Container orchestration", "Scaling strategies", "Deployment patterns for AI systems"] },
      { title: "Module 7: Governance & Security in ML Systems", items: ["Access control", "Compliance awareness", "Reproducibility", "Audit workflows"] },
      { title: "Module 8: Production AI Capstone", items: ["Fully automated ML pipeline with CI/CD", "Containerised deployment", "Monitoring dashboard"] },
    ],
    learningOutcomes: [
      "Build reproducible ML training pipelines",
      "Containerize and deploy machine learning models",
      "Implement CI/CD workflows for AI systems",
      "Monitor model drift and system health",
      "Orchestrate scalable ML services using Kubernetes",
      "Deliver a production-ready AI infrastructure project",
    ],
    whatYouBuild: [
      "Reproducible ML training pipelines",
      "Containerised and deployed ML models",
      "CI/CD workflows for AI systems",
      "Monitoring for model drift and system health",
      "Scalable ML services using Kubernetes",
      "A production-ready AI infrastructure project",
    ],
  },
  "cloud-devops": {
    title: "Advanced Program in Cloud Infrastructure & DevOps Engineering",
    duration: "6 Months",
    format: "Fully Live | Cohort-Based | Includes Infrastructure Capstone",
    objective: "To develop structured expertise in designing, deploying, and managing scalable cloud infrastructure and DevOps workflows for modern applications and AI workloads.",
    modules: [
      { title: "Module 1: Cloud Architecture Foundations", items: ["Core services (compute, networking, storage)", "VPC design", "Security fundamentals"] },
      { title: "Module 2: Infrastructure as Code (IaC)", items: ["Terraform fundamentals", "Modular infrastructure design", "State management"] },
      { title: "Module 3: Containerization & Kubernetes", items: ["Docker deep dive", "Kubernetes architecture", "Services", "Deployments", "Helm"] },
      { title: "Module 4: CI/CD & Release Engineering", items: ["Automated build-test-deploy pipelines", "Artefact management", "Deployment strategies"] },
      { title: "Module 5: Observability & Reliability Engineering", items: ["Prometheus/Grafana", "Logging systems", "SLO/SLI design"] },
      { title: "Module 6: Security & Compliance Practices", items: ["IAM design", "Secrets management", "Vulnerability scanning", "Governance awareness"] },
      { title: "Module 7: Cost Optimisation & Resilience", items: ["Scaling strategies", "Disaster recovery patterns", "Performance optimisation"] },
      { title: "Module 8: Infrastructure Capstone", items: ["Production-grade cloud environment with IaC", "CI/CD pipeline", "Container orchestration", "Monitoring integration"] },
    ],
    learningOutcomes: [
      "Architect secure cloud environments",
      "Implement infrastructure using code",
      "Design CI/CD pipelines for modern applications",
      "Deploy and manage containerised systems",
      "Apply observability and reliability engineering practices",
      "Deliver a documented, production-ready infrastructure project",
    ],
    whatYouBuild: [
      "Secure cloud environments",
      "Infrastructure as code",
      "CI/CD pipelines for modern applications",
      "Containerised systems",
      "Observability and reliability practices",
      "A documented, production-ready infrastructure project",
    ],
  },
};

function buildBrochureHtml(prog) {
  const modsHtml = prog.modules
    .map(
      (m) => `
      <div style="margin-bottom: 16px;">
        <h4 style="margin: 0 0 8px; color: #1e293b; font-size: 15px; font-weight: 600;">${m.title}</h4>
        <ul style="margin: 0; padding-left: 20px; color: #475569; font-size: 14px; line-height: 1.6;">
          ${m.items.map((i) => `<li>${i}</li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");

  const outcomesHtml = prog.learningOutcomes.map((o) => `<li style="margin-bottom: 6px;">${o}</li>`).join("");

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0; padding:0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#f8fafc;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 600px; background:#fff; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden;">
          <tr>
            <td style="padding: 32px 24px; background: linear-gradient(135deg, #0c1222 0%, #1e3a5f 50%, #1e1b4b 100%); text-align: center;">
              <h1 style="margin:0; color:#fff; font-size: 22px; font-weight: 700;">NeuralVarsity</h1>
              <p style="margin: 6px 0 0; color:#94a3b8; font-size: 13px;">Program Brochure</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px 24px;">
              <h2 style="margin:0 0 12px; color: #1e293b; font-size: 20px; font-weight: 600;">${prog.title}</h2>
              <p style="margin:0 0 20px; color:#64748b; font-size: 14px;">${prog.duration} | ${prog.format}</p>
              
              <h3 style="margin:0 0 10px; color:#1e293b; font-size: 16px; font-weight: 600;">Program Objective</h3>
              <p style="margin:0 0 24px; color:#475569; line-height: 1.7; font-size: 14px;">${prog.objective}</p>
              
              <h3 style="margin:0 0 10px; color:#1e293b; font-size: 16px; font-weight: 600;">Program Modules</h3>
              ${modsHtml}
              
              <h3 style="margin:0 0 10px; color:#1e293b; font-size: 16px; font-weight: 600;">Learning Outcomes</h3>
              <ul style="margin:0 0 24px; padding-left: 20px; color:#475569; font-size: 14px; line-height: 1.6;">
                ${outcomesHtml}
              </ul>
              
              <h3 style="margin:0 0 10px; color:#1e293b; font-size: 16px; font-weight: 600;">What You Build</h3>
              <ul style="margin:0 0 24px; padding-left: 20px; color:#475569; font-size: 14px; line-height: 1.6;">
                ${prog.whatYouBuild.map((w) => `<li style="margin-bottom: 6px;">${w}</li>`).join("")}
              </ul>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px; background: #f1f5f9; border-top: 1px solid #e2e8f0; text-align: center;">
              <p style="margin:0 0 12px; color:#64748b; font-size: 14px;">Ready to apply?</p>
              <a href="https://neuralvarsity.ai/admissions" style="display:inline-block; padding: 12px 24px; background: linear-gradient(135deg, #0c1222, #1e3a5f); color:#fff !important; text-decoration:none; font-weight: 600; border-radius: 8px; font-size: 15px;">Apply Now</a>
              <p style="margin: 16px 0 0; color:#64748b; font-size: 12px;">Questions? Email <a href="mailto:admissions@neuralvarsity.ai" style="color:#3b82f6;">admissions@neuralvarsity.ai</a> or call +91-7997771107</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 16px 24px; background: #1e293b; color: #94a3b8; text-align: center; font-size: 12px;">
              neuralvarsity.ai &middot; 500+ Students Trained &middot; 85% Placement Rate
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export function getBrochureHtml(programSlug) {
  const prog = BROCHURE_PROGRAMS[programSlug];
  if (!prog) return null;
  return buildBrochureHtml(prog);
}
