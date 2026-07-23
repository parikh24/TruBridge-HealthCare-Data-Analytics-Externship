# Healthcare Data Analytics Externship Project

This repository contains project deliverables examining how lifestyle behaviors and socioeconomic conditions are associated with diabetes outcomes. The work combines data preparation planning, exploratory and statistical analysis, research communication, and a React dashboard prototype.

## Research Question

> How do BMI, physical activity, smoking, income, education, and healthcare access relate to diabetes prevalence, and how can those relationships inform prevention priorities?

## Repository Contents

| File | Description |
| --- | --- |
| [Data preparation plan](<Externship Data Preperation Plan .docx>) | Proposed cleaning, validation, variable selection, analysis, and limitation checks. |
| [Project 2 document](<Externship Project 2 Doc .docx>) | Intermediate project documentation. |
| [Research report](<Research Report_ Influence of Lifestyle Factors and Socioeconomic Status on Diabetes Outcomes.pdf>) | Detailed methods, statistical results, discussion, and recommendations. |
| [Research report source](diabetes_research_report.docx) | Editable version of the research report. |
| [Final presentation](<Externship TruBridge HealthCare final presentation .pdf>) | Slide presentation of the analysis and recommendations. |
| [Final project](<Extern Final Project.pdf>) | Additional final project deliverable. |
| [Dashboard component](diabetes-dashboard.tsx) | React and TypeScript dashboard prototype built with Recharts, Lucide React, and Tailwind CSS utility classes. |

## Analysis Scope

The project materials describe a processed 2015 CDC BRFSS diabetes indicators dataset with 253,680 adult survey responses. Variables include diabetes status, BMI, physical activity, smoking, income, education, and access-to-care indicators.

The workflow covers:

1. Duplicate, missing-value, data-type, category, and outlier checks.
2. Descriptive statistics and diabetes-status comparisons.
3. Correlation analysis and visual exploration.
4. Chi-square tests for categorical associations.
5. Logistic regression for diabetes-risk estimation.
6. Communication of findings through reports, slides, and an interactive dashboard concept.

## Reported Findings

The following values are reported in the repository's project materials:

| Measure | Reported result |
| --- | ---: |
| No diabetes / prediabetes / diabetes | 85% / 7% / 8% |
| Median BMI: no diabetes / prediabetes / diabetes | 26.0 / 29.0 / 31.5 |
| Physically active: no diabetes / diabetes | 80% / 60% |
| Diabetes prevalence: lowest / highest income group | 12% / 4% |
| Logistic regression ROC AUC | 0.78 |
| BMI coefficient in logistic regression | 0.085 |

The report interprets the BMI coefficient as an approximately 8.9% increase in the odds of diabetes for each one-unit increase in BMI, holding the model's other terms constant.

## Dashboard Prototype

`diabetes-dashboard.tsx` presents six navigable sections:

- Final recommendations
- Dataset overview
- Behavioral risk factors
- Socioeconomic factors
- Access to care
- Risk analysis

The repository includes the component but not a complete React application or package manifest. To use it, add the file to an existing React and TypeScript project with Tailwind CSS configured, then install its component dependencies:

```bash
npm install recharts lucide-react
```

Import and render the component from the application's entry point:

```tsx
import Dashboard from "./diabetes-dashboard";

export default function App() {
  return <Dashboard />;
}
```

## Interpretation and Limitations

- The data is cross-sectional and largely self-reported; results describe associations, not causation.
- The repository does not include the raw dataset or analysis notebook, so the reported statistics cannot currently be recomputed from this repository alone.
- Dashboard values are embedded in the component rather than loaded from a versioned data source.
- Broad survey categories do not capture the full clinical detail of diabetes or the frequency and intensity of lifestyle behaviors.
- Recommendations in the project materials should be treated as analysis-driven proposals, not clinical guidance.

## Data Source

The analysis is based on indicators derived from the 2015 Behavioral Risk Factor Surveillance System. See the official [CDC 2015 BRFSS data and documentation](https://www.cdc.gov/brfss/annual_data/annual_2015.html).

## Tools

Python, pandas, Matplotlib, Seaborn, logistic regression, React, TypeScript, Recharts, Lucide React, and Tailwind CSS.
