function getUsers() {

    document.getElementById("msg").innerHTML = "Loading...";

    setTimeout(() => {

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {

                let output = "";

                data.forEach(user => {
                    output += `
                        <p>
                            Name: ${user.name}<br>
                            Email: ${user.email}<br>
                            Phone: ${user.phone}
                        </p>
                        <hr>
                    `;
                });

                document.getElementById("result").innerHTML = output;
                document.getElementById("msg").innerHTML = "Loaded successfully";

            });

    }, 2000);

}