// Writes ../index.html (English) and ../fr.html (French). Run: bun source/build.ts
// The account that holds the code on GitHub.
const OWNER = 'Rhodless';

// The address of the site, with its last slash. Social networks need it to show og.png.
const SITE = 'https://rhodless.github.io/agora-site/';

const REPO = `https://github.com/${OWNER}/agora`;
const RAW = `${REPO}/raw/main/install.sh`;
const here = import.meta.dir;
const load = (name: string) => Bun.file(`${here}/${name}`).json();

type Lang = 'en' | 'fr';
const debates = { en: await load('debat.en.json'), fr: await load('debat.json') };
const models: Record<string, { name: string; vendor: string }> = await load('modeles.json');
const icons: Record<string, string> = await load('icons.json');

// ---------------------------------------------------------------- words

const words = {
  en: {
    title: 'Agora, rival AI models argue before you decide',
    description: 'An open source app. Claude, GPT, Muse, Gemini and Grok answer your question without seeing each other, object to each other, and give up what does not hold. You decide.',
    skipTo: 'Skip to the content', nav: 'Main', models: 'Models', run: 'Install', questions: 'Before you install', code: 'GitHub', other: 'Français',
    h1: 'Let rival AI models argue before you decide',
    lead: 'An open source app where Claude, GPT, Muse, Gemini and Grok answer without seeing each other, object to each other’s exact words, and give up what does not hold.',
    install: 'Install Agora', read: 'Read the code',
    appLabel: 'Agora, with a recorded debate',
    caption: 'Real debate, held in French, translated into English. The café is invented.', faster: 'Played five times faster.',
    pause: 'Pause', play: 'Play', whole: 'Watch from the start', tryIt: 'Your turn: choose an option, or click a tag to read why.',
    recorded: 'This page only plays recorded answers. To ask your own question, install Agora.',
    quoteTitle: 'An objection starts with a quote',
    quoteText: 'To object, a model has to quote a rival. Agora checks that the words are really in the rival’s answer before it shows them.',
    whoTo: (a: string, b: string) => `${a} to ${b}`, pick: 'Choose an objection',
    gaveTitle: 'They write down what they give up',
    gaveText: 'In the last round, each model says which of its ideas do not hold, and why.',
    whyTitle: 'You see who is not convinced', whyText: 'And why. Choose a model to read its reason.', whyPick: 'Choose a model',
    send: 'Send the result to someone as one web page.', sendLink: 'Open the café page', sendNote: ', translated from French.', newTab: 'new tab',
    modelsTitle: 'Use the plans you already pay for',
    modelsText: ['Agora goes through the tool of each company, signed in as you. The first time, it finds the ones on your machine by itself.', 'A debate needs two models. You can mix plans and API keys.'],
    th: ['Model', 'Your plan goes through'],
    rows: [['anthropic', 'Claude', 'Anthropic', 'Claude Code'], ['openai', 'GPT', 'OpenAI', 'Codex'], ['google', 'Gemini', 'Google', 'Antigravity'], ['meta', 'Muse', 'Meta', 'Muse'], ['xai', 'Grok', 'xAI', 'Grok']],
    keys: 'All of them also work with an API key. So do Mistral, OpenRouter and your own server (Ollama, LM Studio, vLLM), which may not need one.',
    runTitle: 'Run it on your machine or your server',
    runText: ['macOS and Linux. On Windows, through WSL.', 'One program, and one file for your questions. No root access. On your own machine, no account.'],
    steps: [['Install it'], ['Open it in your browser'], ['See which models are ready'], ['Ask from Claude Code', 'Paste this while Agora runs, then ask Claude to put a question to Agora. It is told never to decide for you.']], copy: 'Copy',
    linux: 'On Linux, plans also need bubblewrap. API keys need nothing.',
    faqTitle: 'Before you install',
    faq: [
      ['Is the answer better than asking one good model?', 'We do not promise that. A debate shows you where the models disagree and what each one gave up. They can all be wrong: check before you act.'],
      ['What does a debate cost?', 'Agora is free, the models are not. Three models and three rounds make 10 calls. They count against your plans, or the company bills your key.'],
      ['How long does it take?', 'One to three minutes with three models and three rounds. The café took 2 minutes 19 seconds. You can stop a debate at any time and keep what was said.'],
      ['What leaves my machine?', 'The question, its context and its debates go to each company whose model takes part, with your decision and what you wrote about yourself in the settings. Nothing of your other questions does. If every model runs on your own server, nothing leaves your network. There is no telemetry.'],
      ['Do the models search the web?', 'With every plan, yes. With a key from Anthropic, OpenAI, Google or OpenRouter, yes if the model allows it. Start Agora with --no-web to keep them off it. The tool of Google has no switch for that: it is only told not to search.'],
      ['Can the models open my files?', 'No. They cannot open your files or a terminal. The tools of your plans run in a sandbox that closes your home folder, except for what they need to sign in and start.'],
      ['Can my team use it?', 'Yes. Put it on a server: everyone signs in with an email and a password, and Agora shows who asked and who decided. One link invites the whole team. Everyone sees every question. Your plans are for your own use: for a team, use API keys.'],
    ],
    guides: 'Guides', licence: 'MIT licence', security: 'Security', marks: 'The names and marks say which models can take part. Their companies have no tie to Agora.',
    // The app itself
    app: {
      newQ: 'New question', search: 'Search', none: 'No question matches “{words}”.', all: 'All questions', debating: 'Debating', toDecide: 'To decide', decided: 'Decided', decidedOnes: 'Decided', questions: 'Questions',
      download: 'Download as a web page', conversation: 'Conversation', debate: 'Debate', you: 'You', back: 'Back to the conversation', close: 'Close the debate', replay: 'Watch the debate again', skip: 'Show the whole debate',
      first: 'Round 1, first answers', attack: 'Round 2, objections', last: 'Last round, final answers', progress: 'Round {round} of 3',
      thinking: '{name} is thinking', reading: '{name} is reading the answers', writing: '{name} is writing', answering: '{name} is answering {other}', answered: '{name} has answered',
      concluding: 'Writing the result', giveUp: 'I give up:', objected: 'GPT objected.', follow: 'Follow the debate', exchanges: 'Read the 9 exchanges',
      stop: 'Stop the debate', leave: 'The debate is going on.', stopped: 'Debate stopped', stoppedAt: 'Stopped at round {round} of 3, before the result.', again: 'Run again',
      partly: 'Partial agreement', for: 'For', unsure: 'Not sure', against: 'Against', choose: 'What do you choose?', chooseThis: 'Choose', chosen: 'Your choice',
      own: 'Or decide in your own words', decide: 'Decide', youDecided: 'You decided:', undo: 'Undo', send: 'Send', alone: 'Claude will answer alone, without a debate.',
      check: 'Three things to check before you act', gaveUp: 'They gave up three ideas', disagree: 'They still disagree on two points',
      home: 'What are you trying to decide?', how: 'AI models from rival companies answer, object to each other, and give up their weak ideas. Then you decide.', start: 'Start the debate',
      list: 'Claude, GPT and Muse', ask: '“{x}”',
    },
  },
  fr: {
    title: 'Agora, des IA rivales débattent avant que vous décidiez',
    description: 'Une application open source. Claude, GPT, Muse, Gemini et Grok répondent à votre question sans se voir, se font des objections et abandonnent ce qui ne tient pas. Vous décidez.',
    skipTo: 'Aller au contenu', nav: 'Principale', models: 'Modèles', run: 'Installer', questions: 'Avant d’installer', code: 'GitHub', other: 'English',
    h1: 'Faites débattre des IA rivales avant de décider',
    lead: 'Une application open source où Claude, GPT, Muse, Gemini et Grok répondent sans se voir, contestent les mots exacts des autres et abandonnent ce qui ne tient pas.',
    install: 'Installer Agora', read: 'Lire le code',
    appLabel: 'Agora, avec un débat enregistré',
    caption: 'Vrai débat, café inventé.', faster: 'Joué cinq fois plus vite.',
    pause: 'Pause', play: 'Lecture', whole: 'Voir depuis le début', tryIt: 'À vous : choisissez une option, ou cliquez sur une étiquette pour lire la raison.',
    recorded: 'Cette page ne joue que des réponses enregistrées. Pour poser votre question, installez Agora.',
    quoteTitle: 'Une objection commence par une citation',
    quoteText: 'Pour contester, un modèle doit citer un rival. Agora vérifie que ces mots sont bien dans la réponse du rival avant de les montrer.',
    whoTo: (a: string, b: string) => `${a} à ${b}`, pick: 'Choisir une objection',
    gaveTitle: 'Ils écrivent ce qu’ils abandonnent',
    gaveText: 'Au dernier tour, chaque modèle dit quelles idées ne tiennent pas, et pourquoi.',
    whyTitle: 'Vous voyez qui n’est pas convaincu', whyText: 'Et pourquoi. Choisissez un modèle pour lire sa raison.', whyPick: 'Choisir un modèle',
    send: 'Envoyez le résultat à quelqu’un en une seule page web.', sendLink: 'Ouvrir la page du café', sendNote: '.', newTab: 'nouvel onglet',
    modelsTitle: 'Servez-vous des abonnements que vous payez déjà',
    modelsText: ['Agora passe par l’outil de chaque entreprise, connecté à votre compte. La première fois, il trouve seul ceux de votre machine.', 'Il faut deux modèles pour un débat. Vous pouvez mélanger abonnements et clés d’API.'],
    th: ['Modèle', 'Votre abonnement passe par'],
    rows: [['anthropic', 'Claude', 'Anthropic', 'Claude Code'], ['openai', 'GPT', 'OpenAI', 'Codex'], ['google', 'Gemini', 'Google', 'Antigravity'], ['meta', 'Muse', 'Meta', 'Muse'], ['xai', 'Grok', 'xAI', 'Grok']],
    keys: 'Tous marchent aussi avec une clé d’API. De même pour Mistral, OpenRouter et votre propre serveur (Ollama, LM Studio, vLLM), qui peut s’en passer.',
    runTitle: 'Installez-le sur votre machine ou votre serveur',
    runText: ['macOS et Linux. Sous Windows, avec WSL.', 'Un seul programme, et un seul fichier pour vos questions. Sans droits administrateur. Sur votre machine, sans compte.'],
    steps: [['L’installer'], ['L’ouvrir dans votre navigateur'], ['Voir quels modèles sont prêts'], ['Demander depuis Claude Code', 'Collez ceci pendant qu’Agora tourne, puis demandez à Claude de poser une question à Agora. Il a pour consigne de ne jamais décider pour vous.']], copy: 'Copier',
    linux: 'Sous Linux, les abonnements demandent aussi bubblewrap. Les clés d’API ne demandent rien.',
    faqTitle: 'Avant d’installer',
    faq: [
      ['La réponse est-elle meilleure que celle d’un seul bon modèle ?', 'Nous ne le promettons pas. Un débat vous montre où les modèles divergent et ce que chacun a abandonné. Ils peuvent tous se tromper : vérifiez avant d’agir.'],
      ['Combien coûte un débat ?', 'Agora est gratuit, les modèles ne le sont pas. Trois modèles et trois tours font 10 appels. Ils comptent dans vos abonnements, ou l’entreprise les facture sur votre clé.'],
      ['Combien de temps faut-il ?', 'Une à trois minutes avec trois modèles et trois tours. Le café a pris 2 minutes 19 secondes. Vous pouvez arrêter un débat à tout moment et garder ce qui a été dit.'],
      ['Qu’est-ce qui sort de ma machine ?', 'La question, son contexte et ses débats vont à chaque entreprise dont le modèle participe, avec votre décision et ce que vous avez écrit sur vous dans les réglages. Rien de vos autres questions. Si tous les modèles tournent sur votre serveur, rien ne sort de votre réseau. Il n’y a pas de télémétrie.'],
      ['Les modèles cherchent-ils sur le web ?', 'Avec tous les abonnements, oui. Avec une clé d’Anthropic, d’OpenAI, de Google ou d’OpenRouter, oui si le modèle le permet. Lancez Agora avec --no-web pour les en empêcher. L’outil de Google n’a pas de réglage pour cela : on lui demande seulement de ne pas chercher.'],
      ['Les modèles peuvent-ils ouvrir mes fichiers ?', 'Non. Ils ne peuvent ouvrir ni vos fichiers ni un terminal. Les outils de vos abonnements tournent dans un bac à sable qui ferme votre dossier personnel, sauf ce qu’il leur faut pour se connecter et démarrer.'],
      ['Mon équipe peut-elle s’en servir ?', 'Oui. Installez-le sur un serveur : chacun se connecte avec un e-mail et un mot de passe, et Agora montre qui a demandé et qui a décidé. Un seul lien invite toute l’équipe. Tout le monde voit toutes les questions. Vos abonnements sont pour votre usage : pour une équipe, prenez des clés d’API.'],
    ],
    guides: 'Guides', licence: 'Licence MIT', security: 'Sécurité', marks: 'Les noms et les logos disent quels modèles peuvent participer. Ces entreprises n’ont aucun lien avec Agora.',
    app: {
      newQ: 'Nouvelle question', search: 'Rechercher', none: 'Aucune question ne correspond à « {words} ».', all: 'Toutes les questions', debating: 'En débat', toDecide: 'À décider', decided: 'Décidé', decidedOnes: 'Décidées', questions: 'Questions',
      download: 'Télécharger en page web', conversation: 'Conversation', debate: 'Débat', you: 'Vous', back: 'Revenir à la conversation', close: 'Fermer le débat', replay: 'Revoir le débat', skip: 'Afficher tout le débat',
      first: 'Tour 1, premières réponses', attack: 'Tour 2, objections', last: 'Dernier tour, réponses finales', progress: 'Tour {round} sur 3',
      thinking: '{name} réfléchit', reading: '{name} lit les réponses', writing: '{name} écrit', answering: '{name} répond à {other}', answered: '{name} a répondu',
      concluding: 'Rédaction du résultat', giveUp: 'J’abandonne :', objected: 'Objection de GPT.', follow: 'Suivre les échanges', exchanges: 'Voir les 9 échanges',
      stop: 'Arrêter le débat', leave: 'Le débat est en cours.', stopped: 'Débat arrêté', stoppedAt: 'Arrêté au tour {round} sur 3, avant le résultat.', again: 'Relancer',
      partly: 'Accord partiel', for: 'Pour', unsure: 'Hésite', against: 'Contre', choose: 'Que choisissez-vous ?', chooseThis: 'Choisir', chosen: 'Votre choix',
      own: 'Ou décidez avec vos propres mots', decide: 'Décider', youDecided: 'Vous avez décidé :', undo: 'Annuler', send: 'Envoyer', alone: 'Claude répondra seul, sans débat.',
      check: 'Trois choses à vérifier avant d’agir', gaveUp: 'Ils ont abandonné trois idées', disagree: 'Ils restent en désaccord sur deux points',
      home: 'Que cherchez-vous à décider ?', how: 'Des modèles d’IA d’entreprises rivales répondent, se font des objections et abandonnent leurs idées les plus faibles. Ensuite, vous décidez.', start: 'Lancer le débat',
      list: 'Claude, GPT et Muse', ask: '« {x} »',
    },
  },
};

