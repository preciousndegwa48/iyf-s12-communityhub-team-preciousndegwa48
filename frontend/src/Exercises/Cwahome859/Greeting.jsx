function Greeting ({ name = "Guest", timeOfDay = "Morning"}) {
    return <h2>Good {timeOfDay}, {name}!</h2>
}

export default Greeting;
