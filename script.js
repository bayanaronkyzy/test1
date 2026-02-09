function showResponse(data) {
    document.getElementById("response").value =
        JSON.stringify(data, null, 2);
}


async function getSettings() {
    const id = document.getElementById("idInstance").value;
    const token = document.getElementById("apiToken").value;

    const url = `https://api.green-api.com/waInstance${id}/getSettings/${token}`;

    const response = await fetch(url);
    const data = await response.json();

    showResponse(data);
}

async function getStateInstance() {
    const id = document.getElementById("idInstance").value;
    const token = document.getElementById("apiToken").value;

    const url = `https://api.green-api.com/waInstance${id}/getStateInstance/${token}`;

    const response = await fetch(url);
    const data = await response.json();

    showResponse(data);
}

async function sendMessage() {
    const id = document.getElementById("idInstance").value;
    const token = document.getElementById("apiToken").value;

    const chatId = document.getElementById("chatIdMessage").value + "@c.us";
    const message = document.getElementById("messageText").value;

    const url = `https://api.green-api.com/waInstance${id}/sendMessage/${token}`;

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chatId: chatId,
            message: message
        })
    });

    const data = await response.json();
    showResponse(data);
}

async function sendFileByUrl() {
    const id = document.getElementById("idInstance").value;
    const token = document.getElementById("apiToken").value;

    const chatId = document.getElementById("chatIdFile").value + "@c.us";
    const fileUrl = document.getElementById("fileUrl").value;

    const url = `https://api.green-api.com/waInstance${id}/sendFileByUrl/${token}`;

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chatId: chatId,
            urlFile: fileUrl,
            fileName: "file"
        })
    });

    const data = await response.json();
    showResponse(data);
}