// ---------------------------------------------------------------- small parts

function page(lang: Lang) {
  const w = words[lang], a = w.app, q = debates[lang], other: Lang = lang === 'en' ? 'fr' : 'en';
  const [main, after] = q.debates;
  const file = (l: Lang) => (l === 'en' ? 'index.html' : 'fr.html');

  /** Letters only: apostrophes as the app shows them, and the French spaces that must not break. */
  const s = (text: string) => {
    let out = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/(?<=\p{L})'(?=\p{L})/gu, '’');
    // Muse left out some apostrophes ("à l avance"). On this page they would read as our own typos.
    if (lang === 'fr') out = out.replace(/(?<![\p{L}’])([ldjcnsmt]|qu) (?=[aeiouyhàâéèêîôû])/giu, '$1’').replace(/ (?=[:;!?»€%])/g, '\u00a0').replace(/« /g, '«\u00a0');
    return out;
  };
  const icon = (name: string, size = 18) => `<svg width="${size}" height="${size}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const mark = (vendor: string, size: number) => `<img src="agents/${vendor}.svg" alt="" width="${size}" height="${size}">`;
  const face = (vendor: string) => `<span class="face">${mark(vendor, 22)}</span>`;
  const you = `<span class="face you">${icon('you', 20)}</span>`;
  const who = (id: string) => models[id];
  const time = (ms: number) => new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' });
  const at = (ms: number) => Math.round((ms - q.createdAt) / 100) / 10;
  const dots = '<i class="dots" aria-hidden="true"><i></i><i></i><i></i></i>';
  const trio = `<span class="trio" role="img" aria-label="${a.list}">${main.agentIds.map((id: string) => `<span>${mark(who(id).vendor, 12)}</span>`).join('')}</span>`;
  const by = (name: string, ms?: number) => `<p class="by"><b>${name}</b>${ms ? `<time>${time(ms)}</time>` : ''}</p>`;
  const quoted = (x: string) => s(a.ask.replace('{x}', x));
  const paragraphs = (text: string) => text.split('\n\n').map((p) => `<p>${s(p)}</p>`).join('');
  const dropped = (list: any[], name?: string) => list.map((d) => `<li>${name ? `<b>${name}</b> ` : ''}<s>${s(d.what)}</s> ${s(d.because)}${d.movedBy ? ` ${s(a.objected)}` : ''}</li>`).join('');

  const turn = (t: any, plain = false, body?: string) => {
    const m = who(t.agentId);
    const aim = t.against && who(t.against.agentId).name;
    const claim = t.claim ?? t.against?.why;
    return `<article class="msg" aria-label="${m.name}"${plain ? '' : ` data-turn data-name="${m.name}" data-round="${t.round}" data-from="${at(t.createdAt)}" data-end="${at(t.endedAt)}"${aim ? ` data-aim="${aim}"` : ''}`}>${face(m.vendor)}<div>${by(m.name, t.endedAt)}
${plain ? '' : `<p class="wait">${s((t.round === 1 ? a.thinking : a.reading).replace('{name}', m.name))}${dots}</p>`}<div class="said">${aim ? `<p class="aim"><span class="at">@${aim}</span> ${quoted(t.against.quote)}</p>` : ''}${claim ? `<p class="claim">${s(claim)}</p>` : ''}<div class="text">${body ?? paragraphs(t.text)}</div>${t.dropped?.length ? `<div class="gave"><p>${s(a.giveUp)}</p><ul>${dropped(t.dropped)}</ul></div>` : ''}</div></div></article>`;
  };

  const tint = { for: 'green', unsure: 'yellow', against: 'red' } as Record<string, string>;
  const tag = (x: any, attrs: string, el = 'button') => `<${el} class="stand ${tint[x.stand]}" ${attrs}><span>${mark(who(x.agentId).vendor, 11)}</span><span class="sr">${who(x.agentId).name}</span>${a[x.stand as 'for']}</${el}>`;
  const result = main.result;
  const option = (o: any, i: number) => `<li data-option><p class="claim">${s(o.title)}</p><p class="detail">${s(o.detail)}</p><div class="foot"><div class="stands">${o.stands
    .map((x: any, j: number) => `${tag(x, `type="button" popovertarget="why-${i}-${j}"`)}<div class="why" id="why-${i}-${j}" popover><b>${who(x.agentId).name}</b><p>${s(x.reason)}</p></div>`).join('')}</div><button type="button" class="btn small js" data-choose>${a.chooseThis}</button><span class="chosen">${icon('done', 16)}${a.chosen}</span></div></li>`;
  const fold = (title: string, body: string, open = false) => `<details${open ? ' open' : ''}><summary>${icon('caret', 12)}${s(title)}</summary><div class="prose">${body}</div></details>`;
  const gaveUp = `<ul>${result.changed.map((c: any) => dropped(c.dropped, who(c.agentId).name)).join('')}</ul>`;

  // ---------------------------------------------------------------- the app

  const rounds = [a.first, a.attack, a.last].map((title, i) => `<section data-from="${at(main.turns.find((t: any) => t.round === i + 1).createdAt)}"><h4 class="round">${s(title)}</h4>${main.turns.filter((t: any) => t.round === i + 1).map((t: any) => turn(t)).join('')}</section>`).join('');

  const app = `<div class="app" id="app" role="region" aria-label="${s(w.appLabel)}" data-view="debate" data-phase="ready" data-asked="done" data-decided data-pane data-end="${at(main.endedAt)}" data-words="${JSON.stringify({ thinking: a.thinking, reading: a.reading, writing: a.writing, answering: a.answering, answered: a.answered, progress: a.progress, stoppedAt: a.stoppedAt, none: a.none, pause: w.pause, play: w.play }).replace(/"/g, '&quot;')}">
