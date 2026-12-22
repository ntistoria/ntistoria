-- =========================================================
-- Delete Olympiad Level I, II, III quizzes from Supabase
-- (ON DELETE CASCADE automatically removes associated
--  quiz_questions, quiz_answers, and quiz_attempts rows)
-- =========================================================

DELETE FROM public.quizzes
WHERE id IN (
  '11111111-0001-4000-8000-000000000001',
  '11111111-0002-4000-8000-000000000002',
  '11111111-0003-4000-8000-000000000003'
)
OR title IN (
  'ოლიმპიადა - I დონე',
  'ოლიმპიადა - II დონე',
  'ოლიმპიადა - III დონე'
);

