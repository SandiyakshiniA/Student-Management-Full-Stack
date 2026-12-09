async function registerStudent() {
    try {
        const response = await fetch("http://localhost:5001/api/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: "Priya",
                email: "priya@gmail.com",
                phone: "9876543210",
                department: "Information Technology",
                year: "3"
            })
        });

        const data = await response.json();

        console.log("POST API RESULT:");
        console.log(data);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

registerStudent();