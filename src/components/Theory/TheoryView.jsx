import { buildTheory } from '../../utils/courseHelpers';
import { buildObjectivesPanel, buildActivityPanel, buildModuleScriptForSection, buildModuleSectionContext } from '../../utils/pedagogyEnhancements';

const terms = [
  'CPU', 'RAM', 'Disco', 'Internet', 'Servidor', 'Nube', 'API', 'SDK', 'CLI',
  'Bucket', 'IAM', 'DynamoDB', 'API Gateway', 'Lambda', 'Docker', 'Cache',
  'CloudFront', 'SQS', 'SNS', 'Cognito', 'STS', 'Step Functions', 'CI/CD'
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default function TheoryView({ section, sectionId, groupTitle, onOpenGlossary }) {
  const theory = buildTheory(section.title, groupTitle, sectionId);
  const moduleScript = buildModuleScriptForSection(sectionId);
  const moduleContext = buildModuleSectionContext(sectionId, section.title);
  const objectives = buildObjectivesPanel(sectionId);
  const activity = buildActivityPanel(sectionId);
  const theoryWithEnhancements = [moduleScript, moduleContext, objectives, activity, theory].filter(Boolean).join('');

  const enriched = terms.reduce((acc, term) => {
    const rg = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'g');
    return acc.replace(rg, `<button class="pill" data-glossary="${term}">${term}</button>`);
  }, theoryWithEnhancements);

  return (
    <article
      className="panel theory fade-up"
      style={{ padding: 18 }}
      onClick={(e) => {
        const term = e.target?.dataset?.glossary;
        if (term) onOpenGlossary(term);
      }}
      dangerouslySetInnerHTML={{ __html: enriched }}
    />
  );
}
