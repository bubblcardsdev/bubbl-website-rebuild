import { sceneStyle } from "../../lib/animations";
/** A scroll-tracked scene. ScrollEngine keeps --progress, --exit, data-phase and data-visible in sync. */
export function Scene({
  className,
  id,
  tone,
  scroll,
  phases,
  visible = false,
  style = sceneStyle,
  children,
}) {
  return (
    <section
      className={`pp-scene pp-scene-${tone} ${className}`}
      id={id}
      data-scroll={scroll}
      data-phases={phases}
      data-phase="0"
      data-visible={String(visible)}
      style={style}
    >
      {children}
    </section>
  );
}
