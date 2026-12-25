import { NextRequest, NextResponse } from 'next/server';
import { localJudge } from '@/lib/similarity';
import { lookupConnection, findDailyChallenge } from '@/lib/daily-challenges';

function isRealWord(word: string): boolean {
  const w = word.toLowerCase().trim();
  if (w.length < 2 || w.length > 50) return false;
  if (/[^a-z\s\-']/.test(w)) return false;
  const vowels = (w.match(/[aeiouy]/gi) || []).length;
  const consonants = (w.match(/[bcdfghjklmnpqrstvwxz]/gi) || []).length;
  if (vowels === 0 && w.length > 2) return false;
  if (consonants > 0 && vowels / consonants < 0.1 && w.length > 3) return false;
  const maxRepeat = w.match(/(.)\1{2,}/);
  if (maxRepeat) return false;
  return true;
}

export async function POST(req: NextRequest) {
  const { previousWord, newWord, startWord } = await req.json();

  if (!previousWord || !newWord) {
    return NextResponse.json({ error: 'Missing words' }, { status: 400 });
  }

  if (!isRealWord(newWord)) {
    return NextResponse.json({ score: 0, explanation: `"${newWord}" doesn't appear to be a real word.`, valid: false });
  }

  const curated = lookupConnection(startWord || previousWord, newWord);
  if (curated) {
    return NextResponse.json({ score: curated.score, explanation: curated.explanation, valid: curated.score > 0 });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(localJudge(previousWord, newWord));
  }

  try {
    const systemPrompt = `You are a strict knowledge connection judge for a word chain game. Given two words/concepts, determine if there is a REAL, DEFENSIBLE connection between them.

Score the connection:
- 0: Invalid — no real connection, random word, or the connection is too vague/forced (e.g. "both are things", "both exist in the world")
- 1-3: Direct/obvious (synonym, subcategory, immediate association)
- 4-6: Medium (same domain, clearly related concept, requires some knowledge)
- 7-10: Creative but valid (cross-domain, lateral thinking, requires real knowledge)
- 11-15: Brilliant leap (surprising but defensible, requires deep/unusual knowledge)

Respond ONLY with valid JSON: {"score": <number>, "explanation": "<one sentence explaining the connection or why it's invalid>", "valid": <boolean>}

Be STRICT. Reject words that have no meaningful connection. A valid connection must be specific and articulable — not just "they're both nouns" or "they both relate to life". The player should demonstrate real knowledge. Give score 0 and valid:false for weak/forced connections.`;

    const userPrompt = `Previous word: "${previousWord}"\nNew word: "${newWord}"\n\nJudge the connection.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
          generationConfig: { maxOutputTokens: 200, temperature: 0.3 },
        }),
      }
    );

    if (!response.ok) {
      console.error('Gemini API error:', response.status, response.statusText);
      return NextResponse.json(localJudge(previousWord, newWord));
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      console.error('Gemini empty response:', JSON.stringify(data).slice(0, 200));
      return NextResponse.json(localJudge(previousWord, newWord));
    }

    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('No JSON object found');
      const parsed = JSON.parse(jsonMatch[0]);
      return NextResponse.json({
        score: Math.max(0, Math.min(15, parsed.score || 0)),
        explanation: parsed.explanation || 'Connection judged.',
        valid: parsed.valid !== false,
      });
    } catch {
      console.error('Gemini parse error, raw content:', content.slice(0, 300));
      return NextResponse.json(localJudge(previousWord, newWord));
    }
  } catch (e) {
    console.error('Gemini fetch error:', e);
    return NextResponse.json(localJudge(previousWord, newWord));
  }
}

