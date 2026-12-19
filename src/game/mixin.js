// Copy class methods onto Target.prototype as if they were written in its class body. A name defined twice is a
// mistake (the later copy would silently win), so it throws.
export function mixin(Target, ...sources) {
  for (const M of sources) for (const k of Object.getOwnPropertyNames(M.prototype)) {
    if (k === 'constructor') continue;
    if (Object.hasOwn(Target.prototype, k)) throw new Error(`mixin: ${Target.name}.${k} is defined twice`);
    Object.defineProperty(Target.prototype, k, Object.getOwnPropertyDescriptor(M.prototype, k));
  }
}
