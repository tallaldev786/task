import Image from 'next/image';

export type CharacterCardData = {
  id: string;
  name: string;
  image: string;
  status: string;
  gender: string;
  description: string;
};

const statusStyles: Record<string, string> = {
  ALIVE: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  DEAD: 'bg-rose-100 text-rose-800 ring-rose-200',
  UNKNOWN: 'bg-slate-200 text-slate-700 ring-slate-300',
};

const statusLabel: Record<string, string> = {
  ALIVE: 'Alive',
  DEAD: 'Dead',
  UNKNOWN: 'Unknown',
};

const genderLabel: Record<string, string> = {
  MALE: 'Male',
  FEMALE: 'Female',
  UNKNOWN: 'Unknown',
};

export function CharacterCard({ character }: { character: CharacterCardData }) {
  const statusClass =
    statusStyles[character.status] ?? statusStyles.UNKNOWN ?? '';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 ease-out active:scale-[0.99] hover:-translate-y-0.5 hover:shadow-md sm:active:scale-100">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, (min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
            {character.name}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <span
            className={`inline-flex min-h-[26px] items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusClass}`}
          >
            {statusLabel[character.status] ?? character.status}
          </span>
          <span className="inline-flex min-h-[26px] items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200">
            {genderLabel[character.gender] ?? character.gender}
          </span>
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed text-slate-600 sm:line-clamp-2">
          {character.description}
        </p>
      </div>
    </article>
  );
}
