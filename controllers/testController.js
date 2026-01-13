exports.hello = (_request, response) => {
    response.json({message: "Good Morning"})
}

exports.hello2 = (_request, response) => {
    response.send("Hi there")
}