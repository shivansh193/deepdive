import { NextRequest, NextResponse } from 'next/server';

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
  const { previousWord, newWord } = await req.json();

  if (!previousWord || !newWord) {
    return NextResponse.json({ error: 'Missing words' }, { status: 400 });
  }

  if (!isRealWord(newWord)) {
    return NextResponse.json({ score: 0, explanation: `"${newWord}" doesn't appear to be a real word.`, valid: false });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(fallbackJudge(previousWord, newWord));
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
      return NextResponse.json(fallbackJudge(previousWord, newWord));
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      console.error('Gemini empty response:', JSON.stringify(data).slice(0, 200));
      return NextResponse.json(fallbackJudge(previousWord, newWord));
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
      return NextResponse.json(fallbackJudge(previousWord, newWord));
    }
  } catch (e) {
    console.error('Gemini fetch error:', e);
    return NextResponse.json(fallbackJudge(previousWord, newWord));
  }
}

function fallbackJudge(prev: string, next: string): { score: number; explanation: string; valid: boolean } {
  const p = prev.toLowerCase();
  const n = next.toLowerCase();

  if (p === n) {
    return { score: 0, explanation: "Can't use the same word!", valid: false };
  }

  if (p.includes(n) || n.includes(p)) {
    return { score: 2, explanation: `"${next}" is directly derived from "${prev}".`, valid: true };
  }

  const domains: Record<string, string[]> = {
    tech: ['computer', 'silicon', 'code', 'software', 'hardware', 'internet', 'data', 'algorithm', 'binary', 'chip', 'processor', 'digital', 'program', 'network', 'server', 'cloud', 'ai', 'robot', 'machine', 'electric', 'circuit', 'transistor', 'byte', 'pixel'],
    nature: ['ocean', 'forest', 'river', 'mountain', 'tree', 'flower', 'animal', 'bird', 'fish', 'sky', 'rain', 'sun', 'moon', 'star', 'earth', 'wind', 'cloud', 'sand', 'rock', 'wave', 'coral', 'glacier', 'volcano', 'cave', 'seed', 'root', 'geyser', 'yellowstone', 'hot spring', 'lava', 'magma', 'tectonic', 'erosion', 'fossil', 'mineral', 'crystal', 'permafrost', 'tundra', 'savanna', 'delta', 'canyon', 'plateau', 'mushroom', 'lichen', 'pollen', 'mangrove', 'estuary'],
    science: ['gravity', 'atom', 'molecule', 'energy', 'force', 'mass', 'light', 'heat', 'sound', 'wave', 'quantum', 'physics', 'chemistry', 'biology', 'evolution', 'dna', 'cell', 'element', 'carbon', 'oxygen', 'hydrogen', 'magnetism', 'electron'],
    art: ['music', 'painting', 'sculpture', 'dance', 'theater', 'poetry', 'color', 'canvas', 'brush', 'rhythm', 'melody', 'harmony', 'composition', 'design', 'architecture', 'photography', 'film', 'ink', 'pigment', 'origami'],
    food: ['cooking', 'spice', 'recipe', 'kitchen', 'bread', 'tea', 'coffee', 'sugar', 'salt', 'fermentation', 'honey', 'grain', 'harvest', 'feast', 'flavor', 'herb'],
    history: ['ancient', 'empire', 'war', 'civilization', 'king', 'queen', 'castle', 'sword', 'silk', 'trade', 'map', 'compass', 'exploration', 'colony', 'revolution', 'fossil'],
    material: ['glass', 'steel', 'wood', 'stone', 'marble', 'diamond', 'crystal', 'metal', 'gold', 'silver', 'copper', 'iron', 'bronze', 'ceramic', 'textile', 'bamboo', 'sandstone'],
  };

  const pDomains = new Set<string>();
  const nDomains = new Set<string>();

  for (const [domain, words] of Object.entries(domains)) {
    if (words.some(w => p.includes(w) || w.includes(p))) pDomains.add(domain);
    if (words.some(w => n.includes(w) || w.includes(n))) nDomains.add(domain);
  }

  const shared = Array.from(pDomains).filter(d => nDomains.has(d));

  if (shared.length > 0) {
    const score = shared.length > 1 ? 3 : 5;
    return { score, explanation: `Both "${prev}" and "${next}" relate to ${shared.join(' and ')}.`, valid: true };
  }

  if (pDomains.size > 0 && nDomains.size > 0) {
    return { score: 7, explanation: `"${next}" connects to "${prev}" across different knowledge domains — a creative leap.`, valid: true };
  }

  if (pDomains.size === 0 && nDomains.size === 0) {
    return { score: 0, explanation: `No clear connection between "${prev}" and "${next}".`, valid: false };
  }

  return { score: 0, explanation: `"${next}" doesn't have a strong enough connection to "${prev}".`, valid: false };
}
