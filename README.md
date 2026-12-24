# ScriptLab

ScriptLab is a classroom playground for JavaScript, DOM selectors, ES2026 and jQuery. Five JavaScript chapters and four jQuery chapters group 64 working examples. You can jump directly to the example for any of the 22 JavaScript slides or 18 jQuery slides. Twelve comparisons show two approaches side by side.

## Start

1. Extract this ZIP and open **index.html** in a recent desktop browser.
2. In **JavaScript**, press **Play with sound** for the 16-second College Quiz story. In **jQuery**, press **Play story** to meet Alex. His story is silent. Both have English and Hinglish captions, pause and a timeline. Choose **Try it now** to go straight to the example.
3. Select the Slide button near the chapter names to jump to a demonstration. You can also search by method, example name or slide.
4. Use **Play** to step through a method or click individual parts.
5. The HTML, CSS and JavaScript tabs already contain a working example. Edit one tab, then press **Run**. Try the buttons inside Output. **Reset** restores all three starter files.

For the group, send **ScriptLab_Offline.html** on its own. It includes both tracks, the local library, graphics and fonts. Save it and open it in a browser. Some phone file preview apps disable scripts. A GitHub Pages link works well on phones.

## Two opening demonstrations

**College Quiz** is a local signup for a one-question classroom quiz. Press Join before choosing a name to see the prompt. Select Kabir in the tree or the preview. The second entry has index 1. Choose Red, click Join, then click Play quiz and answer the question. Use Back to registration to change teams. Selecting a name and matching it with code are separate actions. A check shows your choice and a gold outline marks a code match.

**Meet Alex** introduces jQuery. Press Show / Hide Details twice. The Flow view follows the click from the button to the paragraph and its toggle action. Click a step to locate the button, target the paragraph or trigger the click. The JavaScript tab contains the working code.

## Present together

**Present** gives code more space. The top bar switches chapters. Examples, Topics and Features list related lessons in one place. In a lesson, click outside the editor, then use the left and right arrow keys for slides. Shift with an arrow moves by lab. Escape leaves presenter mode.

Use **Compare** to put two independent examples side by side. Choose a topic from the list and press **Run both**. Click both output buttons when the example uses an event. The panels stack on small screens.

**Slide 06** in JavaScript breaks down getElementById. **Slide 08** shows a live collection and a snapshot after Dev joins. **Slide 05** compares the light and shadow trees. **Slide 14** finishes the Join interaction. The seven ES2026 feature labs follow the overview on slide 15.

**Slide 12** in jQuery compares zero-based filters with CSS child positions. **Slide 15** builds Alex’s card. **Slide 16** includes effects, text, HTML and a local JSON request. **Slide 18** lets a new student join and respond to clicks.

## Student files

* The JavaScript editor starts with the teaching example. In quiz examples, select **Show full code** to inspect the included registration controls. The copy icon copies all the code visible in the active tab. **Copy all** includes a complete, standalone HTML page. The save icon downloads that page. Use the browser’s developer console to see logs in a downloaded example.
* The examples directory has separate index.html, style.css and app.js files per lab. Each jQuery example uses the shared library in examples/vendor. Keep this directory structure intact. The asynchronous example wraps its top-level await for local execution.
* Student_Practicals.md contains the starter snippets, expected results and suggested edits. The slide menu in ScriptLab connects each slide to a demo.
* Run uses the current text. Leaving a lesson or reloading the page discards local edits. Save a copy before navigating.
* The Tree tab follows the running quiz. The separate selector tester below the editor uses a copy of the starter markup. It shows the elements matched by a selector. It stays independent of edits in the code pane. The jQuery tree also understands jQuery extensions.

## GitHub Pages

1. Create a repository of your own. Upload the extracted website contents so index.html is at the publishing root. Keep the js, assets and licenses folders together. Include the examples folder for students.
2. In the repository, open Settings, then Pages. Choose Deploy from a branch, your default branch and the root folder. Save.
3. Open the Pages URL reported by GitHub after deployment. Open a lesson and copy its full URL to share that lesson. Hash routes work in project subdirectories.
4. For a plain site you can leave the standalone HTML and the practicals guide out of the deployment. The website uses no server code, database, build step, external fonts or remote library.

## Support and limits

* Browser support for ES2026 differs. If a method is missing, the playground labels a separate fallback illustration. Choose **Show original** for the native syntax. A fallback illustrates the example, and is not a full polyfill. The separate practice files use the original APIs.
* The jQuery presentation uses a 3.7.1 CDN link. The labs bundle the full local 3.6.1 browser build for offline access and to demonstrate legacy filters. Downloaded whole examples include this library where needed.
* The preview runs with script permission in a sandboxed iframe without same-origin access. Its content policy limits network requests. The jQuery AJAX lesson uses a Blob created locally. JavaScript errors appear in the lab console. Browsers silently repair some HTML and ignore some invalid CSS.
* The preview is for trusted classroom exercises. Never paste unknown code, passwords or private information. Infinite loops can hang a browser tab. A downloaded HTML example runs as a normal page, outside the teaching frame.
* Only the light or dark theme preference is stored locally. No sign-in or analytics are used.

## References and credits

Each lab contains a documentation link. See the [ECMAScript 2026 specification](https://tc39.es/ecma262/2026/), [completed TC39 proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md), [MDN DOM guide](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model), [React render and commit](https://react.dev/learn/render-and-commit) and [jQuery API](https://api.jquery.com/). Font and library notices are included under licenses.

