import { Router, type IRouter } from "express";
import { SURAHS } from "../data/surahs.js";
import { RECITATIONS } from "../data/recitations.js";

const router: IRouter = Router();

const ALQURAN_API = "https://api.alquran.cloud/v1";

const RECITATION_EDITIONS: Record<string, string> = {
  hafs: "quran-uthmani",
  warsh: "quran-warsh-hafs",
  qaloon: "quran-tajweed",
  "al-doori-an-abu-amr": "quran-simple",
  "sus-an-abu-amr": "quran-simple-enhanced",
  "ibn-wardan-an-abi-jafar": "quran-simple",
  "ibn-jammaz-an-abi-jafar": "quran-simple",
  "al-bazzi-an-ibn-kathir": "quran-simple",
  "qunbul-an-ibn-kathir": "quran-simple",
  "hisham-an-ibn-amir": "quran-simple",
  "ibn-dhakwan-an-ibn-amir": "quran-simple",
  "al-doori-an-al-kisai": "quran-simple",
  "abul-harith-an-al-kisai": "quran-simple",
  "shuabah-an-asim": "quran-simple",
  "khalaf-al-bazzar": "quran-simple",
  "ishaq-al-warraq": "quran-simple",
  "ruways-an-yaqoob": "quran-simple",
  "rawh-an-yaqoob": "quran-simple",
  "khalaf-an-hamzah": "quran-simple",
  "khallad-an-hamzah": "quran-simple",
};

const TAFSIR_DATA: Record<string, { name: string; arabicName: string }> = {
  "ibn-kathir": { name: "Ibn Kathir", arabicName: "تفسير ابن كثير" },
  "al-tabari": { name: "Al-Tabari", arabicName: "تفسير الطبري" },
  "al-qurtubi": { name: "Al-Qurtubi", arabicName: "تفسير القرطبي" },
};

async function fetchFromAlQuranAPI(path: string): Promise<unknown> {
  const url = `${ALQURAN_API}${path}`;
  const res = await fetch(url, {
    headers: { "Accept": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`AlQuran API error: ${res.status} ${res.statusText}`);
  }
  const data = await res.json() as { code: number; data: unknown };
  if (data.code !== 200) {
    throw new Error(`AlQuran API returned code ${data.code}`);
  }
  return data.data;
}

router.get("/surahs", (_req, res) => {
  const surahs = SURAHS.map((s) => ({
    ...s,
    englishName: s.name,
  }));
  res.json(surahs);
});

router.get("/surahs/:surahNumber", async (req, res) => {
  const surahNumber = parseInt(req.params.surahNumber, 10);
  if (isNaN(surahNumber) || surahNumber < 1 || surahNumber > 114) {
    res.status(400).json({ error: "Invalid surah number" });
    return;
  }

  const recitation = (req.query.recitation as string) || "hafs";
  const edition = RECITATION_EDITIONS[recitation] || "quran-uthmani";

  try {
    const surahMeta = SURAHS.find((s) => s.number === surahNumber);
    if (!surahMeta) {
      res.status(404).json({ error: "Surah not found" });
      return;
    }

    const data = await fetchFromAlQuranAPI(`/surah/${surahNumber}/${edition}`) as {
      ayahs: Array<{ number: number; numberInSurah: number; text: string }>;
    };

    const verses = data.ayahs.map((ayah) => ({
      number: ayah.number,
      numberInSurah: ayah.numberInSurah,
      text: ayah.text,
      surahNumber,
    }));

    res.json({
      number: surahMeta.number,
      name: surahMeta.name,
      englishName: surahMeta.name,
      arabicName: surahMeta.arabicName,
      revelationType: surahMeta.revelationType,
      versesCount: surahMeta.versesCount,
      verses,
      recitation,
    });
  } catch (err) {
    console.error("Error fetching surah:", err);
    res.status(500).json({ error: "Failed to fetch surah data" });
  }
});

router.get("/verse/:surahNumber/:verseNumber/tafsir", async (req, res) => {
  const surahNumber = parseInt(req.params.surahNumber, 10);
  const verseNumber = parseInt(req.params.verseNumber, 10);
  const tafsirId = (req.query.tafsirId as string) || "ibn-kathir";

  if (isNaN(surahNumber) || isNaN(verseNumber)) {
    res.status(400).json({ error: "Invalid parameters" });
    return;
  }

  try {
    const verseData = await fetchFromAlQuranAPI(
      `/ayah/${surahNumber}:${verseNumber}/en.ibn-kathir`
    ) as {
      text: string;
      surah: { number: number; name: string };
      numberInSurah: number;
    };

    const arabicData = await fetchFromAlQuranAPI(
      `/ayah/${surahNumber}:${verseNumber}/quran-uthmani`
    ) as { text: string };

    const tafsirMeta = TAFSIR_DATA[tafsirId] || TAFSIR_DATA["ibn-kathir"];

    res.json({
      surahNumber,
      verseNumber,
      tafsirId,
      tafsirName: tafsirMeta.arabicName,
      text: verseData.text,
      verseText: arabicData.text,
    });
  } catch (err) {
    console.error("Error fetching tafsir:", err);
    res.status(500).json({ error: "Failed to fetch tafsir" });
  }
});

router.get("/recitations", (_req, res) => {
  res.json(RECITATIONS);
});

router.get("/search", async (req, res) => {
  const query = req.query.q as string;
  if (!query || query.trim().length < 2) {
    res.status(400).json({ error: "Query too short" });
    return;
  }

  try {
    const data = await fetchFromAlQuranAPI(
      `/search/${encodeURIComponent(query)}/all/ar.muyassar`
    ) as {
      matches?: Array<{
        surah: { number: number; name: string };
        numberInSurah: number;
        text: string;
      }>;
    };

    if (!data.matches) {
      res.json([]);
      return;
    }

    const results = data.matches.slice(0, 50).map((match) => ({
      surahNumber: match.surah.number,
      surahName: SURAHS.find((s) => s.number === match.surah.number)?.arabicName || match.surah.name,
      verseNumber: match.numberInSurah,
      text: match.text,
    }));

    res.json(results);
  } catch (err) {
    console.error("Error searching:", err);
    res.status(500).json({ error: "Failed to search" });
  }
});

export default router;
