import requests
import re
from bs4 import BeautifulSoup
from datetime import datetime, timedelta

URL = "http://descartes.kgm.cz/menu/index.php"

def parse_meal(text):
    return {
        "name": re.sub(r"\(.*?\)", "", text).replace("Polévka:", "").strip(),
        "alergens": [
            int(n)
            for match in re.findall(r"\(([^)]+)\)", text)
            for n in match.split(",")
            if n.strip().isdigit()
        ]
    }

def day_meals(session, date):
    soup = BeautifulSoup(session.get(f"{URL}?mdate={date:%Y%m%d}").text, "html.parser")
    if not (form := soup.find("form", {"name": "frmCanteen"})):
        return None
    soup_entry = form.find("div", style=lambda x: x and "#dd0000" in x)
    entries = ([soup_entry] if soup_entry else []) + form.find_all("label")
    return [parse_meal(e.get_text(" ", strip=True)) for e in entries]

def workdays(month_start):
    return (
        month_start + timedelta(days=i)
        for i in range(31)
        if (d := month_start + timedelta(days=i)).month == month_start.month and d.weekday() < 5
    )

with requests.Session() as s:
    s.post(URL, data={
        "l": "",
        "p": "",
        "doLogin": "Přihlásit!"
        })
    print([
        {"date": d.strftime("%Y-%m-%d"), "meals": meals}
        for d in workdays(datetime.now().replace(day=1))
        if (meals := day_meals(s, d))
    ])