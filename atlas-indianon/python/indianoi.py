"""Άτλας των Ινδιάνων σε Python.

Βάλε αυτό το αρχείο στον ίδιο φάκελο με το indianoi_plithismoi.csv.

    python indianoi.py                          μενού
    python indianoi.py lista [λέξη]             όλοι οι λαοί, ή όσοι ταιριάζουν
    python indianoi.py laos Ναβάχο              όλα τα στοιχεία ενός λαού
    python indianoi.py grafima Ναβάχο Τσερόκι   γράφημα πληθυσμού (εικόνα PNG)
    python indianoi.py etos 1900                οι μεγαλύτεροι λαοί ένα έτος
    python indianoi.py ptosi                    οι μεγαλύτερες μειώσεις πληθυσμού
    python indianoi.py piges                    πόσοι αριθμοί έχουν έγκυρη πηγή

Μόνο το γράφημα χρειάζεται εγκατάσταση: pip install matplotlib
"""
import csv
import sys
import unicodedata
from collections import Counter
from pathlib import Path

FAKELOS = Path(__file__).resolve().parent
ARXEIO = FAKELOS / "indianoi_plithismoi.csv"
MEGISTO_KENO = 60  # χρόνια: σε μεγαλύτερο κενό μετρήσεων δεν υπολογίζουμε ενδιάμεσους αριθμούς


def aplo(keimeno):
    """Πεζά χωρίς τόνους, ώστε το «ναβαχο» να βρίσκει το «Ναβάχο»."""
    x = unicodedata.normalize("NFD", keimeno.lower())
    return "".join(c for c in x if not unicodedata.combining(c)).replace("ς", "σ")


def arithmos(n):
    return f"{round(n):,}".replace(",", ".")


