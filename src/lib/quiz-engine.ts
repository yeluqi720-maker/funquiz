export interface QuizScoreResult {
  scores: Record<string, number>;
  topAxes: string[];
  uniqueTopAxis: string | null;
}

export function scoreQuiz(
  axisIds: string[],
  answers: Array<string | null>,
): QuizScoreResult {
  const scores: Record<string, number> = {};
  for (const axis of axisIds) scores[axis] = 0;

  for (const answer of answers) {
    if (answer && answer in scores) scores[answer] += 2;
  }

  const max = Math.max(...Object.values(scores));
  const topAxes = axisIds.filter((axis) => scores[axis] === max);

  return {
    scores,
    topAxes,
    uniqueTopAxis: topAxes.length === 1 ? topAxes[0] : null,
  };
}
