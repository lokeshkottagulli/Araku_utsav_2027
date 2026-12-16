export default function SectionTitle({ eyebrow, title, text, light = false }) {
  return <div className="max-w-2xl">
    <p className={`section-kicker ${light ? "text-[#e5b65e]" : "text-[#a66d28]"}`}>{eyebrow}</p>
    <h2 className={`mt-4 font-display text-4xl font-bold leading-tight md:text-5xl ${light ? "text-white" : "text-[#173522]"}`}>{title}</h2>
    {text && <p className={`mt-4 max-w-xl text-sm leading-7 ${light ? "text-white/60" : "text-[#68766b]"}`}>{text}</p>}
  </div>;
}