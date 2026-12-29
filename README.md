# The site of Agora

https://rhodless.github.io/agora-site/ shows [Agora](https://github.com/Rhodless/agora) with a real recorded debate, in English and in French.

`source/build.ts` holds the words and the page. After a change:

```sh
bun source/build.ts
```

It writes `index.html` and `fr.html`. GitHub Pages serves what is on `main`.
