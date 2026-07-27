/*
  Shared button for header + hero controls (globe, hamburger, Share, Save, and
  "Become a host"). The hover treatment is defined ONCE here so it stays consistent:
  pointer cursor, a background highlight on hover, a 150ms transition (spec Motion
  "Icon buttons hover", 0.15-0.2s), and a subtle active press-scale (spec 0.96-0.985).

  Shape + rest-background come from `className` per use:
    - circular icon buttons (globe/hamburger) rest at grey100
    - text buttons (Share/Save/Become a host) rest transparent
  All of them share the hover:bg-grey200 highlight below.

  a11y-agent owns aria-labels on the icon-only instances.
*/
export default function IconButton({ as: Comp = 'button', className = '', children, ...rest }) {
  return (
    <Comp
      className={`inline-flex cursor-pointer items-center justify-center transition duration-150 hover:bg-grey200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
      {...rest}
    >
      {children}
    </Comp>
  )
}
