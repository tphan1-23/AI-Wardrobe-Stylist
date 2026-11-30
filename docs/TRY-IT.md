# How to try DressWell

DressWell is an app that photographs your clothes, tags them with AI, and suggests what to wear each day from the
weather, what is clean, and your taste. This page is for someone who has **never run an app like this**. You do not need
an iPhone or a Mac. Pick the first option that works for you.

| | What you need | Time | Best for |
|---|---|---|---|
| **A. Open it in your browser** | Any computer (or an Android phone) with Chrome, Edge or Firefox | 1 minute | Most people. Start here. |
| **B. Run it on your own computer** | Windows, Mac or Linux, and a free program called Node.js | 10 to 15 minutes | If link A does not load |
| **C. Run it on an Android phone** | B, plus a free phone app called Expo Go | 10 more minutes | If you want to see it as a phone app |

You also need a **login**. We do not publish it in this public repository. It is in the message we sent with the submission
(a ready-made account with a closet already filled in). You can also create your own account; see "Creating an account" below.

---

## A. Open it in your browser (nothing to install)

1. Open **https://ai-wardrobe-stylist-beta.vercel.app** in Chrome, Edge or Firefox.
2. Log in with the account from our message.
3. Follow "A five-minute tour" below.

If the page does not load, use option B.

What looks different from the phone app, because it is running in a browser:
- The app is a narrow column in the middle of the page, like a phone screen. That is intended.
- **Use email and password** to log in. The "Continue with Google" button is there too, but the account in our message
  uses email and password.
- **"Take a photo" opens a file picker** (or your webcam on some phones). Pick any photo of a piece of clothing.
- Confirmation questions ("Remove this garment?") appear as your browser's own OK / Cancel box.

---

## B. Run it on your own computer

You will type a few commands in a terminal. Every step says exactly what to type.

**1. Install Node.js (once).** Go to https://nodejs.org, download the **LTS** version, and run the installer with the
default choices. To check it worked, open a terminal (Windows: search for "PowerShell"; Mac: "Terminal") and type
`node -v`. It should print a number starting with `v22` or higher.

**2. Get the code.** Either click the green **Code** button on https://github.com/tphan1-23/AI-Wardrobe-Stylist, choose
**Download ZIP**, and unzip it; or, if you have Git, run `git clone https://github.com/tphan1-23/AI-Wardrobe-Stylist`.

**3. Install the app's parts (once).** In the terminal, go into the folder you just made and then into `frontend`:

```
cd AI-Wardrobe-Stylist
cd frontend
npm install
```

This downloads a few hundred small packages and takes a few minutes. Warnings are normal; red "ERR!" lines that stop it are not.

**4. Give the app its two settings.** Inside the `frontend` folder, create a new text file named exactly `.env.local`
(starts with a dot, no `.txt` at the end) containing these two lines, with the values from our message:

```
EXPO_PUBLIC_SUPABASE_URL=...the first value from our message...
EXPO_PUBLIC_SUPABASE_ANON_KEY=...the second value from our message...
```

(They connect the app to our online database. They are the same two values that are inside any copy of the app; they
are not passwords. We send them separately to keep this page free of anything specific to our project.)

**5. Start it in a browser.**

```
npx expo start --web
```

After about a minute your browser opens the app at an address like `http://localhost:8081`. Log in and follow the tour.
To stop it later, click in the terminal and press Ctrl + C.

---

## C. Run it as a phone app on an Android phone (optional)

Expo is the free tool this project is built with. **Expo Go** is a free app that runs Expo projects on a phone without
installing anything else. It is on the Google Play Store (search "Expo Go"). You do not need an Expo account.

1. Do steps 1 to 4 of option B.
2. Make sure the phone and the computer are on the same Wi-Fi, then run: `npx expo start`
   (If your Wi-Fi blocks this, use `npx expo start --tunnel`. If it offers to install something called `ngrok`, say yes.)
3. A QR code appears in the terminal. Open **Expo Go** on the phone and scan it ("Scan QR code" inside Expo Go).
4. The app opens on the phone, with the phone's camera for "Take a photo".

The first start takes a minute while Expo Go downloads the app. If the phone cannot connect, option A or B in a browser
shows the same app.

---

## A five-minute tour

Do these in order; each one takes under a minute. Where the AI is involved, a photo can take 5 to 50 seconds to be
read. After 6 seconds the app offers an **Enter the tags myself** button, and you can use it.

1. **Log in.** The first time, the app asks where you are (a city or ZIP code, for the weather) and then a short style quiz.
2. **Today.** The outfit for the weather where you are: a top and bottom (or a dress), shoes, and a jacket or hoodie when it is
   cool or rainy. Try **New outfit** (a different one) and the thumbs up / thumbs down (the app learns from them).
   **✓ Wear this** sends the clothes to the laundry, so they are not suggested again until marked clean.
3. **Closet** (second tab). All the clothes with their photos. Tap one to edit its tags (colors, seasons, warmth), mark it
   clean or dirty, or mark it a favorite. A garment can have up to three colors and several seasons.
4. **Add** (the plus tab). Choose any photo of one piece of clothing. The app uploads it, shows a suggested crop around the
   garment, then shows the tags the AI chose. Anything it is unsure about is boxed with **Check this**: fix it or tap
   **Looks right**, then **Confirm and save**. It then appears in the Closet.
5. **Style Swipe** (the button under the outfit on the Today tab). A deck of outfit ideas from the whole closet, not tied to the weather. Swipe
   (or use the buttons) to like or dislike; each answer teaches the app your taste.
6. **History** shows what you wore in the last 7 days. The last tab (**Household**) holds your profile, your location,
   optional sharing of closets with another person, **Log out**, and **Delete account and data**. Please do not delete the
   demo account!

## Creating an account (instead of using ours)

On the login screen choose **Sign up**, enter an email and a password (8 to 72 characters with upper and lower case,
a number and a symbol). We send a confirmation email. **Check your spam folder**: it is sent from a personal mailbox
and often lands there. Open the link in it, then log in. A new account starts with an empty closet, so add a few
photos to see suggestions (you need at least one top, one bottom or a dress, and one pair of shoes).

## If something goes wrong

| What you see | What to do |
|---|---|
| The web page is blank or does not load | Reload once; if it still fails, use option B. |
| `node` or `npm` is "not recognized" | Close the terminal, open a new one, and try again. If it still fails, reinstall Node.js. |
| "Missing EXPO_PUBLIC_SUPABASE_URL" | The `.env.local` file is missing, misnamed, or in the wrong folder. It belongs inside `frontend`. Stop the app (Ctrl + C) and run `npx expo start --web` again after fixing it. |
| "Could not reach the server" | Check the internet connection. The online database is on Supabase's free plan and may sleep; try again in a minute. |
| The AI is slow or fails on a photo | Tap **Enter the tags myself**. The photo is kept. |
| "Set your location first" | Open the last tab and change the location to a city or ZIP code. |
| No outfit appears | You need a clean top and bottom (or a dress) and shoes. Open **Closet** and mark things clean. |

## Look at the code and the tests (optional)

Run the automated tests (about 775) from the top folder, not `frontend`:

```
npm install
npm test
```

Where to read next: [README](../README.md) (what it is and how it is built), [architecture](architecture.md),
[API](api_endpoints.md), [AI development notes](ai-development.md) and the team's decisions in `brain/`.
