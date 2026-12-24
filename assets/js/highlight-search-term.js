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
const highlightSearchTerm=({search:e,selector:t,customHighlightName:r="search"})=>{if(!t)throw new Error("The selector argument is required");const n=globalThis.CSS?.highlights;if(n?.delete(r),!e.trim())return[];const h=e.trim().replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),s=new RegExp(h.replace(/\s+/g,"\\s+"),"giu"),o=[],g=[];return document.querySelectorAll(t).forEach(e=>{const t=e.textContent;-1===t.search(s)?o.push(e):n&&g.push(...getRanges(e,t.matchAll(s)))}),g.length&&n.set(r,new Highlight(...g)),o},getRanges=(e,t)=>{const r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n=r.nextNode(),h=0;const s=e=>{for(;h+n.length<=e;)h+=n.length,n=r.nextNode()},o=[];for(const e of t){const t=e.index+e[0].length,r=new Range;s(e.index),r.setStart(n,e.index-h),s(t-1),r.setEnd(n,t-h),o.push(r)}return o};export{highlightSearchTerm};