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
            $ npm install express@4.16.2 // support for express-async-errors
        + Mongoose
            $ npm install mongoose
        + Dotenv
            $ npm install dotenv
        + Nodemon
            $ npm install --save-dev nodemon
        + ExpressJS Async Errors
            $ npm i express-async-errors // support for express@4.16.2

    - Uninstall dependencies
        + Uninstall a single dependency
            $ npm uninstall PACKAGE-NAME
        + Uninstall a dev dependency
            $ npm uninstall PACKAGE_NAME --save-dev

* Postman
    - Create Workspace > Black workspace | Click 'Next' > Name: Ax2cDev | Select workspace type: Internal | Click 'Create'
        + Create New Collection > Blank Collection > Name: store-api
            * Add a request > Name: Get All Products | GET: http://localhost:3000/api/v1/products | Click 'Send'
    
    - Variables in this request > Globals
        > URL         http://localhost:3000/

    - HTTP request (With and without params)
        + Get All Products
            > GET: {{URL}}/products                                                         => Click 'Send'
            > GET: {{URL}}/products?featured=true                                           => Click 'Send'
            > GET: {{URL}}/products?featured=true&company=ikea                              => Click 'Send'
            > GET: {{URL}}/products?featured=true&company=ikea&name=e                       => Click 'Send'
            > GET: {{URL}}/products?featured=true&company=ikea&name=e&sort=name,-price      => Click 'Send'
            > GET: {{URL}}/products?featured=true&company=ikea&name=e&fields=name,price     => Click 'Send'
            > GET: {{URL}}/products?featured=true&company=ikea&name=e&page=1                => Click 'Send' // Default limit 10
            > GET: {{URL}}/products?featured=true&company=ikea&name=e&page=1&limit=20       => Click 'Send'
            > GET: {{URL}}/products?sort=price&numericFilters=price>40,rating>=4            => Click 'Send'

* Populate Database
    $ node populate // Run a file
