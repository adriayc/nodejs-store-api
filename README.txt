STORE API (Node.js, Express.js and MongoDB)

* Get started with the app (Backend API) 
    - Initialize the project
        $ npm init
            > package name: (task-manager-api) ENTER
            > version: (1.0.0)
            > description: Task Manager API
            > entry point: (index.js) app.js
            > test command: ENTER
            > git repository: ENTER
            > keywords: ENTER
            > author: Adriano Ayala
            > license: (ISC) ENTER
            > Is this OK? (yes) yes
        $ npm init -y   // Initializes by default

        $ npm install       // Download and install dependencies (package)
        $ npm run start     // Run the app

    - Install dependencies
        + Express
            $ npm install express
        + Mongoose
            $ npm install mongoose
        + Dotenv
            $ npm install dotenv
        + Nodemon
            $ npm install --save-dev nodemon

    - Uninstall dependencies
        + Uninstall a single dependency
            $ npm uninstall PACKAGE-NAME
        + Uninstall a dev dependency
            $ npm uninstall PACKAGE_NAME --save-dev