def fortose():
    """Επιστρέφει {id: λαός}. Κάθε λαός έχει λίστα «metriseis» σε χρονική σειρά."""
    if not ARXEIO.exists():
        sys.exit(f"Δεν βρέθηκε το {ARXEIO.name}. Βάλ' το στον φάκελο {FAKELOS}")
    laoi = {}
    with open(ARXEIO, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            laos = laoi.setdefault(r["id"], {**r, "metriseis": []})
            laos["metriseis"].append({
                "etos": int(r["etos"]), "plithismos": int(r["plithismos"]),
                "pigi": r["pigi"], "link": r["link"], "axiopistia": r["axiopistia"],
            })
    for laos in laoi.values():
        laos["metriseis"].sort(key=lambda m: m["etos"])
    return laoi


def psaxe(laoi, leksi):
    """Λαοί που ταιριάζουν. Το ακριβές όνομα έχει προτεραιότητα."""
    z = aplo(leksi)
    onomata = lambda p: (aplo(p["laos"]), aplo(p["people_en"]), p["id"])
    akrivos = [p for p in laoi.values() if z in onomata(p)]
    return akrivos or [p for p in laoi.values() if any(z in o for o in onomata(p))]


def enas(laoi, leksi):
    """Ακριβώς ένας λαός, αλλιώς None και εξήγηση στην οθόνη."""
    vrethikan = psaxe(laoi, leksi)
    if len(vrethikan) == 1:
        return vrethikan[0]
    if vrethikan:
        alloi = f" και άλλοι {len(vrethikan) - 10}" if len(vrethikan) > 10 else ""
        print(f"Το «{leksi}» ταιριάζει σε πολλούς:", ", ".join(p["laos"] for p in vrethikan[:10]) + alloi)
    else:
        print(f"Δεν βρέθηκε λαός «{leksi}». Δες τα ονόματα με: python indianoi.py lista")
    return None


def plithismos(laos, etos):
    """Πληθυσμός ένα έτος. Ανάμεσα σε δύο μετρήσεις υπολογίζεται αναλογικά.

    Έξω από τις μετρήσεις, ή σε κενό πάνω από MEGISTO_KENO, επιστρέφει None.
    """
    m = laos["metriseis"]
    if not m[0]["etos"] <= etos <= m[-1]["etos"]:
        return None
    for a, b in zip(m, m[1:]):
        if a["etos"] <= etos < b["etos"]:
            if etos > a["etos"] and b["etos"] - a["etos"] > MEGISTO_KENO:
                return None
            meros = (etos - a["etos"]) / (b["etos"] - a["etos"])
            return a["plithismos"] + meros * (b["plithismos"] - a["plithismos"])
    return m[-1]["plithismos"]


def lista(laoi, leksi=""):
    z = aplo(leksi)
    n = 0
    for perioxi in dict.fromkeys(p["perioxi"] for p in laoi.values()):
        omada = [p for p in laoi.values() if p["perioxi"] == perioxi
                 and z in aplo(" ".join((p["laos"], p["people_en"], p["xora"], perioxi)))]
        if omada:
            print(f"\n{perioxi} ({len(omada)})")
            for p in sorted(omada, key=lambda p: aplo(p["laos"])):
                print(f"  {p['laos']} ({p['people_en']}), {p['xora']}")
        n += len(omada)
    print(f"\nΣύνολο: {n}")


def deikse(laoi, leksi):
    p = enas(laoi, leksi)
    if not p:
        return
    print(f"\n{p['laos']} ({p['people_en']})")
    print(f"Χώρα: {p['xora']}\nΓλωσσική οικογένεια: {p['glossiki_oikogeneia']}\n")
    for m in p["metriseis"]:
        pigi = f"{m['pigi']} [{m['axiopistia']}]" if m["pigi"] else m["axiopistia"]
        print(f"  {m['etos']}  {arithmos(m['plithismos']):>11}  {pigi}")
    if p["simeiosi"]:
        print(f"\nΣημείωση: {p['simeiosi']}")


def grafima(laoi, lekseis):
    epiloges = [p for p in (enas(laoi, x) for x in lekseis) if p]
    if not epiloges:
        return None
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        from matplotlib.ticker import FuncFormatter
    except ImportError:
        print("Για γραφήματα τρέξε πρώτα: pip install matplotlib")
        return None
    fig, ax = plt.subplots(figsize=(10, 5.6))
    adeia = False
    for p in epiloges:
        x = [m["etos"] for m in p["metriseis"]]
        y = [m["plithismos"] for m in p["metriseis"]]
        grammi, = ax.plot(x, y, lw=2, label=p["laos"])
        for m in p["metriseis"]:
            kali = m["axiopistia"] == "έγκυρη"
            adeia |= not kali
            ax.plot(m["etos"], m["plithismos"], "o", ms=7, mew=1.6, color=grammi.get_color(),
                    mfc=grammi.get_color() if kali else "white")
    ax.set_title("Πληθυσμός: " + ", ".join(p["laos"] for p in epiloges), loc="left", weight="bold")
    ax.yaxis.set_major_formatter(FuncFormatter(lambda v, _: arithmos(v)))
    ax.set_ylim(bottom=0)
    ax.grid(axis="y", alpha=.3)
    ax.spines[["top", "right"]].set_visible(False)
    if len(epiloges) > 1:
        ax.legend(frameon=False)
    if adeia:
        fig.text(.99, .01, "Λευκή κουκκίδα: ο αριθμός δεν έχει έγκυρη πηγή", ha="right", fontsize=9)
    fig.tight_layout(rect=(0, .03, 1, 1))
    eksodos = FAKELOS / ("grafima_" + "_".join(p["id"] for p in epiloges) + ".png")
    fig.savefig(eksodos, dpi=150)
    plt.close(fig)
    print(f"Έτοιμο: {eksodos}")
    return eksodos


def etos(laoi, y, posoi=15):
    seira = [(plithismos(p, y), p) for p in laoi.values()]
    seira = sorted(((n, p) for n, p in seira if n), key=lambda t: -t[0])
    print(f"\nΟι μεγαλύτεροι λαοί το {y} ({len(seira)} έχουν στοιχεία γι' αυτό το έτος)")
    for n, p in seira[:posoi]:
        metrisi = any(m["etos"] == y for m in p["metriseis"])
        print(f"  {'' if metrisi else 'περ. ':>5}{arithmos(n):>11}  {p['laos']}")
    print(f"«περ.» = υπολογισμός ανάμεσα σε δύο μετρήσεις που απέχουν ως {MEGISTO_KENO} χρόνια")


def ptosi(laoi, posoi=15):
    """Μείωση από την πρώτη μέτρηση ως τη χαμηλότερη."""
    seira = []
    for p in laoi.values():
        proti = p["metriseis"][0]
        xamili = min(p["metriseis"], key=lambda m: m["plithismos"])
        if proti["plithismos"] >= 100 and xamili["plithismos"] < proti["plithismos"]:
            seira.append((1 - xamili["plithismos"] / proti["plithismos"], proti, xamili, p))
    seira.sort(key=lambda t: -t[0])
    print("\nΜεγαλύτερες μειώσεις από την πρώτη εκτίμηση")
    for d, a, b, p in seira[:posoi]:
        print(f"  -{d * 100:5.1f}%  {p['laos']}: {arithmos(a['plithismos'])} ({a['etos']})"
              f" σε {arithmos(b['plithismos'])} ({b['etos']})")
    print("Το 0 σημαίνει ότι χάθηκαν ως καταγεγραμμένη κοινότητα. Συχνά υπάρχουν απόγονοι:"
          "\nδες τη σημείωση με την εντολή laos.")


def piges(laoi):
    c = Counter(m["axiopistia"] for p in laoi.values() for m in p["metriseis"])
    ola = sum(c.values())
    print(f"\n{len(laoi)} λαοί, {ola} αριθμοί πληθυσμού")
    for eidos, n in c.most_common():
        print(f"  {eidos:<16} {n:>4}  ({n / ola:.0%})")


def etos_apo(keimeno):
    try:
        return int(keimeno)
    except ValueError:
        print(f"Το «{keimeno}» δεν είναι έτος. Γράψε π.χ. 1900")
        return None


def ektelese(laoi, entoli, orismata):
    if entoli == "lista":
        lista(laoi, " ".join(orismata))
    elif entoli == "laos" and orismata:
        deikse(laoi, " ".join(orismata))
    elif entoli == "grafima" and orismata:
        grafima(laoi, orismata)
    elif entoli == "etos" and orismata:
        y = etos_apo(orismata[0])
        if y is not None:
            etos(laoi, y)
    elif entoli == "ptosi":
        ptosi(laoi)
    elif entoli == "piges":
        piges(laoi)
    else:
        print(__doc__)


def menou(laoi):
    epiloges = {
        "1": ("Λίστα λαών", "lista", "Λέξη για αναζήτηση (ή Enter για όλους): "),
        "2": ("Στοιχεία ενός λαού", "laos", "Όνομα λαού: "),
        "3": ("Γράφημα πληθυσμού", "grafima", "Ονόματα με κόμμα ανάμεσα: "),
        "4": ("Οι μεγαλύτεροι λαοί ένα έτος", "etos", "Έτος: "),
        "5": ("Μεγαλύτερες μειώσεις", "ptosi", None),
        "6": ("Αξιοπιστία πηγών", "piges", None),
    }
    while True:
        print("\nΆτλας των Ινδιάνων")
        for k, (titlos, _, _) in epiloges.items():
            print(f"  {k}. {titlos}")
        print("  0. Έξοδος")
        try:
            k = input("Διάλεξε: ").strip()
            if k == "0":
                return
            if k not in epiloges:
                print("Γράψε έναν αριθμό από 0 ως 6")
                continue
            _, entoli, erotisi = epiloges[k]
            apantisi = input(erotisi).strip() if erotisi else ""
        except (EOFError, KeyboardInterrupt):
            print()
            return
        if erotisi and not apantisi and entoli != "lista":
            continue
        orismata = [x.strip() for x in apantisi.split(",") if x.strip()]
        ektelese(laoi, entoli, orismata)


if __name__ == "__main__":
    for roi in (sys.stdout, sys.stderr):
        if hasattr(roi, "reconfigure"):
            roi.reconfigure(encoding="utf-8", errors="replace")
    dedomena = fortose()
    if len(sys.argv) > 1:
        ektelese(dedomena, sys.argv[1], sys.argv[2:])
    else:
        menou(dedomena)
