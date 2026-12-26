/**
 * What the visitor already typed or chose in a server-rendered control before React took over.
 * Read it in the first effect: the page is usable before its script is, and state that starts empty would erase it.
 */
export function earlyValue(id: string): string {
  const control = document.getElementById(id);
  return control instanceof HTMLInputElement || control instanceof HTMLSelectElement ? control.value : "";
}

/** The values of the boxes or the radio button checked early in the group called `name`. */
export function earlyChecked(name: string): string[] {
  return [...document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)].map((input) => input.value).filter(Boolean);
}
