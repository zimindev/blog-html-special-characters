# HTML Special Characters: Entities, Quotes and Emoji ©️

![HTML Special Characters: Entities, Quotes and Emoji](cover.png)

> Why < and & must be escaped, useful HTML entities, non-breaking spaces, dashes and what charset utf-8 really does.

📖 Read on the blog: [blog.zimin.dev/html-special-characters-and-entities](https://blog.zimin.dev/html-special-characters-and-entities/)

▶️ Live demo: [zimindev.github.io/blog-html-special-characters](https://zimindev.github.io/blog-html-special-characters/)

Hi, friends! You want to show a tag in an article, but the browser "eats" it. Or strange symbols appear instead of letters. Both problems are about special characters.

## Characters that must be escaped

The browser reads `<` as the beginning of a tag and `&` as the beginning of an entity. So in text we write them like this:

```html
&lt;    <!-- < -->
&gt;    <!-- > -->
&amp;   <!-- & -->
&quot;  <!-- " inside an attribute in double quotes -->
```

```html
<p>The tag <code>&lt;strong&gt;</code> means importance.</p>
<p>Tom &amp; Jerry</p>
<input type="text" value="A &quot;quoted&quot; word" aria-label="Example">
```

## Encoding: the first line of the head

```html
<head>
  <meta charset="utf-8">
</head>
```

UTF-8 contains practically all alphabets, symbols and emoji. With it you can type ©, € or 🚀 directly, without codes. The tag must be within the first 1024 bytes of the document, and the file itself must be saved in UTF-8.

## Useful entities

```html
<ul class="codes">
  <li>&copy; <code>&amp;copy;</code></li>
  <li>&reg; <code>&amp;reg;</code></li>
  <li>&trade; <code>&amp;trade;</code></li>
  <li>&euro; <code>&amp;euro;</code></li>
  <li>&rarr; <code>&amp;rarr;</code></li>
  <li>&times; <code>&amp;times;</code></li>
  <li>&deg; <code>&amp;deg;</code></li>
  <li>&hellip; <code>&amp;hellip;</code></li>
</ul>
```

## Invisible but important

`&nbsp;` is a non-breaking space: it keeps two words on one line. `&shy;` is a soft hyphen: it shows where a long word may be divided.

```html
<p class="narrow">The parcel weighs 25&nbsp;kg and costs 100&nbsp;USD.</p>
<p class="narrow">Inter&shy;nationali&shy;sation</p>
```

Do not make indents from a row of `&nbsp;`. Spacing is a job for CSS.

## Safety

Escaping is not only about beauty. If you print text from a visitor without it, someone may insert a script into your page. This attack is called XSS.

```javascript
const comment = '<img src=x onerror=alert(1)>';

// dangerous: the string becomes HTML
box.innerHTML = comment;

// safe: the string stays text
box.textContent = comment;
```

In PHP use `htmlspecialchars()`, and in WordPress `esc_html()` and `esc_attr()`.

Read more: [HTML guides on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML).

## Code examples

The demo is in `index.html` and `style.css`. All snippets from the article as separate files:

- [01-characters-that-must-be-escaped.html](examples/01-characters-that-must-be-escaped.html)
- [02-characters-that-must-be-escaped.html](examples/02-characters-that-must-be-escaped.html)
- [03-encoding-the-first-line-of-the-head.html](examples/03-encoding-the-first-line-of-the-head.html)
- [04-useful-entities.html](examples/04-useful-entities.html)
- [05-invisible-but-important.html](examples/05-invisible-but-important.html)
- [06-safety.js](examples/06-safety.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
