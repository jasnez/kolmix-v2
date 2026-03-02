# Prebacivanje kolmix-v2 na GitHub

Repozitorij je već inicijaliziran i napravljen je prvi commit. Sljedeći koraci:

---

## 1. Kreiraj novi repozitorij na GitHubu

1. Otvori [github.com/new](https://github.com/new).
2. **Repository name:** npr. `kolmix-v2` ili `kolmix-redesign`.
3. **Description (opcionalno):** "KolMix.ba redesign – Next.js, Tailwind v4, Strapi 5".
4. Odaberi **Private** ili **Public**.
5. **Nemoj** uključivati README, .gitignore niti licence (već postoje u projektu).
6. Klikni **Create repository**.

---

## 2. Poveži lokalni repo s GitHubom i gurni kod

U terminalu, u folderu projekta (`c:\Users\Jasne\kolmix-v2`):

```bash
cd c:\Users\Jasne\kolmix-v2

# Dodaj remote (zamijeni TVOJ-USERNAME i TVOJ-REPO imenom repozitorija)
git remote add origin https://github.com/TVOJ-USERNAME/kolmix-v2.git

# Gurni na GitHub (prvi put)
git branch -M main
git push -u origin main
```

Ako koristiš **SSH** umjesto HTTPS:

```bash
git remote add origin git@github.com:TVOJ-USERNAME/kolmix-v2.git
git branch -M main
git push -u origin main
```

Zamijeni **TVOJ-USERNAME** svojim GitHub korisničkim imenom, a **kolmix-v2** imenom repozitorija ako si ga drugačije nazvao.

---

## 3. Kasnije – slanje promjena

Kad nešto promijeniš:

```bash
cd c:\Users\Jasne\kolmix-v2
git add -A
git commit -m "Opis promjene"
git push
```

---

## Napomena

- **`.env.local`** nije u repozitoriju (u .gitignore). Na novom klonu ili na serveru napravi `.env.local` prema `.env.example`.
- Ako GitHub zatraži prijavu, koristi **Personal Access Token** (Settings → Developer settings → Personal access tokens) umjesto lozinke za HTTPS.