<div class="side" role="group" aria-label="${s(a.all)}">
<button type="button" class="brand" data-go="home"><img src="logo.svg" alt="" width="20" height="20">Agora</button>
<button type="button" class="row js" data-go="home" data-here="home">${icon('new')}${s(a.newQ)}</button>
<label class="row js">${icon('search')}<input type="search" id="find" aria-label="${a.search}" placeholder="${a.search}" autocomplete="off"></label>
<p class="group"><span class="if-open">${s(a.toDecide)}</span><span class="if-decided">${s(a.decidedOnes)}</span></p>
<button type="button" class="row" data-go="debate" data-here="debate" id="item"><i class="dot"></i><span class="cut">${s(q.title)}</span></button>
<p class="none" id="none" role="status"></p>
</div>
<div class="body">
<div class="home" data-screen="home"><div class="bar"><b>${s(a.newQ)}</b></div><div class="home-in"><h3>${s(a.home)}</h3><p>${s(a.how)}</p>
<div class="box"><p class="ask">${s(q.title)}</p><p class="context">${s(q.context)}</p><div class="box-foot"><div class="chips">${main.agentIds.map((id: string) => `<span class="chip">${mark(who(id).vendor, 15)}${who(id).name}</span>`).join('')}</div><button type="button" class="btn blue" data-play>${s(a.start)}</button></div></div>
<p class="recorded">${s(w.recorded)}</p></div></div>
<div class="talk" data-screen="debate">
<div class="bar"><span class="crumb">${a.questions}<i>/</i></span><b class="cut">${s(q.title)}</b><span class="tag blue if-live">${s(a.debating)}</span><span class="tag yellow if-open">${s(a.toDecide)}</span><span class="tag green if-decided">${s(a.decided)}</span>
<a class="tool" href="${lang === 'en' ? 'cafe.html' : 'cafe.fr.html'}" download aria-label="${s(a.download)}" title="${s(a.download)}">${icon('download')}</a></div>
<div class="panes">
<section class="chat" aria-label="${a.conversation}">
<div class="scroll" id="chat" tabindex="0">
<article class="msg" aria-label="${a.you}">${you}<div>${by(a.you, q.createdAt)}<p class="claim">${s(q.title)}</p><p>${s(q.context)}</p></div></article>
<article class="msg" aria-label="${s(a.debate)}"><span class="face dark">${icon('debate', 22)}</span><div>${by(s(a.debate), q.createdAt)}
<div class="card live"><div class="card-top">${trio}<b id="round"></b><b class="if-writing">${s(a.concluding)}${dots}</b><span id="clock"></span></div><div class="steps" aria-hidden="true"><i><i></i></i><i><i></i></i><i><i></i></i></div>
<ul id="who">${main.agentIds.map((id: string) => `<li data-name="${who(id).name}"><i></i>${icon('check', 14)}<span></span></li>`).join('')}</ul><button type="button" class="btn small open-pane" data-pane-to="open">${s(a.follow)}</button></div>
<div class="card stopped"><div class="card-top">${trio}<b>${s(a.stopped)}</b></div><p id="stopped"></p><button type="button" class="btn small" data-play>${s(a.again)}</button> <button type="button" class="btn small open-pane" data-pane-to="open">${s(a.follow)}</button></div>
<div class="card result"><div class="card-top"><span class="tag yellow">${s(a.partly)}</span>${trio}</div><h4>${s(result.answer)}</h4><p class="because">${s(result.why)}</p>
<p class="label">${s(a.choose)}</p><ul class="options">${result.options.map(option).join('')}</ul>
<form id="own" class="js"><input name="own" type="text" maxlength="300" autocomplete="off" aria-label="${s(a.own)}" placeholder="${s(a.own)}"><button class="btn" disabled>${s(a.decide)}</button></form>
<div class="folds">${fold(a.check, `<ul>${result.check.map((c: string) => `<li>${s(c)}</li>`).join('')}</ul>`)}${fold(a.gaveUp, gaveUp)}${fold(a.disagree, result.disagreements.map((d: any) => `<p class="claim">${s(d.about)}</p><ul>${d.sides.map((x: any) => `<li><b>${x.agentIds.map((id: string) => who(id).name).join(', ')}</b> ${s(x.view)}</li>`).join('')}</ul>`).join(''))}</div>
<button type="button" class="btn small open-pane" data-pane-to="open">${s(a.exchanges)}</button></div>
</div></article>
<article class="msg decision" aria-label="${a.you}">${you}<div>${by(a.you, q.decidedAt)}<div class="decided"><div><p>${s(a.youDecided)}</p><p class="claim" id="decision">${s(q.decision)}</p></div><button type="button" class="btn small js" id="undo">${s(a.undo)}</button></div></div></article>
<article class="msg asked" aria-label="${a.you}">${you}<div>${by(a.you, after.createdAt)}<p><span class="at">@Claude</span></p><p>${s(after.text)}</p></div></article>
<div class="asked">${turn(after.turns[0])}</div>
</div>
<div class="write js">
<div class="field if-live"><p>${s(a.leave)}</p><button type="button" class="btn" id="stop">${icon('stop', 14)}${s(a.stop)}</button></div>
<div class="if-ask"><div class="compose"><p><span class="at">@Claude</span> ${s(after.text)}</p><button type="button" class="send" id="send" aria-label="${a.send}">${icon('send', 16)}</button></div><p class="hint">${s(a.alone)}</p></div>
<div class="field if-end"><p>${s(w.recorded)}</p><a class="btn" href="#run">${s(w.install)}</a></div>
</div>
</section>
<section class="pane" aria-label="${s(a.debate)}"><div class="bar"><button type="button" class="tool back js" data-pane-to="" aria-label="${s(a.back)}">${icon('back', 16)}</button><b>${s(a.debate)}</b><button type="button" class="tool js if-over" data-play aria-label="${s(a.replay)}" title="${s(a.replay)}">${icon('play', 16)}</button><button type="button" class="tool shut js" data-pane-to="" aria-label="${s(a.close)}" title="${s(a.close)}">${icon('x', 14)}</button></div><div class="scroll" id="pane" tabindex="0">${rounds}</div></section>
</div></div></div></div>`;

  // ---------------------------------------------------------------- the blocks

  const said = (id: string) => main.turns.find((t: any) => t.agentId === id && t.round === 1);
  const objections = main.turns.filter((t: any) => t.against);
  const pairs = objections.map((t: any, i: number) => {
    const target = said(t.against.agentId);
    // Same check as the app: the words must be there.
    if (!target.text.includes(t.against.quote)) throw new Error(`not in the answer: ${t.against.quote}`);
    const marked = `<p>${s(target.text).replace(s(t.against.quote), (x: string) => `<mark>${x}</mark>`)}</p>`;
    return `<div class="pair" data-pair="${i}"><div><p class="round">${s(a.first)}</p>${turn(target, true, marked)}</div><div><p class="round">${s(a.attack)}</p>${turn({ ...t }, true)}</div></div>`;
  }).join('');
  const trial = result.options[1];
  const cmd = (text: string, label: string) => `<div class="cmd"><code>${text.split(' ').map((x) => (x.length > 20 ? x.replace(/(?<=[^/])\/(?=[^/])/g, '/<wbr>') : `<span>${x}</span>`)).join(' ')}</code><button type="button" class="tool js" data-copy aria-label="${s(`${w.copy} : ${label}`).replace(' :', lang === 'en' ? ':' : '\u00a0:')}">${icon('copy', 16)}${icon('check', 16)}</button></div>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s(w.title)}</title>
