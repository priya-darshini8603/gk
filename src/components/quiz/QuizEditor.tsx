import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  CATEGORIES,
  DIFFICULTIES,
  LANGUAGES,
  OPTION_KEYS,
  PRESETS,
  VOICE_STYLES,
  type AudioSettings,
  type Category,
  type CharacterId,
  type Difficulty,
  type Language,
  type OptionKey,
  type ImageOption,
  type Orientation,
  type OutroId,
  type Quiz,
  type QuizTypeId,
  type VoiceStyle,
  OUTROS,
} from "@/lib/quiz/types";
import type { Issue } from "@/lib/quiz/validation";
import type { BackgroundId } from "@/lib/quiz/backgrounds";
import { getImagePhotoAspect } from "@/lib/quiz/imageMode";
import { BackgroundPicker } from "./BackgroundPicker";
import { CharacterSelector } from "./CharacterSelector";
import { QuizTypeSelector } from "./QuizTypeSelector";
import { AlertTriangle, Check, CircleAlert, Music4, Sparkles, Trash2, Upload } from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";

interface Props {
  quiz: Quiz;
  onChange: (q: Quiz) => void;
  audio: AudioSettings;
  onAudioChange: (a: AudioSettings) => void;
  issues: Issue[];
  /** Used to show image crops in the same shape as the video. */
  orientation?: Orientation;
}

const IMAGE_BADGE: Record<OptionKey, string> = {
  A: "bg-[#f0528a]",
  B: "bg-[#0fb996]",
  C: "bg-[#f59e0b]",
  D: "bg-[#4f7cf7]",
};

const MAX_IMAGE_SIDE = 2048;

/** Read an upload and shrink very large photos: still sharp at 4K, much lighter to animate. */
async function readImage(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
  const image = new Image();
  image.src = dataUrl;
  await image.decode();
  const ratio = MAX_IMAGE_SIDE / Math.max(image.naturalWidth, image.naturalHeight);
  if (!(ratio < 1)) return dataUrl;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.naturalWidth * ratio);
  canvas.height = Math.round(image.naturalHeight * ratio);
  const ctx = canvas.getContext("2d");
  if (!ctx) return dataUrl;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  // PNG keeps transparency; JPEG keeps photos small.
  return canvas.toDataURL(file.type === "image/jpeg" ? "image/jpeg" : "image/png", 0.92);
}

const OPTION_TINT: Record<OptionKey, string> = {
  A: "bg-[#ff8fab]",
  B: "bg-[#4dd4ac]",
  C: "bg-[#ffc75f]",
  D: "bg-[#7aa2ff]",
};

