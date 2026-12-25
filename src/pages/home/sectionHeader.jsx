import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const SectionHeader = ({ label, title, description, to, linkText }) => (
  <div className="mb-14 flex items-end justify-between gap-10 max-md:mb-9 max-md:flex-col max-md:items-start max-md:gap-6">
    <div className="max-w-2xl">
      {label && <p className="titleFont mb-4 text-xs uppercase tracking-[0.4em] text-[#9a772b]">{label}</p>}
      <h2 className="titleFont text-[44px] font-bold leading-tight text-[#2f5688] max-md:text-4xl max-sm:text-3xl">{title}</h2>
      {description && <p className="textFont mt-5 text-lg leading-8 text-[#000]/80 max-sm:text-[15px] max-sm:leading-7">{description}</p>}
    </div>
    {to && (
      <Link
        to={to}
        className="titleFont group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0067c8] px-6 py-3.5 text-sm font-semibold text-white duration-300 hover:bg-[#3d6598]"
      >
        {linkText}
        <ArrowRight size={16} className="duration-300 group-hover:translate-x-1" />
      </Link>
    )}
  </div>
)

export default SectionHeader