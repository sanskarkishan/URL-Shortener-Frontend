# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Source structure

- `src/App.js` and `src/App.css`: page layout and styles.
- `src/components/ShortenerForm.js` and `ShortenerForm.css`: form, result, and copy interaction.
- `src/services/urlService.js`: backend configuration and URL-shortening request.
- `src/App.test.js`: frontend behavior tests.

## Backend configuration

The page sends `POST /` to the backend and builds the short link using the
frontend's origin and the returned `id`. For local development the backend
defaults to `http://localhost:8001`. To use
another backend, create `.env.local` in the frontend directory:

```env
REACT_APP_API_URL=https://your-service.onrender.com
```

Set `REACT_APP_API_URL` in the frontend hosting provider's environment settings
for production; it is required for production builds. Use the backend's origin
without a path. Create React App embeds this value at build time, so restart the
development server or rebuild and redeploy after changing it. The backend's
`CORS_ORIGIN`, if set, must match the frontend's origin.

On Netlify, `public/_redirects` forwards short-link paths to the Render backend,
which records the visit and redirects to the original URL. If the backend URL
changes, update both `REACT_APP_API_URL` and `public/_redirects`, then redeploy.
The Create React App development server does not apply Netlify redirect rules,
so frontend-origin short links only redirect when hosted on Netlify.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
