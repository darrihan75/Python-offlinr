PYTHON STUDIO OFFLINE - iPad setup

IMPORTANT:
This is a small web app package, not a native iPad app. iPad Safari requires
the app to be served from an HTTPS website for offline service-worker storage.
Opening index.html directly in the Files preview will NOT enable offline mode.

ONE-TIME SETUP:
1. Upload the entire contents of this folder to an HTTPS static website
   (for example, a GitHub Pages site). Keep the folder structure unchanged.
2. On the iPad, open that HTTPS site in Safari while connected to the internet.
3. Wait for the page to load, then tap "Download Python for offline use".
4. Wait until it says "Offline Python downloaded".
5. Reload the page once. Test Run.
6. Turn on Airplane Mode and reload the site to test offline operation.
7. Optional: Safari Share > Add to Home Screen.

Do not clear Safari website data after setup; that can remove the offline cache.
This bundles the Pyodide core runtime files only. Additional Python packages
may need separate installation/download and may not work offline.
