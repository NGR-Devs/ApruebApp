import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { generateExam, generateSignsQuiz, gradeExam } from '../src/core/examEngine.js';

const DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const loadBank = (file) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'));

function seededRng(seed = 42) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('examEngine', () => {
  it('generates stratified 30-question official B exam with no duplicates and >=3 traps', () => {
    const bank = loadBank('questions_b.json');
    const exam = generateExam({ questions: bank, licenseType: 'B', mode: 'official', rng: seededRng(1) });
    expect(exam.questions.length).toBe(30);
    expect(exam.blind).toBe(true);
    expect(exam.durationSeconds).toBe(1800);
    expect(new Set(exam.questions.map((q) => q.id)).size).toBe(30);
    expect(exam.questions.filter((q) => q.is_trap).length).toBeGreaterThanOrEqual(3);
  });

  it('generates exact 20-question official C and C+E exams', () => {
    const c = generateExam({ questions: loadBank('questions_c.json'), licenseType: 'C', mode: 'official', rng: seededRng(2) });
    const ce = generateExam({ questions: loadBank('questions_ce.json'), licenseType: 'C+E', mode: 'official', rng: seededRng(3) });
    expect(c.questions.length).toBe(20);
    expect(c.durationSeconds).toBe(1200);
    expect(ce.questions.length).toBe(20);
    expect(ce.durationSeconds).toBe(1200);
  });

  it('generates 100-question official CAP exam with 75 common + 25 specific', () => {
    const exam = generateExam({ questions: loadBank('questions_cap.json'), licenseType: 'CAP', mode: 'official', rng: seededRng(4) });
    expect(exam.questions.length).toBe(100);
    expect(exam.durationSeconds).toBe(7200);
    expect(exam.questions.filter((q) => q.topic === 'cap_mercancias_especifico').length).toBe(25);
  });

  it('grades B exam with <=3 errors as APTO and safe margin at <=2', () => {
    const exam = generateExam({ questions: loadBank('questions_b.json'), licenseType: 'B', mode: 'official', rng: seededRng(5) });
    const answers = {};
    exam.questions.forEach((q, idx) => {
      if (idx < 3) {
        const wrong = q.options.find((o) => o.key !== q.correct_key).key;
        answers[q.id] = wrong;
      } else {
        answers[q.id] = q.correct_key;
      }
    });
    const res = gradeExam({ exam, answers });
    expect(res.errors).toBe(3);
    expect(res.passed).toBe(true);
    expect(res.passedSafeMargin).toBe(false);
  });

  it('grades CAP exam with +1 / -0.5 penalty and 0 for unanswered', () => {
    const exam = generateExam({ questions: loadBank('questions_cap.json'), licenseType: 'CAP', mode: 'official', rng: seededRng(6) });
    const answers = {};
    // 60 correct (+60), 20 wrong (-10), 20 blank (0) => 50.0 exact pass
    exam.questions.forEach((q, idx) => {
      if (idx < 60) answers[q.id] = q.correct_key;
      else if (idx < 80) answers[q.id] = q.options.find((o) => o.key !== q.correct_key).key;
    });
    const res = gradeExam({ exam, answers });
    expect(res.score).toBe(50);
    expect(res.unanswered).toBe(20);
    expect(res.passed).toBe(true);
    expect(res.passedSafeMargin).toBe(false);
  });

  it('generates visual traffic signs quiz with 3 options and SVG image paths', () => {
    const signs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'senales_espana_2025.json'), 'utf8'));
    const quiz = generateSignsQuiz({ signs, count: 10, rng: seededRng(9) });
    expect(quiz.questions.length).toBe(10);
    expect(quiz.mode).toBe('signs');
    expect(quiz.blind).toBe(false);
    expect(quiz.skipGlobalStats).toBe(true);
    for (const q of quiz.questions) {
      expect(q.options.length).toBe(3);
      expect(q.sign_svg).toMatch(/^svg\/.+\.svg$/);
      expect(q.options.some((o) => o.key === q.correct_key)).toBe(true);
    }
  });
});
