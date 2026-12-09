"""Génère les pages de l'évaluation technique.

  py build.py site        -> index.html : la page candidat, au lien unique https://tahersijo.github.io/sijo-evaluation/
  py build.py reference   -> private/reference.html : avec la grille de correction, jamais publiée sur GitHub

La grille de correction (private/answers.js) n'est injectée que dans la version de référence.
Pour tester la page candidat depuis zéro dans un navigateur : ajouter ?reset à l'adresse.
"""
import base64, pathlib, sys

ROOT = pathlib.Path(__file__).parent


def page(mode, title, with_answers):
    tpl = (ROOT / "src/template.html").read_text(encoding="utf-8")
    data = (ROOT / "src/questions.js").read_text(encoding="utf-8")
    if with_answers:
        data += "\n" + (ROOT / "private/answers.js").read_text(encoding="utf-8")
    logo = base64.b64encode((ROOT / "assets/logo_sijo_blanc.png").read_bytes()).decode()
    html = (tpl.replace("/*__DATA__*/", data.replace("</script", "<\\/script"))
               .replace("__MODE__", mode)
               .replace("__TITLE__", title)
               .replace("__LOGO__", "data:image/png;base64," + logo))
    if not with_answers:
        for marker in ("const ANSWERS", "GRILLE DE CORRECTION", "const DECISION", "correct:["):
            assert marker not in html, f"la grille fuit dans la page candidat ({marker})"
    return html


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "site":
        out = ROOT / "index.html"
        out.write_text(page("candidate", "SIJO – Évaluation technique", False), encoding="utf-8")
    elif cmd == "reference":
        out = ROOT / "private/reference.html"
        out.write_text(page("reference", "Évaluation Java – référence", True), encoding="utf-8")
    else:
        print(__doc__)
        sys.exit(1)
    print(out)


if __name__ == "__main__":
    main()
