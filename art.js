
(function () {
  var D = window.NEST, P = D.professor, S = D.site;
  var MENU = [["", "HOME"], ["research", "RESEARCH"], ["members/professor", "MEMBERS"], ["news", "NEWS"], ["publications", "PUBLICATIONS"], ["lecture", "LECTURE"]];
  var SUB = [["professor", "Professor"], ["students", "Students"], ["alumni", "Alumni"]];
  var FIG = { materials: ["a-research-materials", "a-research-materials-2"], devices: ["a-research-devices", "a-research-devices-2"], surfaces: ["a-research-surfaces", "a-research-surfaces-2"] };
  var SOURCE = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
  var $ = function (id) { return document.getElementById(id); };
  var en = false;
  try { en = localStorage.getItem("nest-lang") === "en"; } catch (e) { en = false; }


  var esc = function (s) { return String(s || "").replace(/&(?!#?\w+;)/g, "&amp;").replace(/<(?!\/?(?:sub|sup|i|b)>)/g, "&lt;"); };
  var fullName = function () {
    var left = D.lab.abbr.split(" ")[0].split("");
    var s = esc(D.lab.en).split(" ").map(function (w) { return w.charAt(0) === left[0] ? "<b>" + left.shift() + "</b>" + w.slice(1) : w; }).join(" ");
    return left.length ? esc(D.lab.en) : s;
  };
  var bare = function (s) { return esc(s).replace(/<[^>]*>/g, "").replace(/"/g, "&quot;"); };
  var two = function (a) { return a && (en && a.en || a.ko) || ""; };
  var L = function (s) { return esc(en && D.english[s] || s); };
  var T = function (ko, e) { return en ? e : ko; };
  var soon = function () { return '<span class="todo">' + T("준비 중", "Coming soon") + "</span>"; };
  var out = function (url, label, cls) { return '<a class="' + (cls || "") + '" href="' + url + '" target="_blank" rel="noopener">' + label + "</a>"; };
  var link = function (url, label) { return url[0] === "#" ? '<a href="' + url + '">' + label + "</a>" : out(url, label); };

  var pubs, years;
  function count() {
    pubs = D.publications.map(function (p, i) { return { p: p, i: i }; }).sort(function (a, b) { return b.p.year - a.p.year || a.i - b.i; })
      .map(function (x, i, all) { return Object.assign({}, x.p, { no: all.length - i }); });
    years = pubs.map(function (p) { return p.year; }).filter(function (y, i, a) { return a.indexOf(y) === i; });
  }
  var byDoi = function (doi) { return doi && pubs.filter(function (p) { return p.doi === doi; })[0]; };
  var toPub = function (p) { return "#/publications/" + encodeURIComponent(p.doi); };


  function cite(p) {
    var t = "<i>" + esc(p.journal) + '</i> <span class="nowrap">' + esc(p.ref) + " (" + p.year + ")</span>";
    return p.doi ? out("https://doi.org/" + bare(p.doi), t, "cite") : t;
  }
  function pub(p) {
    var who = esc(p.authors.replace(/[*‡]/g, "")).replace("Dongryul Lee", "<b>Dongryul Lee</b>");
    var url = "https://doi.org/" + bare(p.doi);
    return '<li class="pub" data-doi="' + bare(p.doi) + '"><span class="pub-no">' + p.no + '</span><div><h3 class="pub-title" lang="en">' + (p.doi ? out(url, esc(p.title)) : esc(p.title)) + "</h3>" +
      '<p class="pub-authors" lang="en">' + who + '</p><p class="pub-ref" lang="en">' + cite(p) +
      (p.note ? ' <span class="pub-note">' + esc(p.note) + "</span>" : "") + "</p></div></li>";
  }
  function rows(list) {
    return '<dl class="rows">' + list.map(function (r) {
      return "<div><dt>" + L(r.when) + "</dt><dd>" + L(r.what) + (r.note ? '<span class="note">' + L(r.note) + "</span>" : "") + "</dd></div>";
    }).join("") + "</dl>";
  }
  function pairs(list) {
    return '<dl class="pairs">' + list.map(function (r) { return "<div><dt>" + L(r.label) + "</dt><dd>" + (r.value ? L(r.value) : soon()) + "</dd></div>"; }).join("") + "</dl>";
  }
  function newsList(n) {
    return '<ul class="news">' + D.news.slice(0, n).map(function (x) {
      var ph = x.photos || [], main = ph[0];
      return '<li><a href="#/news/' + x.id + '"' + (main ? "" : ' class="words"') + ">" + (main ? '<span class="shot"><img src="' + main + '" alt=""></span>' : "") +
        '<span class="when">' + esc(x.when) + (ph.length > 1 ? "<i>" + T("사진 " + ph.length, ph.length + " photos") + "</i>" : "") + "</span><b>" + esc(two(x.title)) + "</b></a></li>";
    }).join("") + "</ul>";
  }

  function newsOne(id) {
    var at = D.news.map(function (x) { return x.id; }).indexOf(id), x = D.news[at];
    if (!x) return null;
    var ph = x.photos || [], t = bare(two(x.title)), paper = byDoi(x.doi);
    var ref = paper ? '<span lang="en">' + cite(paper) + "</span>" : x.link && /^(#|https?:)/.test(x.link) ? link(bare(x.link), esc(two(x.linkText)) || bare(x.link.replace(/^https?:\/\//, ""))) : "";
    var side = function (y, cls, label) { return y ? '<a class="' + cls + '" href="#/news/' + y.id + '"><span>' + label + "</span>" + esc(two(y.title)) + "</a>" : ""; };
    return '<div class="wrap sub"><p class="back"><a href="#/news">← ' + T("소식 목록", "All news") + '</a></p><article class="story' + (ph.length ? "" : " words") + '">' +
      (ph.length ? '<div class="slides' + (ph.length > 1 ? " many" : "") + '" role="group" aria-roledescription="carousel" aria-label="' + T("사진", "Photos") + '"><div class="track" tabindex="0">' + ph.map(function (p, i) {
        return '<div class="slide"><img src="' + p + '" alt="' + t + (ph.length > 1 ? " (" + (i + 1) + "/" + ph.length + ")" : "") + '" draggable="false"></div>';
      }).join("") + "</div>" + (ph.length > 1 ? '<button type="button" class="arrow prev" data-step="-1" aria-label="' + T("이전 사진", "Previous photo") + '"></button><button type="button" class="arrow next" data-step="1" aria-label="' + T("다음 사진", "Next photo") + '"></button><p class="count" aria-live="polite"></p><p class="dots" aria-hidden="true">' +
        ph.map(function () { return "<i></i>"; }).join("") + "</p>" : "") + "</div>" : "") +
      '<div class="story-text"><p class="when">' + esc(x.when) + "</p><h1>" + esc(two(x.title)) + "</h1>" + esc(two(x.text)).split(/\n\s*\n/).map(function (s) { return s.trim() && "<p>" + s.trim().replace(/\n/g, "<br>") + "</p>"; }).join("") +
      (ref ? '<p class="story-link">' + ref + "</p>" : "") +
      '</div></article><nav class="beside" aria-label="' + T("다른 소식", "Other news") + '">' + side(D.news[at + 1], "older", "← " + T("이전 소식", "Older")) + side(D.news[at - 1], "newer", T("다음 소식", "Newer") + " →") + "</nav></div>";
  }

  var step = null;
  function slides(box) {
    var s = box.querySelector(".slides"), track = s && s.querySelector(".track"), n = track ? track.children.length : 0, cur = 0, wait;
    step = null;
    if (!s) return;
    var pics = [].slice.call(track.querySelectorAll("img")), shape = function () {
      var all = pics.filter(function (p) { return p.naturalWidth; }).map(function (p) { return p.naturalWidth / p.naturalHeight; });
      if (all.length) s.style.setProperty("--shape", Math.min(1.91, Math.max(n > 1 ? 1 : 0.75, Math.min.apply(null, all))));
    };
    shape(); pics.forEach(function (p) { p.addEventListener("load", shape); });

    var x0 = 0, y0 = 0;
    track.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    track.addEventListener("touchmove", function (e) {
      var dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0, end = track.scrollWidth - track.clientWidth - 1;
      if (e.cancelable && e.touches.length === 1 && Math.abs(dx) > Math.abs(dy) && (dx > 0 ? track.scrollLeft <= 0 : track.scrollLeft >= end)) e.preventDefault();
    }, { passive: false });
    if (n < 2) return;
    var paint = function () {
      s.querySelector(".count").textContent = (cur + 1) + " / " + n;
      s.querySelectorAll(".dots i").forEach(function (d, i) { d.className = i === cur ? "on" : ""; });
      s.querySelector(".prev").disabled = cur === 0; s.querySelector(".next").disabled = cur === n - 1;
    };
    step = function (d) {
      var to = Math.min(n - 1, Math.max(0, cur + d));
      if (to === cur) return;
      cur = to; paint();
      track.scrollTo({ left: cur * track.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    };
    track.addEventListener("scroll", function () { clearTimeout(wait); wait = setTimeout(function () { cur = Math.round(track.scrollLeft / track.clientWidth); paint(); }, 90); });
    paint();
  }
  function coverList() {
    var list = (D.covers || []).filter(function (c) { return c.img; });
    return list.length ? '<section class="covers"><h2>' + T("저널 커버", "Journal covers") + "</h2><ul>" + list.map(function (c) {
      var p = byDoi(c.doi), name = c.journal || p && p.journal || "";
      var body = '<img src="' + c.img + '" alt="' + bare(name) + T(" 표지", " cover") + '"><span lang="en"><i>' + esc(name) + "</i>" + (c.issue ? "<small>" + esc(c.issue) + "</small>" : "") + (p && p.note ? '<small class="pub-note">' + esc(p.note) + "</small>" : "") + (p ? "<b>" + esc(p.title) + "</b>" : "") + "</span>";
      return "<li>" + (p ? '<a href="' + toPub(p) + '">' + body + "</a>" : "<div>" + body + "</div>") + "</li>";
    }).join("") + "</ul></section>" : "";
  }
  function jump(doi) {
    var li = [].filter.call(document.querySelectorAll(".pub"), function (e) { return e.dataset.doi === doi; })[0];
    if (!li) return;
    li.classList.add("found"); li.tabIndex = -1; li.focus({ preventScroll: true }); li.scrollIntoView({ block: "center", behavior: "instant" });
  }

  function applyForm() {
    var ask = function (name, input) { return "<label><b>" + name + "</b>" + input + "</label>"; };
    var pick = function (name, type, list) { return '<fieldset><legend>' + name + "</legend>" + list.map(function (x) { return '<label class="pick"><input type="' + type + '"> ' + x + "</label>"; }).join("") + "</fieldset>"; };
    return '<div class="wrap sub"><p class="back"><a href="#/members/students">← ' + T("모집 안내", "Back") + "</a></p><h1>" + T("면담 신청", "Meeting request") + '</h1><p class="notice">' + T("양식 미리보기입니다. 아직 신청을 받지 않습니다.", "This is a preview of the form. Applications are not open yet.") + '</p><form class="apply" onsubmit="return false"><fieldset class="all" disabled>' +
      "<h2>" + T("인적사항", "About you") + "</h2>" + ask(T("이름", "Name"), '<input type="text">') + ask(T("소속 (학교, 학과, 졸업(예정) 연도)", "Affiliation (university, department, (expected) graduation year)"), '<input type="text">') + ask(T("이메일", "Email"), '<input type="email">') + ask(T("전화번호 (선택)", "Phone (optional)"), '<input type="tel">') +
      "<h2>" + T("지원 내용", "Your application") + "</h2>" + pick(T("희망 진로 및 신분", "Intended path and current status"), "radio", D.members.recruit.map(function (r) { return L(r.label).replace(/(researcher|student)s$/, "$1"); }).concat(T("기초 면담", "Introductory meeting"))) +
      pick(T("관심분야 (여러 개 고를 수 있음)", "Research interests (choose any)"), "checkbox", D.research.map(function (r) { return L(r.ko); }).concat(T("기타", "Other"))) +
      ask(T("지원동기", "Why you want to join"), '<textarea rows="6"></textarea>') +
      "<h2>" + T("개인정보 수집·이용 동의", "Consent to use of personal information") + "</h2><p>" + T("수집 항목: 이름, 소속, 이메일, 전화번호(선택), 희망 진로 및 신분, 관심분야, 지원동기. 이용 목적: 연구실 지원 상담과 선발. 보관 기간: 제출일부터 1년. 동의하지 않을 수 있으며, 이 경우 신청 양식을 낼 수 없습니다.", "Information collected: name, affiliation, email, phone (optional), intended path and current status, research interests, and why you want to join. Purpose: responding to your application and selecting lab members. Retention: one year from the date of submission. You may decline, but you will not be able to submit this form.") + '</p><label class="pick"><input type="checkbox"> ' + T("동의합니다", "I agree") + "</label>" +
      '<button type="button" class="more solid">' + T("제출하기", "Submit") + "</button></fieldset></form></div>";
  }
  var fig = function (id, n) { return '<div class="field-art" data-img="' + FIG[id][n] + '"></div>'; };

  var head = function (word, to, more) { return '<div class="head"><h2>' + word + '</h2><a class="more" href="' + to + '">' + more + "</a></div>"; };



  var posts = null, broken = false;
  function load() {
    fetch(D.board.posts, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (a) { posts = a; }, function () { broken = true; })
      .then(function () { if (/^#\/lecture/.test(location.hash)) show(true); });
  }
  var day = function (p) { return new Date(Date.parse(p.at) + 9 * 36e5).toISOString().slice(0, 10).replace(/-/g, "."); };
  function board() {
    var write = '<p class="write">' + out(D.board.write, T("글쓰기 (관리자)", "Write (staff only)"), "more") + "</p>";
    return '<div class="wrap sub"><h1>' + T("강의", "Lecture") + "</h1>" + (posts.length ? '<ul class="board">' + posts.map(function (p, i) {
      return '<li><a href="#/lecture/' + p.no + '"><span class="no">' + (posts.length - i) + "</span><b>" + (p.tag ? '<span class="tag">' + esc(p.tag) + "</span> " : "") + esc(p.title) + ((p.comments || []).length ? ' <span class="tag">[' + p.comments.length + "]</span>" : "") + '</b><span class="when">' + day(p) + "</span></a></li>";
    }).join("") + "</ul>" : '<p class="empty">' + T("아직 올라온 글이 없습니다.", "No posts yet.") + "</p>") + write + "</div>";
  }
  function comments(p) {
    var all = p.comments || [];
    return '<section class="comments"><h2>' + T("댓글", "Comments") + ' <span class="num">' + all.length + "</span></h2>" + (all.length ? "<ul>" + all.map(function (c) {
      return "<li><p><b>" + esc(c.by) + "</b>" + (c.staff ? ' <span class="tag">' + T("연구실", "Staff") + "</span>" : "") + ' <span class="when">' + day(c) + '</span></p><div class="post-body">' + c.html + "</div></li>";
    }).join("") + "</ul>" : "") + '<p class="write">' + out(D.board.write.replace("new", p.no) + "#new_comment_field", T("댓글 쓰기 (깃허브 로그인)", "Comment (GitHub login)"), "more") + "</p></section>";
  }
  function post(no) {
    var at = posts.map(function (p) { return String(p.no); }).indexOf(no), p = posts[at];
    if (!p) return null;
    var body = p.html.replace(/<p[^>]*>\s*<a[^>]*href="(https:\/\/(?:youtu\.be\/|(?:www\.)?youtube\.com\/(?:watch\?(?:[^"]*?(?:&amp;|&))?v=|live\/|shorts\/))([\w-]{11})[^"]*)"[^>]*>[^<]*<\/a>\s*<\/p>/g,
      '<iframe src="https://www.youtube-nocookie.com/embed/$2" title="YouTube" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>');
    var side = function (y, cls, label) { return y ? '<a class="' + cls + '" href="#/lecture/' + y.no + '"><span>' + label + "</span>" + esc(y.title) + "</a>" : ""; };
    return '<div class="wrap sub"><p class="back"><a href="#/lecture">← ' + T("글 목록", "All posts") + '</a></p><article class="post"><header><h1>' + esc(p.title) + '</h1><p class="when">' + day(p) + (p.tag ? " · " + esc(p.tag) : "") + '</p></header><div class="post-body">' + body + "</div></article>" + comments(p) +
      '<nav class="beside" aria-label="' + T("다른 글", "Other posts") + '">' + side(posts[at + 1], "older", "← " + T("이전 글", "Older")) + side(posts[at - 1], "newer", T("다음 글", "Newer") + " →") + "</nav></div>";
  }

  var page = {
    home: function () {
      return '<section class="hero"><div class="hero-text"><div><h1>NEST Lab</h1><p class="hero-full" lang="en">' + fullName() + '</p></div><div>' + T('<p class="hero-ko">' + D.lab.ko + "</p>", "") + '<p class="hero-line">' + L(D.intro.line) + "</p></div></div>" +
        '<figure class="hero-fig"><ol class="steps">' +
        D.steps.map(function (s) { return '<li><div class="step-art" data-img="' + s.img + '"></div><h2>' + L(s.title) + "</h2><p>" + L(s.text || "") + "</p></li>"; }).join("") + "</ol></figure></section>" +
        '<section class="band"><div class="wrap"><h2>' + T("연구실 소개", "Welcome to NEST Lab") + '</h2><p class="intro">' + L(D.intro.p1) + " " + L(D.intro.p2) + "</p></div></section>" +
        '<section class="wrap block">' + head(T("연구 분야", "Research"), "#/research", T("연구 더 보기", "More research")) + '<ul class="areas">' +
        D.research.map(function (r) { return '<li class="field-' + r.id + '"><a href="#/research/' + r.id + '">' + L(r.ko) + "</a><p>" + L(r.text) + "</p></li>"; }).join("") + "</ul></section>" +
        '<section class="wrap block">' + head(T("구성원", "Members"), "#/members/professor", T("구성원 더 보기", "More about members")) +
        '<div class="who"><a class="who-prof" href="#/members/professor"><img src="' + P.photo + '" alt=""><span><b>' + T(P.ko, P.en) + "</b>" + L(P.title) + "</span></a>" +
        '<a class="who-join" href="#/members/students"><b>' + T("대학원생·학부연구생", "Students") + "</b>" + L(D.members.lead) + "</a></div></section>" +
        '<section class="wrap block">' + head(T("소식", "News"), "#/news", T("소식 더 보기", "More news")) + newsList(3) + "</section>" +
        '<section class="wrap block">' + head(T("최근 논문", "Recent publications"), "#/publications", T("논문 " + pubs.length + "편 모두 보기", "All " + pubs.length + " publications")) +
        '<ol class="latest">' + pubs.slice(0, 3).map(pub).join("") + "</ol></section>" +
        '<section class="band recruit"><div class="wrap"><div><h2>' + L(D.members.lead) + "</h2><p>" + L(D.members.intro) + '</p></div><a class="more solid" href="#/members/students">' + T("모집 안내 보기", "See details") + "</a></div></section>";
    },

    research: function (id) {
      var one = D.research.filter(function (r) { return r.id === id; })[0];
      if (id && !one) return null;
      var study = function (n) { return T("대표 연구 " + n, "Selected work " + n); };
      if (!one) return '<div class="wrap sub"><h1>' + T("연구", "Research") + '</h1><div class="fields">' + D.research.map(function (r) {
        return '<article class="field field-' + r.id + '"><h2>' + L(r.ko) + '</h2><p class="cap last">' + L(r.text) + "</p>" + fig(r.id, 0) +
          '<ul class="studies">' + r.detail.map(function (d, n) { return "<li><span>" + study(n + 1) + "</span>" + L(d.title) + "</li>"; }).join("") + "</ul>" +
          '<p class="go"><a class="more" href="#/research/' + r.id + '">' + T("대표 연구 자세히 보기", "Read about these studies") + "</a></p></article>";
      }).join("") + "</div></div>";
      return '<div class="wrap sub field-' + one.id + '"><h1>' + T("연구", "Research") + '</h1><nav class="tabs rtabs" aria-label="' + T("연구 분야", "Research areas") + '"><a href="#/research">' + T("전체", "All") + "</a>" +
        D.research.map(function (r) { return '<a href="#/research/' + r.id + '"' + (r === one ? ' aria-current="page"' : "") + ">" + L(r.ko) + "</a>"; }).join("") + '</nav><p class="lead">' + L(one.text) + "</p>" +
        one.detail.map(function (d, n) {
          var p = byDoi(one.papers[n]);
          return '<section class="study"><header><p>' + study(n + 1) + "</p><h2>" + L(d.title) + "</h2></header>" + '<div class="scroll">' + fig(one.id, n) + "</div>" +
            "<dl><div><dt>" + T("한 일", "What we did") + "</dt><dd>" + L(d.text) + "</dd></div><div><dt>" + T("결과", "Results") + "</dt><dd><ul>" + d.facts.map(function (f) { return "<li>" + L(f) + "</li>"; }).join("") + "</ul></dd></div>" +
            (p ? "<div><dt>" + T("논문", "Paper") + '</dt><dd lang="en">' + out("https://doi.org/" + p.doi, esc(p.title)) + " <i>" + esc(p.journal) + "</i>&nbsp;(" + p.year + ")</dd></div>" : "") + "</dl></section>";
        }).join("") + "</div>";
    },
    members: function (who) {
      if (who === "apply") return applyForm();
      if (!SUB.some(function (s) { return s[0] === who; })) return null;
      var body = {
        professor: function () {
          var by = {};
          D.contact.forEach(function (c) { by[c.label] = c.value; });
          return '<div class="prof-grid"><div><img class="photo" src="' + P.photo + '" alt="' + T("이동렬 교수", "Dongryul Lee") + '"><h2>' + T(P.ko, P.en) + "</h2><p>" + L(P.title) + "</p>" +
            '<p class="mail">' + by["이메일"] + "<br>" + by["전화"] + '</p><p class="exts">' + P.links.map(function (l) { return out(l.url, l.label); }).join(" ") + '</p></div><div class="prof-cv">' +
            [["경력", "Experience", P.career], ["학력", "Education", P.education], ["수상", "Awards", P.awards], ["장학", "Scholarship", P.scholarship], ["등록 특허", "Patents", P.patents]]
              .map(function (x) { return "<h3>" + T(x[0], x[1]) + "</h3>" + rows(x[2]); }).join("") + "</div></div>";
        },
        students: function () {
          var M = D.members;
          return (M.students ? "<p>" + L(M.students) + "</p>" : "") + '<section class="join"><h2>' + L(M.lead) + "</h2><p>" + L(M.intro) + "</p><h3>" + T("모집 대상", "Who can apply") + " <span>(" + L(M.recruitNote) + ")</span></h3><ul>" +
            M.recruit.map(function (r) { return "<li><b>" + L(r.label) + "</b> – " + (r.value ? L(r.value) : soon()) + "</li>"; }).join("") + "</ul>" +
            ((M.applyUrl || "").indexOf("https://") === 0 ? out(bare(M.applyUrl), T("신청하기", "Apply"), "more solid") : '<a class="more solid" href="#/members/apply">' + T("신청하기", "Apply") + "</a>") + "</section>";
        },
        alumni: function () { return "<p>" + soon() + "</p>"; }
      };
      return '<div class="wrap sub"><h1>' + T("구성원", "Members") + '</h1><nav class="tabs" aria-label="' + T("구성원 나누기", "Member groups") + '">' + SUB.map(function (s) {
        return '<a href="#/members/' + s[0] + '"' + (s[0] === who ? ' aria-current="page"' : "") + ">" + s[1] + "</a>";
      }).join("") + "</nav>" + body[who]() + "</div>";
    },
    news: function (id) { return id ? newsOne(id) : '<div class="wrap sub"><h1>' + T("소식", "News") + "</h1>" + newsList(D.news.length) + "</div>"; },
    publications: function () {
      return '<div class="wrap sub"><h1>' + T("논문", "Publications") + ' <span class="num">' + pubs.length + "</span></h1>" + coverList() + '<div class="filter" role="group" aria-label="' + T("연도로 거르기", "Filter by year") + '">' +
        ["all"].concat(years).map(function (y) { return '<button type="button" data-year="' + y + '" aria-pressed="' + (y === "all") + '">' + (y === "all" ? T("전체", "All") : y) + "</button>"; }).join("") + "</div>" +
        years.map(function (y) {
          return '<section class="pub-year" data-group="' + y + '"><h2>' + y + "</h2><ol>" + pubs.filter(function (p) { return p.year === y; }).map(pub).join("") + "</ol></section>";
        }).join("") + "</div>";
    },
    lecture: function (no) {
      if (posts) return no && post(no) || board();
      if (!broken) load();
      return '<div class="wrap sub"><h1>' + T("강의", "Lecture") + '</h1><p class="empty">' + (broken ? T("글을 불러오지 못했습니다. 잠시 뒤 새로고침해 주세요.", "Could not load the posts. Please refresh in a moment.") : T("불러오는 중입니다.", "Loading.")) + "</p></div>";
    }
  };


  function frame(now) {
    $("top").innerHTML = '<div class="univ"><div class="wrap">' + out(S.univUrl, '<img src="' + S.univLogo + '" alt="' + T("전북대학교", "Jeonbuk National University") + '">', "univ-logo") +
      out(S.deptUrl, T("화학공학부", "School of Chemical Engineering"), "dept") +
      '<div class="lang" role="group" aria-label="Language"><button type="button" data-lang="ko" lang="ko" aria-pressed="' + !en + '">한국어</button><button type="button" data-lang="en" lang="en" aria-pressed="' + en + '">English</button></div></div></div>' +
      '<header class="bar"><div class="wrap"><a class="brand" href="#/">' + (D.logo ? '<img class="logo" src="' + D.logo + '" alt="">' : "") + '<b>NEST Lab</b></a><nav aria-label="' + T("주요 메뉴", "Main menu") + '">' +
      MENU.map(function (m) { return '<a href="#/' + m[0] + '"' + (m[0].split("/")[0] === now ? ' aria-current="page"' : "") + ">" + m[1] + "</a>"; }).join("") + "</nav></div></header>";
    $("foot").innerHTML = '<div class="wrap"><div><h2>' + T("연락처", "Contact") + "</h2>" + pairs(D.contact.slice(1)) + '</div><div><p class="foot-name"><b>NEST Lab</b><br>' + T(D.lab.ko + "<br>", "") + D.lab.en + "</p><p>" + S.address[en ? 1 : 0] + '</p><p class="foot-links">' +
      out(S.mapUrl, T("캠퍼스 지도", "Campus map")) + out(S.deptUrl, T("화학공학부 홈페이지", "Department website")) + out(S.univUrl, T("전북대학교 홈페이지", "University website")) + "</p></div>" +
      (window.NEST_EDIT && S.edit ? '<p class="foot-edit"><a href="#/edit">' + T("내용 고치기", "Edit content (Korean)") + "</a></p>" : "") +
      '<p class="foot-note">' + T("첫 화면과 연구 쪽의 그림은 이해를 돕는 삽화이며 실제 소자나 측정 결과가 아닙니다.", "Figures on the Home and Research pages are illustrations, not actual devices or measured data.") + "</p></div>";
  }

  function images(box) {
    box.querySelectorAll("[data-img]").forEach(function (e) {
      var im = new Image();
      im.alt = "";
      im.onload = function () { e.innerHTML = ""; e.appendChild(im); };
      im.src = "shared/img/" + e.dataset.img + ".jpg";
    });
  }

  function show(keep) {
    var at = location.hash.replace(/^#\/?/, "").split("/"), key = at[0] || "home";
    if (key === "members" && !at[1]) at[1] = "professor";
    count();
    var edit = key === "edit" && window.NEST_EDIT;
    var html = edit ? "" : page[key] ? page[key](at[1]) : null;
    if (html === null) { key = "home"; html = page.home(); }
    document.documentElement.lang = en ? "en" : "ko";
    $("skip").textContent = T("본문으로 건너뛰기", "Skip to content");
    frame(key === "home" ? "" : key);
    $("page").innerHTML = html;
    if (edit) $("page").appendChild(window.NEST_EDIT(D, SOURCE));
    images($("page"));
    slides($("page"));
    document.title = key === "home" ? "NEST Lab | " + T(D.lab.ko, D.lab.en) : $("page").querySelector("h1").textContent + " | NEST Lab";
    if (!keep) window.scrollTo({ top: 0, behavior: "instant" });
    if (key === "publications" && at[1]) jump(decodeURIComponent(at[1]));
  }

  document.addEventListener("click", function (e) {
    var again = e.target.closest(".covers a");
    if (again && again.hash === location.hash) { e.preventDefault(); jump(decodeURIComponent(again.hash.split("/")[2])); return; }
    var b = e.target.closest("button, #skip");
    if (!b) return;
    if (b.dataset.step) { if (step) step(+b.dataset.step); return; }
    if (b.id === "skip") { e.preventDefault(); $("page").tabIndex = -1; $("page").focus(); return; }
    if (b.dataset.lang) {
      en = b.dataset.lang === "en";
      try { localStorage.setItem("nest-lang", en ? "en" : "ko"); } catch (x) { en = b.dataset.lang === "en"; }
      show(true);
      document.querySelector('[data-lang="' + (en ? "en" : "ko") + '"]').focus();
    } else if (b.dataset.year) {
      document.querySelectorAll(".filter button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      document.querySelectorAll(".pub-year").forEach(function (s) { s.hidden = b.dataset.year !== "all" && s.dataset.group !== b.dataset.year; });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (!step || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault(); step(e.key === "ArrowLeft" ? -1 : 1);
  });
  addEventListener("hashchange", function () { show(false); });
  show(true);
})();
