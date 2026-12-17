# web3ite

The public course catalog and Express server ship as one Railway service.
Student handouts and sign-in stay on the separate `web3-community` service.

## Local preview

Use Node.js 22. Run `npm ci` and `npm start` for development. To preview the
production server, run `npm run build` and then `npm run serve`. The server
reads `PORT` and defaults to 3000.

## Railway

Run `npm run deploy:railway` from this directory with the Railway CLI signed in.
The command targets `web3ite` → `production` → `web` explicitly. Railway builds
the React app from source in Docker and runs Express as a non-root user.
The runtime contains the compiled site and server dependencies only.

Verify [server health](https://web-production-adacb.up.railway.app/api/health),
[pricing](https://web-production-adacb.up.railway.app/#fee) and the
[acceleration schedule](https://web-production-adacb.up.railway.app/?course=tx-acceleration#course-detail)
after deployment.
