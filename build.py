"""Génère les pages de l'évaluation technique.

  py build.py reference                 -> private/reference.html (avec la grille, jamais publiée sur GitHub)
  py build.py candidat "Prénom Nom"     -> c/<code>.html (sans la grille) + ligne dans private/candidats.csv
  py build.py rebuild                   -> régénère toutes les pages c/*.html existantes, en gardant leur code

La grille de correction (private/answers.js) n'est injectée que dans la version de référence.
"""
import base64, csv, datetime, pathlib, secrets, sys

ROOT = pathlib.Path(__file__).parent
SITE = "https://tahersijo.github.io/sijo-evaluation"


def page(mode, code, title, with_answers):
    tpl = (ROOT / "src/template.html").read_text(encoding="utf-8")
    data = (ROOT / "src/questions.js").read_text(encoding="utf-8")
    if with_answers:
        data += "\n" + (ROOT / "private/answers.js").read_text(encoding="utf-8")
    logo = base64.b64encode((ROOT / "assets/logo_sijo_blanc.png").read_bytes()).decode()
    html = (tpl.replace("/*__DATA__*/", data.replace("</script", "<\\/script"))
               .replace("__MODE__", mode).replace("__CODE__", code)
               .replace("__TITLE__", title)
               .replace("__LOGO__", "data:image/png;base64," + logo))
    if not with_answers:
        for marker in ("const ANSWERS", "GRILLE DE CORRECTION", "const DECISION", "correct:["):
            assert marker not in html, f"la grille fuit dans la page candidat ({marker})"
    return html


def main():
    if len(sys.argv) >= 2 and sys.argv[1] == "reference":
        out = ROOT / "private/reference.html"
        out.write_text(page("reference", "reference", "Évaluation Java – référence", True), encoding="utf-8")
        print(out)
    elif len(sys.argv) >= 2 and sys.argv[1] == "rebuild":
        for out in sorted((ROOT / "c").glob("*.html")):
            out.write_text(page("candidate", out.stem, "SIJO – Évaluation technique", False), encoding="utf-8")
            print(f"{SITE}/c/{out.name}")
    elif len(sys.argv) >= 3 and sys.argv[1] == "candidat":
        name = sys.argv[2]
        code = secrets.token_hex(8)
        out = ROOT / "c" / f"{code}.html"
        out.parent.mkdir(exist_ok=True)
        out.write_text(page("candidate", code, "SIJO – Évaluation technique", False), encoding="utf-8")
        log = ROOT / "private/candidats.csv"
        new = not log.exists()
        with log.open("a", newline="", encoding="utf-8") as f:
            w = csv.writer(f, delimiter=";")
            if new:
                w.writerow(["date", "candidat", "code", "url"])
            w.writerow([datetime.date.today().isoformat(), name, code, f"{SITE}/c/{code}.html"])
        print(f"{SITE}/c/{code}.html")
    else:
        print(__doc__)
        sys.exit(1)


if __name__ == "__main__":
    main()
