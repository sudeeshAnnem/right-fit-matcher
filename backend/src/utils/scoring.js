export function calculateMatch({ gmat, gpa, exp, program }, uni) {
  const gmatWeight = 0.5;
  const gpaWeight = 0.3;
  const expWeight = 0.2;

  const gmatScore = (gmat / uni.avg_gmat) * gmatWeight;
  const gpaScore = (gpa / uni.avg_gpa) * gpaWeight;
  const expScore = Math.min(exp / 10, 1) * expWeight;

  let total = gmatScore + gpaScore + expScore;
  if (uni.program_type !== program) total *= 0.8;

  return Math.round(Math.min(total, 1) * 100);
}
