export function isValidS3BucketName(name) {
  return /^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(name) && !name.includes('..') && !/^\d+\.\d+\.\d+\.\d+$/.test(name);
}

export function validateIamPolicyJson(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    const hasVersion = parsed.Version === '2012-10-17';
    const statements = Array.isArray(parsed.Statement) ? parsed.Statement : [parsed.Statement];
    const hasStatement = statements.some(Boolean);
    return {
      ok: hasVersion && hasStatement,
      message: hasVersion && hasStatement ? 'Politica valida.' : 'La politica requiere Version 2012-10-17 y al menos un Statement.'
    };
  } catch {
    return { ok: false, message: 'JSON invalido. Revisa llaves, comillas y comas.' };
  }
}

export function validateDockerfile(text) {
  const lines = text.toUpperCase();
  const checks = [
    { id: 'FROM', ok: lines.includes('FROM ') },
    { id: 'WORKDIR', ok: lines.includes('WORKDIR ') },
    { id: 'COPY', ok: lines.includes('COPY ') },
    { id: 'EXPOSE', ok: lines.includes('EXPOSE ') },
    { id: 'CMD', ok: lines.includes('CMD ') || lines.includes('ENTRYPOINT ') }
  ];
  return {
    checks,
    ok: checks.every((c) => c.ok)
  };
}

export function normalize(text) {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function scoreQuiz(questions, answers) {
  const correct = questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);
  return {
    correct,
    total: questions.length,
    percent: Math.round((correct / questions.length) * 100)
  };
}