<meta name="description" content="${s(w.description)}">
<meta property="og:title" content="${s(w.h1)}">
<meta property="og:description" content="${s(w.description)}">
<meta property="og:image" content="${SITE}${lang === 'en' ? 'og.png' : 'og.fr.png'}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="canonical" href="${SITE}${lang === 'en' ? '' : file(lang)}">
<link rel="alternate" hreflang="en" href="${SITE}">
<link rel="alternate" hreflang="fr" href="${SITE}${file('fr')}">
<link rel="stylesheet" href="style.css">
<script>document.documentElement.className = 'js'</script>
<script defer src="main.js" onerror="document.documentElement.className = ''"></script>
</head>
<body>
<svg hidden>${Object.entries(icons).map(([id, d]) => `<symbol id="i-${id}" viewBox="0 0 256 256"><path fill="currentColor" d="${d}"/></symbol>`).join('')}</svg>
<a class="skip" href="#main">${s(w.skipTo)}</a>
<header class="top"><div class="wrap">
<a class="brand" href="${file(lang)}"><img src="logo.svg" alt="" width="24" height="24">Agora</a>
<nav aria-label="${s(w.nav)}"><a href="#models">${s(w.models)}</a><a href="#questions">${s(w.questions)}</a></nav>
<a class="far" href="${REPO}">${s(w.code)}</a><a href="${file(other)}" lang="${other}" hreflang="${other}" data-lang>${w.other}</a><a class="btn" href="#run">${s(w.run)}</a>
</div></header>
<main id="main">
<section class="hero wrap"><h1>${s(w.h1)}</h1><p>${s(w.lead)}</p><div class="actions"><a class="btn blue big" href="#run">${s(w.install)}</a><a class="btn big" href="${REPO}">${s(w.read)}</a></div></section>
<div class="wrap stage">${app}
<div class="under"><p>${s(w.caption)} <span class="js">${s(w.faster)}</span></p><p class="js if-ready" id="try">${s(w.tryIt)}</p><div class="js controls"><button type="button" id="hold">${icon('pause', 14)}${icon('play', 14)}<span>${s(w.pause)}</span></button><button type="button" id="skip">${s(a.skip)}</button><button type="button" data-play>${s(w.whole)}</button></div></div></div>

