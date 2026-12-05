// Баллы, уровень и значки считаются из того, что пользователь сделал на сайте
export function calcProgress({ history, linkCount, msgCount, reports }) {
  const answered = history.length
  const correct = history.filter((h) => h.correct).length
  const accuracy = answered ? Math.round((correct / answered) * 100) : 0
  const points = correct * 10 + linkCount * 2 + msgCount * 2 + reports.length * 5
  const level = points >= 150 ? 'Эксперт' : points >= 50 ? 'Защитник' : 'Новичок'
  let run = 0
  let streak = 0
  history.forEach((h) => { run = h.correct ? run + 1 : 0; streak = Math.max(streak, run) })
  const badges = [
    ['Первый шаг', 'Дайте первый ответ в тренажёре', answered >= 1],
    ['Охотник за ссылками', 'Проверьте 3 ссылки', linkCount >= 3],
    ['Аналитик', 'Проанализируйте 3 сообщения', msgCount >= 3],
    ['Разведчик', 'Отправьте жалобу на угрозу', reports.length >= 1],
    ['Без промаха', '5 верных ответов подряд', streak >= 5],
  ].map(([title, desc, earned]) => ({ title, desc, earned }))
  return { answered, correct, accuracy, points, level, badges }
}
