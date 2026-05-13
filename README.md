## Considerations

For the ID field I assumed this will be numeric, also assumed the campaign names want to be visualised as they come instead of formatted (eg, HighValue_Special could be changed to High Value Special)
To calculate priorityScore I assume both revenue and cost are not null, returning null on either case. 


### Running the Server

To start the application:

```bash
cd api
npm install
npm start
```

The API will be available at:

- http://localhost:3000

the endpoint is 

- http://localhost:3000/campaigns


### Running the Client

From the project root:

```bash
cd web
npm install
npm run dev
```

Then open the client in your browser at:

- http://localhost:5173


## Production readiness

* Add authentication and authorisation.
* Move to env variables like ports, cors origin.
* Add logging on both server and client side.
* For this excercise I load the data.json file at start, but for production it would need to be changed to a proper function to retrieve on api call.
* Add pagination depending on the size of the data.
* Improve styling, e.g, adding filters, sorting, responsiveness. 
* Add tests to front end


