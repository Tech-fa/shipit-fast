/**
 * Finds text files with CRLF line endings in the output of `git ls-files --eol -z`.
 * Each entry looks like `i/lf    w/crlf  attr/text=auto eol=lf\tREADME.md`: the line endings
 * git stores, those in the working folder, the attributes, a tab and the path.
 *
 * @param {string} output
 * @returns {string[]} the paths of the files that must be fixed
 */
export function filesWithCrlf(output) {
  return output
    .split("\0")
    .filter((entry) => /^i\/(crlf|mixed)|^\S*\s+w\/(crlf|mixed)/.test(entry))
    .map((entry) => entry.slice(entry.indexOf("\t") + 1));
}
