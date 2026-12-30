# A little favour

People scan a QR code, take up to two pictures, choose one or both, write a message, add their name if they like, and send it.
You see everything at `admin.html`.

**Try it first:** open `index.html` on your computer. With no Firebase details it runs in
demo mode. Open `admin.html` in the same browser to see the result.

## Set it up

### 1. Firebase

1. At https://console.firebase.google.com create a project, or use one you have. Stay on the free **Spark** plan.
2. **Firestore Database > Create database**. Choose Standard edition, keep the ID `(default)`, choose **production mode**.
3. **Authentication > Get started > Sign-in method**: turn on **Email/Password**.
4. **Authentication > Users > Add user**: enter your own email and a strong password. This is your admin login.
5. Copy the **User UID** shown next to that user.
6. **Firestore Database > Rules**: paste in everything from `firestore.rules`, put your UID in place of
   `PASTE_ADMIN_UID_HERE`, and press **Publish**.
   If this project already has rules for another app, don't replace them. Add only the
   `isAdmin` function and the `match /entries/{id}` block inside them.
7. **Project settings > General > Your apps**: add a web app (`</>`). Copy `apiKey` and `projectId` into `config.js`.

### 2. Your words

Edit the popup, button and thank-you text in `config.js`.

### 3. GitHub Pages

1. Create a **public** repository and upload all the files in this folder.
2. **Settings > Pages**: deploy from branch `main`, folder `/ (root)`.
3. After a minute the site is at `https://YOUR-NAME.github.io/YOUR-REPO/`.

### 4. The QR code

Open `https://YOUR-NAME.github.io/YOUR-REPO/admin.html`, log in and press **QR code**.
Send one test photo from an iPhone and one from an Android phone before you print it.

## Good to know

- `apiKey` is meant to be public. The Firestore rules protect the photos. GitHub may still email you a warning about it.
- Set `shots` in `config.js` to 1 or 2 pictures per person.
- The limit is remembered by the person's browser. Someone who clears their browser data, or uses
  another browser, can go again.
- Pictures taken on the page never go to the camera roll. If the page can't open the camera, people can
  use their camera app instead, and some phones keep a copy when they do. The page tells them so.
- Each picture is shrunk to 480 KB or less, so the free 1 GiB holds roughly 2,000 or more.
- Your own phone counts too. To test again, use a private/incognito tab.