<section class="wrap quote"><div class="head"><h2>${s(w.quoteTitle)}</h2><p>${s(w.quoteText)}</p></div>
<fieldset class="pick"><legend class="sr">${s(w.pick)}</legend>${objections.map((t: any, i: number) => `<label><input type="radio" name="pair" value="${i}"${i ? '' : ' checked'}>${mark(who(t.agentId).vendor, 15)}${s(w.whoTo(who(t.agentId).name, who(t.against.agentId).name))}</label>`).join('')}</fieldset>
<div class="pairs">${pairs}</div></section>

<div class="wrap cells">
<section><h2>${s(w.gaveTitle)}</h2><p>${s(w.gaveText)}</p><div class="piece"><p class="folded">${icon('caret', 12)}${s(a.gaveUp)}</p><div class="prose">${gaveUp}</div></div></section>
<section><h2>${s(w.whyTitle)}</h2><p>${s(w.whyText)}</p><div class="piece reasons"><p class="claim">${s(trial.title)}</p><p class="detail">${s(trial.detail)}</p>
<fieldset class="stands"><legend class="sr">${s(w.whyPick)}</legend>${trial.stands.map((x: any, i: number) => `<label class="stand ${tint[x.stand]}"><input type="radio" name="reason" value="${i}"${i === 2 ? ' checked' : ''}><span>${mark(who(x.agentId).vendor, 11)}</span><span class="sr">${who(x.agentId).name}</span>${a[x.stand as 'for']}</label>`).join('')}</fieldset>
<div class="answers">${trial.stands.map((x: any, i: number) => `<div class="why" data-reason="${i}"><b>${who(x.agentId).name}</b><p>${s(x.reason)}</p></div>`).join('')}</div></div></section>
<p class="note">${s(w.send)} <a href="${lang === 'en' ? 'cafe.html' : 'cafe.fr.html'}" target="_blank">${s(w.sendLink)}<span class="sr"> (${s(w.newTab)})</span></a>${s(w.sendNote)}</p>
</div>

