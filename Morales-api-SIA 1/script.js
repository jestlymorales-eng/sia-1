const table = document.querySelector("#userTable tbody");

// Your personal data
const myData = {
    id: 0,
    firstName: "Jestly",
    lastName: "Morales",
    username: "jestly18",
    email: "jestly.morales@nmsc.edu.ph",
    zipcode: "7024"
};

// Function to add row
function addRow(user) {
    const row = `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.zipcode}</td>
        </tr>
    `;
    table.innerHTML += row;
}

// Add your data first
addRow(myData);

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        data.forEach(user => {
            const name = user.name.split(" ");

            const newUser = {
                id: user.id,
                firstName: name[0],
                lastName: name[1] || "",
                username: user.username,
                email: user.email,
                zipcode: user.address.zipcode
            };

            addRow(newUser);
        });
    });