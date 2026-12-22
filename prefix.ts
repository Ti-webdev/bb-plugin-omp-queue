export function prefixLength(text: string) {
  return /^[-=]>[ \t]*/.exec(text)?.[0].length ?? 0;
}