<section class="wrap split" id="models"><div class="head"><h2>${s(w.modelsTitle)}</h2>${w.modelsText.map((p) => `<p>${s(p)}</p>`).join('')}</div>
<div><table><thead><tr>${w.th.map((x) => `<th scope="col">${s(x)}</th>`).join('')}</tr></thead><tbody>${w.rows.map(([vendor, name, company, tool]) => `<tr><th scope="row">${mark(vendor, 18)}<span>${name} <small>${company}</small></span></th><td>${tool}</td></tr>`).join('')}</tbody></table><p class="note">${s(w.keys)}</p></div></section>

<section class="wrap split" id="questions"><div class="head"><h2>${s(w.faqTitle)}</h2></div><div class="faq">${w.faq.map(([x, y], i) => `<details${i ? '' : ' open'}><summary>${s(x)}${icon('caret', 14)}</summary><p>${s(y)}</p></details>`).join('')}</div></section>

<section class="wrap split" id="run"><div class="head"><h2>${s(w.runTitle)}</h2>${w.runText.map((p) => `<p>${s(p)}</p>`).join('')}</div>
<div><ol class="steps-run">${[`curl -fsSL ${RAW} | sh`, '~/.local/bin/agora --open', '~/.local/bin/agora doctor', 'claude mcp add --scope user --transport http agora http://localhost:3400/api/mcp'].map((c, i) => { const [title, text] = w.steps[i]; return `<li><h3>${s(title)}</h3>${text ? `<p>${s(text)}</p>` : ''}${cmd(c, title)}</li>`; }).join('')}</ol><p class="note">${s(w.linux)}</p></div></section>
</main>
<footer class="wrap"><p class="brand"><img src="logo.svg" alt="" width="20" height="20">Agora</p><nav aria-label="Agora"><a href="${REPO}">${s(w.code)}</a><a href="${REPO}/wiki${lang === 'en' ? '' : '/Accueil'}">${s(w.guides)}</a><a href="${REPO}/blob/main/LICENSE">${s(w.licence)}</a><a href="${REPO}/blob/main/SECURITY.md">${s(w.security)}</a><a href="${file(other)}" lang="${other}" hreflang="${other}" data-lang>${w.other}</a></nav><p class="marks">${s(w.marks)}</p></footer>
<p class="sr" role="status" id="say"></p>
</body>
</html>
`;
}

for (const lang of ['en', 'fr'] as const) {
  const html = page(lang);
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) throw new Error('an id is used twice');
  if (/undefined|\[object|NaN/.test(html)) throw new Error(`a word is missing in ${lang}`);
  await Bun.write(`${here}/../${lang === 'en' ? 'index' : 'fr'}.html`, html);
  console.log(lang, `${Math.round(html.length / 1024)} KB`);
}
