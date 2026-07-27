/*
  Single shared Reserve button — used by the reserve card and the sticky sub-nav so
  the gradient + pill shape live in ONE place (DRY). Pass a `size` variant; add any
  layout classes (e.g. `w-full`) via `className`.
    - size="lg" → reserve card (full-width when the caller adds w-full)
    - size="sm" → compact sub-nav pill
  The pink→magenta gradient is spec-backed (design-spec.md "reserve gradient"); the
  fully-rounded pill matches the reference. Static per Behavior spec (Reserve no-op).
*/
const SIZES = {
  lg: 'rounded-full py-3.5 text-[16px]',
  sm: 'rounded-full px-5 py-2.5 text-[14px]',
}

export default function ReserveButton({ size = 'lg', className = '', children = 'Reserve', ...rest }) {
  return (
    <button
      type="button"
      className={`cursor-pointer font-semibold text-white ${SIZES[size]} ${className}`}
      style={{ backgroundImage: 'linear-gradient(to right, #e61e4d 0%, #e31c5f 50%, #d70466 100%)' }}
      {...rest}
    >
      {children}
    </button>
  )
}
