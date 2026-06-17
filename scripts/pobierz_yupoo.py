import requests
from bs4 import BeautifulSoup
import json
import os
import time
import re

BASE_URL = "https://loganhere.x.yupoo.com"
TOTAL_PAGES = 1  # Zostawiamy 1 stronę na szybki test
all_products = []

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Referer": "https://loganhere.x.yupoo.com/"
}

print("🕵️‍♂️ Uruchamiam Uniwersalny Skaner Albumów Logana...")

try:
    response = requests.get(f"{BASE_URL}/albums?page=1", headers=headers, timeout=10)
    soup = BeautifulSoup(response.text, "html.parser")
    items = soup.select(".album__wrap, a.album__main, div.showindex__children")
    
    for item in items:
        link_tag = item if item.name == "a" else item.find("a", href=True)
        if not link_tag:
            continue
        href = link_tag["href"]
        prod_id = href.split("/")[-1]
        
        title = item.get("title") or link_tag.get("title")
        title_tag = item.select_one(".album__title, .title")
        if title_tag and not title:
            title = title_tag.text.strip()

        album_url = BASE_URL + href if not href.startswith("http") else href
        
        print(f"🔎 Analizuję produkt: {title[:30]}...")
        try:
            inner_res = requests.get(album_url, headers=headers, timeout=5)
            inner_soup = BeautifulSoup(inner_res.text, "html.parser")
            
            # Pobieramy absolutnie wszystkie tagi <img> z podstrony albumu
            all_imgs = inner_soup.find_all("img")
            big_thumb = ""
            
            for img in all_imgs:
                # Sprawdzamy możliwe atrybuty, gdzie Yupoo chowa linki
                src = img.get("data-src") or img.get("src") or img.get("data-original") or ""
                
                # Szukamy linku do prawdziwego zdjęcia produktu (zazwyczaj zawiera /origin/ lub /photo/)
                if src and ("yupoo.com" in src or src.startswith("//") or src.startswith("/")):
                    if "origin" in src or "photo" in src or "b0" in src:
                        big_thumb = src
                        break # Znaleźliśmy pierwsze główne zdjęcie, przerywamy pętlę dla tego albumu
            
            # Fallback: jeśli nie znaleźliśmy słów kluczowych, bierzemy po prostu pierwszy większy obrazek niebędący ikoną
            if not big_thumb and all_imgs:
                for img in all_imgs:
                    src = img.get("data-src") or img.get("src") or ""
                    if src and not any(x in src for x in ["logo", "icon", "avatar", "p_ch"]):
                        big_thumb = src
                        break

            if big_thumb:
                if big_thumb.startswith("//"):
                    big_thumb = "https:" + big_thumb
                elif big_thumb.startswith("/") and not big_thumb.startswith("data:"):
                    big_thumb = BASE_URL + big_thumb
                
                all_products.append({
                    "id": prod_id,
                    "name": title if title else "Ubranie Logan",
                    "price": "189,00 PLN",
                    "thumbnail": big_thumb, 
                    "url": album_url
                })
        except Exception as inner_e:
            print(f"⚠️ Pomijam środek albumu {prod_id} z powodu błędu")
            
        time.sleep(0.2)

except Exception as e:
    print(f"❌ Główny błąd skanowania: {e}")

os.makedirs("data", exist_ok=True)
with open("data/products.json", "w", encoding="utf-8") as f:
    json.dump(all_products, f, ensure_ascii=False, indent=2)

print(f"\n✅ Gotowe! Zapisano {len(all_products)} produktów do pliku JSON.")