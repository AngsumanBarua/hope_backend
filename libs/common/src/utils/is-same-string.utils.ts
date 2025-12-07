export function isSameString(
  firstString: string,
  secondString: string,
): boolean {
  return firstString.trim() === secondString.trim();
}
 
export function isSameString2(string1: string, string2: string): boolean {
  return string1?.trim()?.toLowerCase() === string2?.trim()?.toLowerCase();
}
 