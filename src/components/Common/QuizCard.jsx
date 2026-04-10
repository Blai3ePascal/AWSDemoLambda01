import { useMemo, useState } from 'react';
import { scoreQuiz } from '../../utils/validators';

export default function QuizCard({ quiz, savedResult, draft, onSave, onDraftSave }) {
  const [answers, setAnswers] = useState(() => savedResult?.answers || draft?.answers || {});
  const [result, setResult] = useState(null);

  const canSubmit = useMemo(() => Object.keys(answers).length === quiz.questions.length, [answers, quiz.questions.length]);

  const submit = () => {
    const stats = scoreQuiz(quiz.questions, answers);
    const passed = stats.percent >= quiz.passPercent;
    const fullResult = { ...stats, passed, answers, at: new Date().toISOString() };
    setResult(fullResult);
    onDraftSave?.(null);
    onSave(fullResult);
  };

  const updateAnswer = (questionId, optionIndex) => {
    setAnswers((prev) => {
      const next = { ...prev, [questionId]: optionIndex };
      onDraftSave?.({ answers: next, updatedAt: new Date().toISOString() });
      return next;
    });
  };

  return (
    <section className="panel learning-shell fade-up">
      <div className="learning-banner">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <div className="badge">Knowledge Check</div>
            <h2 style={{ marginTop: 8 }}>Evaluación de consolidación</h2>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {quiz.difficulty ? <span className="pill">{quiz.difficulty}</span> : null}
            <span className="pill">Mínimo {quiz.passPercent}%</span>
          </div>
        </div>
        {quiz.focus ? <p>{quiz.focus}</p> : null}
      </div>
      <div style={{ padding: 16 }}>
      {(quiz.focus || quiz.coachNote || quiz.reviewTopics?.length) && (
        <div className="learning-grid" style={{ marginBottom: 12 }}>
          <div className="insight-card warm">
          {quiz.focus ? <p><strong>Foco:</strong> {quiz.focus}</p> : null}
          {quiz.coachNote ? <p><strong>Consejo:</strong> {quiz.coachNote}</p> : null}
          {quiz.reviewTopics?.length ? (
            <>
              <strong>Repasa antes de responder</strong>
              <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                {quiz.reviewTopics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            </>
          ) : null}
          </div>
        </div>
      )}
      {(quiz.scenario || quiz.decisionLens || quiz.appliedPrompts?.length) && (
        <div className="learning-grid" style={{ marginBottom: 12 }}>
          {quiz.scenario ? (
            <div className="insight-card">
              <div className="section-caption">Escenario aplicado</div>
              <strong>Contexto para responder con criterio</strong>
              <p style={{ color: 'var(--text-soft)', marginBottom: 0, marginTop: 8 }}>{quiz.scenario}</p>
            </div>
          ) : null}
          {(quiz.decisionLens || quiz.appliedPrompts?.length) ? (
            <div className="insight-card success">
              <div className="section-caption">Lente de decisión</div>
              {quiz.decisionLens ? <p><strong>Cómo pensar este quiz:</strong> {quiz.decisionLens}</p> : null}
              {quiz.appliedPrompts?.length ? (
                <>
                  <strong>Preguntas de transferencia</strong>
                  <ul className="meta-list" style={{ marginTop: 8, marginBottom: 0 }}>
                    {quiz.appliedPrompts.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                </>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
      <div className="stack stagger">
        {quiz.questions.map((question, idx) => (
          <div className="card quiz-question-card" key={question.id}>
            <strong>{idx + 1}. {question.prompt}</strong>
            <div className="stack" style={{ marginTop: 10 }}>
              {question.options.map((op, opIdx) => (
                <label key={op} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <input
                    type="radio"
                    name={question.id}
                    checked={answers[question.id] === opIdx}
                    onChange={() => updateAnswer(question.id, opIdx)}
                  />
                  <span>{op}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 14, alignItems: 'center' }}>
        <button className="btn primary" onClick={submit} disabled={!canSubmit}>Enviar quiz</button>
        {(result || savedResult) && (
          <span style={{ color: 'var(--text-soft)', fontWeight: 600 }}>{(result || savedResult).passed ? 'Aprobado' : 'No aprobado'} - {(result || savedResult).percent}%</span>
        )}
      </div>
      {(result || savedResult) && (
        <div className="card" style={{ marginTop: 12 }}>
          {(result || savedResult).passed
            ? 'Buen trabajo. Continúa al siguiente módulo.'
            : 'Repasa conceptos clave y vuelve a intentarlo para consolidar.'}
        </div>
      )}
      {(result || savedResult) && quiz.appliedPrompts?.length ? (
        <div className="card" style={{ marginTop: 12 }}>
          <strong>Comprensión aplicada</strong>
          <p style={{ color: 'var(--text-soft)', marginTop: 8 }}>Si de verdad has consolidado el módulo, deberías poder responder también esto sin mirar apuntes:</p>
          <ul className="meta-list" style={{ marginBottom: 0 }}>
            {quiz.appliedPrompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
          </ul>
        </div>
      ) : null}
      {(result || savedResult) && (
        <div className="quiz-feedback-grid" style={{ marginTop: 12 }}>
          {quiz.questions.map((question, idx) => {
            const chosen = answers[question.id] ?? savedResult?.answers?.[question.id];
            const sourceResult = result || savedResult;
            const effectiveAnswer = chosen ?? null;
            const correct = effectiveAnswer === question.correct;
            return (
              <div className={`insight-card ${correct ? 'success' : 'warm'}`} key={`${question.id}-feedback`}>
                <strong>{idx + 1}. {correct ? 'Correcta' : 'Revisa esta respuesta'}</strong>
                <p style={{ color: 'var(--text-soft)', marginBottom: 0 }}>{question.explanation}</p>
                {sourceResult && effectiveAnswer !== null ? (
                  <small style={{ color: 'var(--text-dim)' }}>Tu respuesta: {question.options[effectiveAnswer]}</small>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
      </div>
    </section>
  );
}
