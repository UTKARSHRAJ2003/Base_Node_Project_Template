This is a base node js project template, which anynone is use as it has been prepared, by kepping the most of the code principle and project management recomendation. fell free to change anything.

`src`-> Inside the src folder all the actual source code regarding the project will be reside, this will not include any kind of tests.

Lets take look inside the `src` folder

`config`-> In this folder anything and everything regarding any configuration or setup a liberay or module will be done here. for example: setting up `dotenv` so that we can use the enviroment variable anywhere on clearne fashion, this is one in `server-config` folder. one more example can be setup of logging libraey rhat can help you to prepare meaning logs, so configuration of this should be done here.

`routes`-> In this folder, we registered a routes and the corresponding middleware and controller to it.

`middleware`-> they are just going to intercept the incoming request where we can write our validators and authenticators etc.

`controller`-> they are kinf of the last middleware as post them you call you business layer to execute the bisiness logic. I the controller we just receive the incoming request and passes it to the business layer and the business layer process the request and the it to the controller and controller structure the api and send it to the output.

`services`-> In this folder we write business logic and interact with repository for database from databse.

`repository`-> this folder contains all the logic using which we interact with batabase by writing query, all the raw queries or ORM queries will go here.