# Sharkesh J — Portfolio

## Add your photo and resume

Add the provided black-and-white portrait at `assets/sharkesh.jpg` and your PDF resume at `assets/Sharkesh_J_AWS_DevOps_Resume.pdf`. Keep the filenames unchanged so the image, download links and resume viewer work.

## Run locally

Open `index.html` in a browser, or serve the project directory with any static web server. For example, from the project root:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GoDaddy shared hosting

Upload the site files and folders using GoDaddy File Manager or FTP into `public_html`. Ensure `index.html` is directly inside `public_html`, with the `css`, `js` and `assets` folders alongside it. Add the photo and resume to `public_html/assets`.

## Deploy to GitHub Pages

Push the files to a GitHub repository and enable GitHub Pages with **GitHub Actions** as the deployment source. The workflow at `.github/workflows/deploy.yml` validates the HTML and deploys the static site after pushes. Add the photo and resume to `assets` before deploying.

## Customize colors

Edit the color variables at the top of `css/style.css` in the `:root` block. The main palette variables are `--bg`, `--bg-raised`, `--cyan`, `--violet`, `--blue` and `--orange`.# Portfolio
