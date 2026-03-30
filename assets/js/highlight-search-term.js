/**
 * This file is a modified version of:
 * https://github.com/marmelab/highlight-search-term/blob/main/src/index.js
 * - Return non-matching elements even when CSS Custom Highlights are unsupported.
 * - Match across inline elements, line breaks and nonbreaking spaces.
 *
 * highlight-search-term is published under MIT License.
 *
 * MIT License
 *
 * Copyright (c) 2024 marmelab
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

/**
 * Highlight search term in the selected elements
 *
 * @example
 * import { highlightSearchTerm } from "highlight-search-term";
 * const search = document.getElementById("search");
 * search.addEventListener("input", () => {
 *   highlightSearchTerm({ search: search.value, selector: ".content" });
 * });
 */
const highlightSearchTerm = ({ search, selector, customHighlightName = "search" }) => {
  if (!selector) {
    throw new Error("The selector argument is required");
  }

  const highlights = globalThis.CSS?.highlights;
  highlights?.delete(customHighlightName);
  if (!search.trim()) return [];

  // Search the whole entry so inline markup (e.g. <sup>8</sup>B) doesn't split a match.
  // Match whitespace flexibly without changing the original offsets used for highlighting.
  const literal = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(literal.replace(/\s+/g, "\\s+"), "giu");
  const nonMatchingElements = [];
  const ranges = [];

  document.querySelectorAll(selector).forEach((element) => {
    const text = element.textContent;
    if (text.search(pattern) === -1) {
      nonMatchingElements.push(element);
    } else if (highlights) {
      ranges.push(...getRanges(element, text.matchAll(pattern)));
    }
  });

  if (ranges.length) highlights.set(customHighlightName, new Highlight(...ranges));
  return nonMatchingElements;
};

// The matches are ordered. Walk the text nodes once to map each endpoint to the DOM.
const getRanges = (element, matches) => {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  let offset = 0;
  const advanceTo = (index) => {
    while (offset + node.length <= index) {
      offset += node.length;
      node = walker.nextNode();
    }
  };

  const ranges = [];
  for (const match of matches) {
    const end = match.index + match[0].length;
    const range = new Range();
    advanceTo(match.index);
    range.setStart(node, match.index - offset);
    advanceTo(end - 1);
    range.setEnd(node, end - offset);
    ranges.push(range);
  }
  return ranges;
};

export { highlightSearchTerm };
