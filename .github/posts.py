# -*- coding: utf-8 -*-
"""강의 게시판: 저장소의 Issues 글을 posts.json 하나로 만든다. 깃허브 Actions 가 글이 바뀔 때마다 돌린다.

python posts.py <owner/repo> <posts.json>
연구실 사람(소유자, 공동 작업자)이 쓰고 열어 둔 글만 싣는다. 닫은(Close) 글은 빠진다. 댓글은 누가 썼든 싣는다.
"""
import json, os, re, sys, urllib.request

WRITERS = {"OWNER", "COLLABORATOR", "MEMBER"}
SIGNED = re.compile(r'https://private-user-images\.githubusercontent\.com/\d+/\d+-([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})[^"\s]*')


def get(url):
    head = {"Accept": "application/vnd.github.full+json", "User-Agent": "lecture-board"}
    if os.environ.get("GITHUB_TOKEN"):
        head["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
    with urllib.request.urlopen(urllib.request.Request(url, headers=head), timeout=30) as r:
        return json.load(r)


def html(x):   # 서명 주소는 몇 분 뒤 끊긴다
    return SIGNED.sub(r"https://github.com/user-attachments/assets/\1", x.get("body_html") or "")


def every(url):
    found, page = [], 1
    while True:
        part = get("%s&per_page=100&page=%d" % (url, page))
        found += part
        if len(part) < 100:
            return found
        page += 1


def posts(issues, comments=(), writers=WRITERS):
    said = {}
    for c in comments:
        said.setdefault(int(c["issue_url"].rsplit("/", 1)[1]), []).append(
            {"by": (c["user"] or {}).get("login", "ghost"), "staff": c["author_association"] in WRITERS, "at": c["created_at"], "html": html(c)})
    return [{
        "no": x["number"], "title": x["title"], "at": x["created_at"],
        "tag": x["labels"][0]["name"] if x["labels"] else "",
        "html": html(x), "comments": said.get(x["number"], []),
    } for x in issues if "pull_request" not in x and x["author_association"] in writers]


if __name__ == "__main__":
    repo, path = sys.argv[1:3]
    base = "https://api.github.com/repos/%s/issues" % repo
    out = posts(every(base + "?state=open&sort=created&direction=desc"), every(base + "/comments?sort=created&direction=asc"))
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print("글", len(out), "개")
