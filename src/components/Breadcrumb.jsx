export function Breadcrumb({ answers, cursor, onGoTo }) {
  return (
    <div className="flex gap-1.5 justify-center flex-wrap">
      {Array.from({ length: 10 }, (_, i) => (
        <button key={i}
          onClick={() => i <= cursor && onGoTo(i)}
          className={`w-7 h-7 rounded-full text-xs font-bold transition-all
            ${i === cursor
              ? 'bg-violet-500 text-white scale-110 ring-2 ring-violet-300'
              : answers[i]
                ? 'bg-violet-800 text-violet-300 hover:bg-violet-600'
                : 'bg-white/10 text-white/20 cursor-default'}`}>
          {answers[i] ? '✓' : i + 1}
        </button>
      ))}
    </div>
  )
}
