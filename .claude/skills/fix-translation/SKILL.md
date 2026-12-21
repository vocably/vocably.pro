---
name: fix-translation
description: Fix a word's generated data or its translation in the Vocably language data repos (../vocably-languages/{languageCode}). Use whenever the user asks to fix, correct or change a word, definition, example, transcript, gender, plural, frequency, related words or translation for a particular language, e.g. "fix the German word Bus", "the ru translation of de maklerbüro is wrong", "frequency of spinne should be 7".
---

# Fix a translation

The words and translations served by Vocably live in one git repo per language, at
`/Users/dima/Documents/vocably-languages/{languageCode}` (e.g. `de`, `en-gb`, `pt-pt`, `zh-tw`).
Each language folder is its own repository (`git@github.com:vocably/{languageCode}.git`);
the parent `vocably-languages` folder is not a repo.

## Layout

The language code is always lower case (`zh-tw`, not `zh-TW`). The headword folder is the
source lower-cased, with `/` replaced by `-` (same as `getAnalyseCacheFileName` and
`getUnitOfSpeechTranslationFileName` in `packages/analyze`). Folders may contain spaces
(`der hund`) and articles, so a word can exist under more than one folder (`hund`, `der hund`).

- `units-of-speech/{headword}/{partOfSpeech}.json` — the word itself, one JSON object on a
  single line, no trailing newline. Fields include `transcript`, `exists`, `definitions`,
  `examples`, `lemma`, `lemmaPos`, `synonyms` (shown to users as "Related words"), `number`,
  `pluralForm`, `gender`, `tense`, `pastTenses`, `presentTenses`, `isIrregular`, `source`,
  `frequency`. Definitions and examples are in the word's own language.
- `translations/{headword}/{partOfSpeech}/{targetLanguage}.txt` — translations of that unit of
  speech into the target language, one per line, no trailing newline. (A few files are a JSON
  array instead; keep whichever format the file already uses.)

## Steps

1. **Identify** the source language code, the word, and what is wrong. If the user names a
   translation ("the Russian translation"), the target language is the `.txt` file name. If the
   language or word is ambiguous, ask.

2. **Find the files.** The folders hold tens of thousands of entries, so never `ls` them whole:

   ```bash
   cd /Users/dima/Documents/vocably-languages/{lang}
   ls "units-of-speech/{headword}" "translations/{headword}"/*
   ```

   If it isn't there, search by name (`ls units-of-speech | grep -i -- '{word}'`) to catch
   article forms, spaces, capitalisation or diacritics. Fix every part of speech and every
   folder variant the problem applies to, and tell the user which files exist.

3. **Read** each relevant file before changing it.

4. **Fix** with the smallest change that corrects the problem:
   - Keep the JSON on one line with the same key order and no trailing newline. Edit with the
     Edit tool, or rewrite with a script that preserves this (e.g. Node:
     `fs.writeFileSync(f, JSON.stringify(obj))`). Verify it still parses.
   - For `.txt` translations keep one translation per line and no trailing newline
     (`printf '%s\n%s' 'a' 'b' > file`).
   - Use your own knowledge of the language to make the content correct and natural; if the
     user dictates the fix, apply it as given. When something else in the same entry is
     clearly wrong too, mention it and ask before changing it.

5. **Commit** in that language's repo, only the changed files. Avoid bare `git status` (it
   enumerates ~100k files and is slow); scope it to paths:

   ```bash
   cd /Users/dima/Documents/vocably-languages/{lang}
   git status --short -- "units-of-speech/{headword}" "translations/{headword}"
   git add -- <changed files>
   git commit -m "fix: {headword} translation"
   ```

   Message style follows the repo history: `fix: maklerbüro translation`, `fix: bus frequency`,
   `fix: spinne definitions`. Commit directly to the current branch (`main`). Do not push
   unless the user asks.

6. **Report** the file(s) changed, a short before/after, and the commit hash.
