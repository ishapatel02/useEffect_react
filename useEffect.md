useEffect Notes.

React hook use to generate the side effect.

Example:

# Event -->> Side Effects.

On Loading a Web Page -->  DB connection should be established.

On Render --> API CALL / fetch API.

On Update variable --> showing an alert Message.


# useEffect Snippet.

useEffect(() => {
    //first.

    return () => {
        //second
    }
}, [third])


first --> Side Effect Actions. Example: API CALL, Db COnnection.

second --> Cleanup ( for avoiding memory leaks )

third --> comma separated dependency list.

Example [count] --> Whenever count variable is updated, the side effect logic will run.

Therefore if any variable is mentioned here depending 
on them the useEffect will run.

<StrictMode> --> Development mode -- run the main page two times.


