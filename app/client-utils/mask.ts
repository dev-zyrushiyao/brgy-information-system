export default function maskChar(text: string): string {
  const maskChar: string = "*";
  const mask: string = maskChar.repeat(text.length);
  return mask;
}