export function QuizEditor({ quiz, onChange, audio, onAudioChange, issues, orientation = "landscape" }: Props) {
  // Uploads finish later, so they must merge into the newest quiz, not the one at click time.
  const quizRef = useRef(quiz);
  quizRef.current = quiz;
  const photoAspect = getImagePhotoAspect(orientation);
  const set = <K extends keyof Quiz>(key: K, value: Quiz[K]) => onChange({ ...quiz, [key]: value });
  const setOption = (key: OptionKey, value: string) =>
    onChange({ ...quiz, options: { ...quiz.options, [key]: value } });
  const setImageOption = (key: OptionKey, value: Partial<ImageOption>) => {
    const latest = quizRef.current;
    onChange({
      ...latest,
      imageOptions: {
        ...latest.imageOptions,
        [key]: { ...latest.imageOptions[key], ...value },
      },
    });
  };
  const uploadImage = async (key: OptionKey, file?: File) => {
    if (!file) return;
    try {
      const src = await readImage(file);
      setImageOption(key, { src, scale: 1, x: 0, y: 0 });
    } catch {
      toast.error("That image couldn't be opened. Try a JPG, PNG or WebP file.");
    }
  };

  return (
    <div className="space-y-6">
      <CharacterSelector
        value={quiz.character}
        onChange={(id: CharacterId) => set("character", id)}
      />

      <section className="space-y-3 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]">
        <h2 className="font-display text-lg font-extrabold">Outro</h2>
        <div className="grid gap-2">
          {OUTROS.map((outro) => (
            <button
              key={outro.id}
              type="button"
              onClick={() => set("outro", outro.id as OutroId)}
              className={`rounded-2xl border px-4 py-3 text-left transition ${
                quiz.outro === outro.id
                  ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                  : "border-border bg-background hover:bg-muted"
              }`}
            >
              <span className="block font-bold">{outro.name}</span>
              <span className="text-xs text-muted-foreground">{outro.description}</span>
            </button>
          ))}
        </div>
      </section>

      <QuizTypeSelector
        value={quiz.quizType}
        onChange={(id: QuizTypeId) => set("quizType", id)}
      />

      <section className="rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]">
        <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-extrabold text-foreground">
          <Sparkles className="size-5 text-primary" /> Quick presets
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {PRESETS.map((p) => (
            <Button
              key={p.name}
              variant="preset"
              size="sm"
              onClick={() =>
                onChange({
                  ...p.quiz,
                  language: quiz.language,
                  timer: quiz.timer,
                  background: quiz.background,
                  character: quiz.character,
                  quizType: quiz.quizType,
                })
              }
            >
              <span className="text-base">{p.emoji}</span> {p.name}
            </Button>
          ))}
        </div>
      </section>

      <BackgroundPicker value={quiz.background} onChange={(id: BackgroundId) => set("background", id)} />

      <section className="space-y-4 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]">
        <h2 className="font-display text-lg font-extrabold">Quiz editor</h2>
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-muted p-1">
          {([
            ["text", "Text Options"],
            ["image", "Image Options"],
          ] as const).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => set("answerMode", mode)}
              className={`rounded-xl px-3 py-2 text-sm font-bold transition ${
                quiz.answerMode === mode
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          <Label htmlFor="question">Question</Label>
          <Textarea
            id="question"
            value={quiz.question}
            rows={2}
            placeholder="Enter GK question"
            onChange={(e) => set("question", e.target.value)}
            className="rounded-2xl text-base"
          />
        </div>

        {quiz.answerMode === "text" ? (
          OPTION_KEYS.map((key) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={`opt-${key}`}>Option {key}</Label>
              <div className="flex items-center gap-2">
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-2xl font-display text-lg font-extrabold text-white ${OPTION_TINT[key]}`}
                >
                  {key}
                </span>
                <Input
                  id={`opt-${key}`}
                  value={quiz.options[key]}
                  placeholder={`Answer ${key}`}
                  onChange={(e) => setOption(key, e.target.value)}
                  className="rounded-2xl text-base"
                />
              </div>
            </div>
          ))
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {OPTION_KEYS.map((key) => {
              const option = quiz.imageOptions[key];
              const correct = quiz.correct === key;
              // Same crop maths as the video renderer.
              const position = `${50 - option.x * 1.25}% ${50 - option.y * 1.25}%`;
              return (
                <div
                  key={key}
                  className={`space-y-2 rounded-3xl border-2 bg-background p-2 shadow-sm transition ${
                    correct ? "border-emerald-500 ring-4 ring-emerald-200" : "border-border"
                  }`}
                >
                  <div className="relative">
                    <label
                      className="relative grid cursor-pointer place-items-center overflow-hidden rounded-2xl bg-muted focus-within:ring-2 focus-within:ring-primary"
                      style={{ aspectRatio: photoAspect }}
                    >
                      {option.src ? (
                        <img
                          src={option.src}
                          alt={option.label || `Option ${key}`}
                          className="absolute inset-0 h-full w-full"
                          style={{
                           objectFit: "contain",
                            objectPosition: position,
                            transformOrigin: position,
                            transform: `scale(${option.scale})`,
                          }}
                        />
                      ) : (
                        <span className="flex flex-col items-center gap-1 text-xs font-bold text-muted-foreground">
                          <Upload className="size-5" /> Upload image
                        </span>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        aria-label={`Upload image for option ${key}`}
                        className="absolute inset-0 cursor-pointer opacity-0"
                        onChange={(e) => {
                          void uploadImage(key, e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>
                    <span
                      className={`pointer-events-none absolute left-1.5 top-1.5 grid size-8 place-items-center rounded-full border-2 border-white font-display text-sm font-extrabold text-white shadow ${IMAGE_BADGE[key]}`}
                    >
                      {key}
                    </span>
                    {correct && (
                      <span className="pointer-events-none absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-bold text-white shadow">
                        <Check className="size-3" /> Correct
                      </span>
                    )}
                    {option.src && (
                      <button
                        type="button"
                        aria-label={`Remove image ${key}`}
                        onClick={() => setImageOption(key, { src: "", scale: 1, x: 0, y: 0 })}
                        className="absolute right-1.5 top-1.5 grid size-8 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </div>
                  <Input
                    value={option.label}
                    placeholder="Optional label"
                    aria-label={`Label for option ${key}`}
                    onChange={(e) => setImageOption(key, { label: e.target.value })}
                    className="rounded-xl"
                  />
                  {option.src && (
                    <div className="space-y-1 px-1 text-xs text-muted-foreground">
                      {(
                        [
                          ["Zoom", "scale", 0.5, 2.5, 0.05],
                          ["Left / right", "x", -40, 40, 1],
                          ["Up / down", "y", -40, 40, 1],
                        ] as const
                      ).map(([name, field, min, max, step]) => (
                        <label key={field} className="block">
                          {name === "Zoom" ? `Zoom (${Math.round(option.scale * 100)}%)` : name}
                          <input
                            type="range"
                            min={min}
                            max={max}
                            step={step}
                            value={option[field]}
                            onChange={(e) => setImageOption(key, { [field]: Number(e.target.value) })}
                            className="w-full accent-primary"
                          />
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="space-y-2">
          <Label>Correct answer</Label>
          <div className="grid grid-cols-4 gap-2">
            {OPTION_KEYS.map((key) => (
              <Button
                key={key}
                variant={quiz.correct === key ? "fun" : "outline"}
                className="rounded-2xl font-display text-base"
                onClick={() => set("correct", key)}
              >
                {key}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={quiz.category} onValueChange={(v) => set("category", v as Category)}>
              <SelectTrigger className="rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Difficulty</Label>
            <Select value={quiz.difficulty} onValueChange={(v) => set("difficulty", v as Difficulty)}>
              <SelectTrigger className="rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DIFFICULTIES.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Language</Label>
            <Select value={quiz.language} onValueChange={(v) => set("language", v as Language)}>
              <SelectTrigger className="rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Timer</Label>
            <Select
              value={String(quiz.timer)}
              onValueChange={(v) => set("timer", Number(v) as Quiz["timer"])}
            >
              <SelectTrigger className="rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[3, 5, 7, 10].map((s) => (
                  <SelectItem key={s} value={String(s)}>
                    {s} seconds
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
          <Label htmlFor="expl" className="cursor-pointer">
            Show explanation
          </Label>
          <Switch
            id="expl"
            checked={quiz.showExplanation}
            onCheckedChange={(v) => set("showExplanation", v)}
          />
        </div>
        {quiz.showExplanation && (
          <Textarea
            value={quiz.explanation}
            rows={2}
            placeholder="That's right! Cows say moo!"
            onChange={(e) => set("explanation", e.target.value)}
            className="rounded-2xl"
          />
        )}

        {quiz.answerMode === "text" && (
          <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
            <Label htmlFor="show-board" className="cursor-pointer">
              Show board
            </Label>
            <Switch
              id="show-board"
              checked={quiz.showBoard}
              onCheckedChange={(v) => set("showBoard", v)}
            />
          </div>
        )}
      </section>

      <section className="space-y-4 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]">
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold">
          <Music4 className="size-5 text-primary" /> Audio
        </h2>
        <div className="space-y-2">
          <Label>Narrator voice</Label>
          <Select value={audio.voice} onValueChange={(v) => onAudioChange({ ...audio, voice: v as VoiceStyle })}>
            <SelectTrigger className="rounded-2xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {VOICE_STYLES.map((v) => (
                <SelectItem key={v} value={v}>
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {(
          [
            ["Voice", "voiceVolume"],
            ["Music", "musicVolume"],
            ["Sound effects", "sfxVolume"],
          ] as const
        ).map(([label, key]) => (
          <div key={key} className="space-y-2">
            <div className="flex justify-between text-sm">
              <Label>{label}</Label>
              <span className="text-muted-foreground">{Math.round(audio[key] * 100)}%</span>
            </div>
            <Slider
              value={[audio[key] * 100]}
              max={100}
              step={5}
              onValueChange={([v]) => onAudioChange({ ...audio, [key]: (v ?? 0) / 100 })}
            />
          </div>
        ))}
        <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
          <Label htmlFor="music" className="cursor-pointer">
            Background music
          </Label>
          <Switch
            id="music"
            checked={audio.music}
            onCheckedChange={(v) => onAudioChange({ ...audio, music: v })}
          />
        </div>
      </section>

      {issues.length > 0 && (
        <section className="space-y-2 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]">
          <h2 className="font-display text-lg font-extrabold">Checks</h2>
          {issues.map((i, idx) => (
            <p
              key={idx}
              className={`flex items-start gap-2 rounded-2xl px-3 py-2 text-sm ${
                i.level === "error"
                  ? "bg-destructive/10 text-destructive"
                  : "bg-accent/60 text-accent-foreground"
              }`}
            >
              {i.level === "error" ? (
                <CircleAlert className="mt-0.5 size-4 shrink-0" />
              ) : (
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
              )}
              {i.message}
            </p>
          ))}
        </section>
      )}
    </div>
  );
}